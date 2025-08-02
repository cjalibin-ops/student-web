<?php
$host = 'localhost';
$db = 'student_system';
$user = 'root';
$pass = ''; // default is empty in XAMPP

$dsn = new mysqli($host, $user, $pass, $db);

if ($dsn->connect_error) {
    die("Connection failed: " . $dsn->connect_error);
}
echo "Connected successfully!";

if (!$stmt->execute([$email, $password, $role])) {
    error_log("SQL Error: " . implode(", ", $stmt->errorInfo())); // Logs SQL error
}
?>