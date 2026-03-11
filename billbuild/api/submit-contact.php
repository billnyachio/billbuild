<?php
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'config.php';
// Remove composer autoload and require PHPMailer files directly
require_once 'PHPMailer/src/PHPMailer.php';
require_once 'PHPMailer/src/SMTP.php';
require_once 'PHPMailer/src/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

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

$name = $conn->real_escape_string($data['name'] ?? '');
$email = $conn->real_escape_string($data['email'] ?? '');
$phone = $conn->real_escape_string($data['phone'] ?? '');
$subject = $conn->real_escape_string($data['subject'] ?? '');
$message = $conn->real_escape_string($data['message'] ?? '');

if (empty($name) || empty($email) || empty($subject) || empty($message)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit;
}

$sql = "INSERT INTO contacts (name, email, phone, subject, message)
        VALUES ('$name', '$email', '$phone', '$subject', '$message')";

if ($conn->query($sql) === TRUE) {
    $contact_id = $conn->insert_id;

    try {
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = getenv('GMAIL_USER') ?: 'billonyoni@gmail.com';
        $mail->Password = getenv('GMAIL_PASSWORD') ?: 'bfgdcxnlmtfjckdq';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;

        $mail->setFrom($email, $name);
        $mail->addAddress('billonyoni@gmail.com', 'BuildPro');
        $mail->addReplyTo($email, $name);

        $mail->isHTML(true);
        $mail->Subject = "New Contact Form Message - " . $subject;

       $emailBody = "
<html>
<head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f4f4f4;
        }
        .wrapper {
            width: 100%;
            table-layout: fixed;
            background-color: #f4f4f4;
            padding: 20px 0;
        }
        .main {
            background-color: #ffffff;
            max-width: 600px;
            margin: 0 auto;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: 600;
            letter-spacing: 0.5px;
        }
        .header p {
            margin: 8px 0 0;
            font-size: 16px;
            opacity: 0.9;
        }
        .contact-id {
            display: inline-block;
            background-color: #f97316;
            color: white;
            padding: 8px 18px;
            border-radius: 30px;
            font-weight: bold;
            font-size: 14px;
            margin-top: 10px;
        }
        .content {
            padding: 30px 25px;
        }
        .field {
            margin-bottom: 20px;
            border-bottom: 1px solid #eee;
            padding-bottom: 15px;
        }
        .field:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
        }
        .label {
            display: block;
            font-weight: 600;
            color: #f97316;
            text-transform: uppercase;
            font-size: 13px;
            letter-spacing: 0.5px;
            margin-bottom: 6px;
        }
        .value {
            font-size: 16px;
            color: #1e293b;
            line-height: 1.5;
            word-break: break-word;
        }
        .value p {
            margin: 8px 0 0;
        }
        .footer {
            background-color: #f9fafb;
            padding: 25px;
            text-align: center;
            font-size: 13px;
            color: #64748b;
            border-top: 1px solid #e2e8f0;
        }
        .footer a {
            color: #f97316;
            text-decoration: none;
            font-weight: 500;
        }
        @media only screen and (max-width: 480px) {
            .header h1 { font-size: 24px; }
            .content { padding: 20px; }
        }
    </style>
</head>
<body>
    <div class='wrapper'>
        <div class='main'>
            <!-- Header with company name and contact ID badge -->
            <div class='header'>
                <h1>📬 BillBuild</h1>
                <p>New Contact Form Message</p>
                <span class='contact-id'>Contact #" . $contact_id . "</span>
            </div>

            <!-- Contact details -->
            <div class='content'>
                <div class='field'>
                    <span class='label'>Full Name</span>
                    <div class='value'>" . htmlspecialchars($name) . "</div>
                </div>
                <div class='field'>
                    <span class='label'>Email Address</span>
                    <div class='value'>" . htmlspecialchars($email) . "</div>
                </div>
                <div class='field'>
                    <span class='label'>Phone Number</span>
                    <div class='value'>" . (htmlspecialchars($phone) ?: 'Not provided') . "</div>
                </div>
                <div class='field'>
                    <span class='label'>Subject</span>
                    <div class='value'>" . htmlspecialchars($subject) . "</div>
                </div>
                <div class='field'>
                    <span class='label'>Message</span>
                    <div class='value'>" . nl2br(htmlspecialchars($message)) . "</div>
                </div>
            </div>

            <!-- Footer with reply link -->
            <div class='footer'>
                <p>This message was submitted from your <strong>BuildPro</strong> contact form.</p>
                <p style='margin-top: 12px;'>
                    <a href='mailto:" . htmlspecialchars($email) . "?subject=Re: Contact #" . $contact_id . " - " . rawurlencode($subject) . "' style='color:#f97316;'>Reply to " . htmlspecialchars($name) . "</a> &nbsp;|&nbsp;
                    <a href='#' style='color:#64748b;'>View Dashboard</a>
                </p>
                <p style='margin-top: 15px; font-size: 11px; color: #94a3b8;'>
                    © " . date('Y') . " BillBuild. All rights reserved.
                    
                </p>
            </div>
        </div>
    </div>
</body>
</html>";

        $mail->Body = $emailBody;
        $mail->AltBody = strip_tags(str_replace(['<br>', '<div class=\"field\">'], ["\n", "\n"], $emailBody));

        $mail->send();

        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Message sent successfully',
            'contact_id' => $contact_id
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Message saved but email notification failed: ' . $mail->ErrorInfo
        ]);
    }
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $conn->error]);
}

$conn->close();
?>