<?php
 
  $to = 'danteltiger1@gmail.com';
  $subject = 'New Equipment Inquiry - Tiger Gym Equipment Supplier';
  $name = isset($_POST['Complete_Name']) ? trim($_POST['Complete_Name']) : '';
  $email = isset($_POST['Email_Address']) ? trim($_POST['Email_Address']) : '';
  $phone = isset($_POST['Phone_No']) ? trim($_POST['Phone_No']) : '';
  $userMessage = isset($_POST['Message']) ? trim($_POST['Message']) : '';

  $headers  = "Reply-To: $name <$email>\r\n";
  $headers .= "Return-Path: $email\r\n";
  $headers .= "From: Tiger Gym Equipment Supplier <danteltiger1@gmail.com>\r\n";
  $headers .= "MIME-Version: 1.0\r\n";
  $headers .= "Content-type: text/plain; charset=utf-8\r\n";
  $headers .= "X-Priority: 3\r\n";
  $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

  $message = "**************************************************\r\n" .
             "Inquiry from Tiger Gym Equipment Supplier Website\r\n" .
             "**************************************************\r\n" .
             "Name: " . $name . "\r\n" .
             "E-mail: " . $email . "\r\n" .
             "Phone: " . $phone . "\r\n" .
             "Message: " . $userMessage . "\r\n";

  $mail = mail($to, $subject, $message, $headers);

?>
