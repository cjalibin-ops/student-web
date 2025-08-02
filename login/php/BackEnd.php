<?php
// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Decode JSON request
$data = json_decode(file_get_contents("php://input"), true);
$action = $data['action'] ?? '';
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';
$role = $data['role'] ?? '';

// DB config
$host = 'localhost';
$dbname = 'student_system';
$username = 'root';
$password_db = ''; // change if needed

try {
    $dsn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password_db);
    $dsn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "message" => "Database connection failed: " . $e->getMessage()]);
    exit;
}

// Sign-up
if ($action === 'signup') {
    $stmt = $dsn->prepare("SELECT * FROM users WHERE Email=? AND Role=?");
    $stmt->execute([$email, $role]);

    if ($stmt->fetch()) {
        echo json_encode(["success" => false, "message" => "User already exists."]);
    } else {
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT); // Hash the password
        $stmt = $dsn->prepare("INSERT INTO users (Email, Password, Role) VALUES (?, ?, ?)");
        $result = $stmt->execute([$email, $hashedPassword, $role]);

        echo json_encode(["success" => $result]);
    }
}

// Login
elseif ($action === 'login') {
    $stmt = $dsn->prepare("SELECT * FROM users WHERE Email=? AND Role=?");
    $stmt->execute([$email, $role]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['Password'])) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => "Invalid credentials."]);
    }
}

// Get Users
elseif ($action === 'getUsers') {
    $stmt = $dsn->prepare("SELECT Email, Password, Role FROM users");
    $stmt->execute();
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(["success" => true, "users" => $users]);
}

$dsn = null;
?>
