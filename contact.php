<?php

if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header("Location: contact.html");
    exit();
}

// ==============================
// CONFIGURATION
// ==============================

$to = "appmypresento@gmail.com";   // Change this
$siteName = "MyPresento";

// Your WhatsApp Number (Country Code without +)
$whatsappNumber = "917012157762";

// ==============================
// GET FORM DATA
// ==============================

$name = trim($_POST['fullName'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$subject = trim($_POST['subject'] ?? '');
$message = trim($_POST['message'] ?? '');

// ==============================
// VALIDATION
// ==============================

if (
    empty($name) ||
    empty($email) ||
    empty($subject) ||
    empty($message)
) {

    die("Please fill all required fields.");

}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    die("Invalid Email Address.");

}

// ==============================
// EMAIL
// ==============================

$emailSubject = "📩 New Contact Form Submission";

$emailBody = "

New Contact Form Submission

------------------------------------

Name     : $name

Email    : $email

Phone    : $phone

Subject  : $subject

Message

$message

------------------------------------

Website : $siteName

Submitted On : " . date("d M Y h:i A");

$headers = "From: $siteName <appmypresento@gmail.com>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$mailSent = mail($to, $emailSubject, $emailBody, $headers);

// ==============================
// WHATSAPP MESSAGE
// ==============================

$waMessage = "🔔 *New Website Enquiry*%0A%0A";

$waMessage .= "👤 Name: $name%0A";
$waMessage .= "📧 Email: $email%0A";
$waMessage .= "📱 Phone: $phone%0A";
$waMessage .= "📝 Subject: $subject%0A%0A";
$waMessage .= "💬 Message:%0A$message";

// ==============================
// RESPONSE
// ==============================

if ($mailSent) {

    header("Location: https://wa.me/$whatsappNumber?text=$waMessage");
    exit();

} else {

    echo "<h2>Sorry!</h2>";
    echo "<p>Unable to send your message.</p>";

}

?>