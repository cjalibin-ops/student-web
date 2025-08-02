<?php
// CORS headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Read the JSON input
$data = json_decode(file_get_contents("php://input"));

// Early return if action not set
if (!isset($data->action)) {
    echo json_encode(["status" => "connected", "message" => "Connected successfully!"]);
    exit();
}

// DB config
$host = 'localhost';
$db = 'student_system';
$user = 'root';
$pass = '';
$dsn = "mysql:host=$host;dbname=$db;charset=utf8mb4";

try {
    $pdo = new PDO($dsn, $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    switch ($data->action) {
        case "load":
            $stmt = $pdo->query("
                SELECT 
                    subj.SubjectID, subj.Subject, subj.Description, subj.TeacherID, 
                    t.TeacherID, t.LastName, t.FirstName, t.MiddleName, t.ContactNumber, t.MasterDegree
                FROM subject AS subj
                INNER JOIN teacher t ON subj.TeacherID = t.TeacherID
            ");
            $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($students);
            break;        

        default:
            echo json_encode(["status" => "error", "message" => "Invalid action"]);
            break;
    }

} catch (PDOException $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
