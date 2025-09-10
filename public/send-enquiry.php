<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

$response = ["status" => "error", "message" => "Something went wrong!"];

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $formType = isset($_POST['formType']) ? strtolower(trim($_POST['formType'])) : '';

    if (!in_array($formType, ['newsletter', 'contact'])) {
        $response["message"] = "Invalid formType provided!";
        echo json_encode($response);
        exit;
    }

    if (!empty($_POST['website'])) {
        // Honeypot filled, silently succeed
        echo json_encode(["status" => "success", "message" => "Thank you!"]);
        exit;
    }

    $email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';

    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response["message"] = "Valid email is required!";
        echo json_encode($response);
        exit;
    }

    $name = isset($_POST['name']) ? strip_tags(trim($_POST['name'])) : '';
    $company = isset($_POST['company']) ? strip_tags(trim($_POST['company'])) : '';
    $goal = isset($_POST['goal']) ? strip_tags(trim($_POST['goal'])) : '';
    $date = isset($_POST['date']) ? strip_tags(trim($_POST['date'])) : '';
    $budget = isset($_POST['budget']) ? strip_tags(trim($_POST['budget'])) : '';
    $details = isset($_POST['details']) ? strip_tags(trim($_POST['details'])) : '';

    if ($formType === 'contact') {
        if (empty($name) || empty($company) || empty($goal) || empty($date) || empty($budget)) {
            $response["message"] = "Please fill all required fields.";
            echo json_encode($response);
            exit;
        }
    }

    try {
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host       = 'mail.smartthree60.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'admin@smartthree60.com';
        $mail->Password   = 'Ascosmos@123';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port       = 465;

        $mail->setFrom('admin@smartthree60.com', 'Smart 360 Enquiry');
        $mail->addAddress('info@smartthree60.com', 'Smart360');

        $mail->isHTML(true);

        if ($formType === 'newsletter') {
            $mail->Subject = 'New Newsletter Subscription';
            $mail->Body = "
                <div style='font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; background: #f9f9f9; padding: 24px;'>
                    <h2 style='color: #1976d2; border-bottom: 1px solid #e3e3e3; padding-bottom: 10px;'>New Newsletter Subscription</h2>
                    <p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>
                    <p style='color: #888; font-size: 13px; margin-top: 24px;'>Subscribed on: " . date('Y-m-d H:i:s') . "</p>
                </div>
            ";
        } else {
            $formattedDate = date('d/m/Y', strtotime($date));

            $mail->Subject = 'New Contact Form Submission';
            $mail->Body = "
                <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; background: #f9f9f9; padding: 24px;'>
                    <h2 style='color: #1976d2; border-bottom: 1px solid #e3e3e3; padding-bottom: 10px;'>New Lead from Contact Form</h2>
                    <p><strong>Hi! My name is</strong> " . htmlspecialchars($name) . "</p>
                    <p><strong>and I work with</strong> " . htmlspecialchars($company) . "</p>
                    <p><strong>I'm looking for a partner to help me with</strong> " . htmlspecialchars($goal) . "</p>
                    <p><strong>With an idea of having that completed</strong> " . $formattedDate . "</p>
                    <p><strong>I am hoping to stay around a budget range of</strong> " . htmlspecialchars($budget) . "</p>
                    <p><strong>You can reach me at</strong> " . htmlspecialchars($email) . " <strong>to start the conversation.</strong></p>
                    <p><strong>Optionally, I'm sharing more:</strong><br>" . nl2br(htmlspecialchars($details)) . "</p>
                    <p style='color: #888; font-size: 13px; margin-top: 24px;'>
                        This lead was generated via your website contact form.<br>
                        <small>Time: " . date('Y-m-d H:i:s') . "</small>
                    </p>
                </div>
            ";
        }

        $mail->send();
        $response = [
            "status" => "success",
            "message" => $formType === 'newsletter'
                ? "Thank you for subscribing to our newsletter!"
                : "Thank You! Our team will contact you within 24 hours"
        ];
    } catch (Exception $e) {
        $response["message"] = "Message could not be sent. Mailer Error: " . $mail->ErrorInfo;
    }
} else {
    $response["message"] = "Invalid request method.";
}

echo json_encode($response);
exit;