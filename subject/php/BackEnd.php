<?php
// CORS HEADERS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Get incoming JSON
$data = json_decode(file_get_contents("php://input"));

if (!isset($data->action)) {
    echo json_encode(["status" => "connected", "message" => "Connected successfully!"]);
    exit();
}

// MySQL DB connection
$host = 'localhost';
$db = 'student_system';
$user = 'root';
$pass = '';
$dsn = "mysql:host=$host;dbname=$db;charset=utf8mb4";

try {
    $pdo = new PDO($dsn, $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    switch ($data->action) {

        case "insert":
            $stmt = $pdo->prepare("INSERT INTO subject (SubjectID, Subject, Description, TeacherID) VALUES (?, ?, ?, ?)");
            $stmt->execute([
                $data->subjectID,
                $data->subject,
                $data->description,
                $data->teacherID
            ]);
            echo json_encode(["status" => "success", "message" => "Subject inserted successfully"]);
            break;

        case "update":
            $stmt = $pdo->prepare("UPDATE subject SET Subject=?, Description=?, TeacherID=? WHERE SubjectID=?");
            $stmt->execute([
                $data->subject,
                $data->description,
                $data->teacherID,
                $data->subjectID
            ]);
            echo json_encode(["status" => "success", "message" => "Subject updated successfully"]);
            break;

        case "delete":
            $stmt = $pdo->prepare("DELETE FROM subject WHERE SubjectID=?");
            $stmt->execute([$data->subjectID]);
            echo json_encode(["status" => "success", "message" => "Subject deleted successfully"]);
            break;

        case "load":
            $stmt = $pdo->query("SELECT * FROM subject");
            $subjects = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($subjects);
            break;

        default:
            echo json_encode(["status" => "error", "message" => "Invalid action"]);
            break;
    }

} catch (PDOException $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
