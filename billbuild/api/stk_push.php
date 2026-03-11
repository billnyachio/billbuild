<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Access-Control-Allow-Origin: http://localhost:5173'); // Adjust to your frontend URL
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'config.php'; // Your DB connection

// Load M-Pesa credentials from environment or config
$consumerKey = getenv('MPESA_CONSUMER_KEY') ?: 'RDrAiedGI4xhlKALY5s15un0VAnJCN3fAEyJ2rN3PgBWje6N';
$consumerSecret = getenv('MPESA_CONSUMER_SECRET') ?: 'z42qA1GbviD8ILxvrvmQdiQnDt8dv4c5IwclOAfnoOOWShhK8fgUGFNugzG32r02';
$businessShortCode = getenv('MPESA_BUSINESS_SHORTCODE') ?: '174379'; // Test shortcode
$passkey = getenv('MPESA_PASSKEY') ?: 'bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919';
$callbackUrl = getenv('MPESA_CALLBACK_URL') ?: 'https://yourdomain.com/mpesa_callback.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON data']);
    exit;
}

$phone = $data['phone'] ?? '';
$amount = $data['amount'] ?? 0;
$supplyId = $data['supplyId'] ?? 0;
$supplyName = $data['supplyName'] ?? '';
$quantity = $data['quantity'] ?? 1;

// Validate phone (basic)
$phone = preg_replace('/^0/', '254', $phone); // Convert 07xx to 2547xx
if (!preg_match('/^254[17]\d{8}$/', $phone)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid phone number']);
    exit;
}

if ($amount <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid amount']);
    exit;
}

// Store order in database (optional but recommended)
$orderSql = "INSERT INTO orders (supply_id, supply_name, quantity, amount, phone, status, created_at)
             VALUES (?, ?, ?, ?, ?, 'Pending', NOW())";
$stmt = $conn->prepare($orderSql);
$stmt->bind_param('isids', $supplyId, $supplyName, $quantity, $amount, $phone);
$stmt->execute();
$orderId = $conn->insert_id;
$stmt->close();

// ---------- M-Pesa STK Push ----------
try {
    // 1. Get access token
    $credentials = base64_encode($consumerKey . ':' . $consumerSecret);
    $ch = curl_init('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials');
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Basic ' . $credentials]);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    curl_close($ch);
    $tokenData = json_decode($response);
    $accessToken = $tokenData->access_token ?? null;

    if (!$accessToken) {
        throw new Exception('Failed to get access token');
    }

    // 2. Prepare STK push request
    $timestamp = date('YmdHis');
    $password = base64_encode($businessShortCode . $passkey . $timestamp);

    $stkData = [
        'BusinessShortCode' => $businessShortCode,
        'Password' => $password,
        'Timestamp' => $timestamp,
        'TransactionType' => 'CustomerPayBillOnline',
        'Amount' => round($amount), // M-Pesa accepts whole numbers
        'PartyA' => $phone,
        'PartyB' => $businessShortCode,
        'PhoneNumber' => $phone,
        'CallBackURL' => $callbackUrl,
        'AccountReference' => 'Order ' . $orderId,
        'TransactionDesc' => 'Payment for ' . $supplyName
    ];

    $ch = curl_init('https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest');
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . $accessToken,
        'Content-Type: application/json'
    ]);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($stkData));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    curl_close($ch);

    $result = json_decode($response, true);

    if (isset($result['ResponseCode']) && $result['ResponseCode'] == '0') {
        // Success - update order with CheckoutRequestID
        $checkoutId = $result['CheckoutRequestID'];
        $updateSql = "UPDATE orders SET checkout_request_id = ? WHERE id = ?";
        $stmt = $conn->prepare($updateSql);
        $stmt->bind_param('si', $checkoutId, $orderId);
        $stmt->execute();
        $stmt->close();

        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'STK push sent',
            'checkoutRequestID' => $checkoutId,
            'orderId' => $orderId
        ]);
    } else {
        throw new Exception($result['errorMessage'] ?? 'STK push failed');
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>