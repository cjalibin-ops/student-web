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
        case "insert":
            $stmt = $pdo->prepare("INSERT INTO student (StudentID, Student_LRN, LastName, FirstName, MiddleName, Sex, Birth_Place, Address, Section, Strand, Birthday, Age, GuardianID, SubjectID) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([
                $data->studentID,
                $data->student_LRN,
                $data->lastName,
                $data->firstName,
                $data->middleName,
                $data->sex,
                $data->birthPlace,
                $data->address,
                $data->section,
                $data->strand,
                $data->birthday,
                $data->age,
                $data->guardianID,
                $data->subjectID
            ]);
            echo json_encode(["status" => "success", "message" => "Student inserted successfully"]);
            break;

        case "update":
            $stmt = $pdo->prepare("UPDATE student SET Student_LRN=?, LastName=?, FirstName=?, MiddleName=?, Sex=?, Birth_Place=?, Address=?, Section=?, Strand=?, Birthday=?, Age=?, GuardianID=?, SubjectID=?  WHERE StudentID=?");
            $stmt->execute([
                $data->student_LRN,
                $data->lastName,
                $data->firstName,
                $data->middleName,
                $data->sex,
                $data->birthPlace,
                $data->address,
                $data->section,
                $data->strand,
                $data->birthday,
                $data->age,
                $data->guardianID,
                $data->subjectID,
                $data->studentID
            ]);
            echo json_encode(["status" => "success", "message" => "Student updated successfully"]);
            break;

        case "delete":
            $stmt = $pdo->prepare("DELETE FROM student WHERE StudentID=?");
            $stmt->execute([$data->studentID]);
            echo json_encode(["status" => "success", "message" => "Student deleted successfully"]);
            break;

        case "load":
            $stmt = $pdo->query("SELECT * FROM student");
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
