<?php
// mpesa_callback.php
require_once 'config.php';

// Read the callback data
$callbackJSON = file_get_contents('php://input');
$callbackData = json_decode($callbackJSON, true);

// Log the callback for debugging (optional)
file_put_contents('mpesa_callback.log', date('Y-m-d H:i:s') . ' - ' . $callbackJSON . PHP_EOL, FILE_APPEND);

if (isset($callbackData['Body']['stkCallback'])) {
    $result = $callbackData['Body']['stkCallback'];
    $checkoutId = $result['CheckoutRequestID'];
    $resultCode = $result['ResultCode'];

    if ($resultCode == 0) {
        // Success – update order status
        $amount = $result['CallbackMetadata']['Item'][0]['Value'] ?? 0;
        $mpesaReceipt = $result['CallbackMetadata']['Item'][1]['Value'] ?? '';
        $phone = $result['CallbackMetadata']['Item'][4]['Value'] ?? '';

        $sql = "UPDATE orders SET status = 'Paid', mpesa_receipt = ? WHERE checkout_request_id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('ss', $mpesaReceipt, $checkoutId);
        $stmt->execute();
        $stmt->close();
    } else {
        // Failure – update order status
        $sql = "UPDATE orders SET status = 'Failed' WHERE checkout_request_id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('s', $checkoutId);
        $stmt->execute();
        $stmt->close();
    }
}

http_response_code(200);
echo json_encode(['ResultCode' => 0, 'ResultDesc' => 'Success']);
?>