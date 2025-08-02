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

$data = json_decode(file_get_contents("php://input"));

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
                    t.TeacherID, t.LastName, t.FirstName, t.MiddleName, t.ContactNumber, t.MasterDegree, t.SubjectID, t.StudentID, t.GuardianID,

                    subj.SubjectID, subj.Subject, subj.Description,

                    s.StudentID, s.Student_LRN, s.LastName AS StudentLastName, s.FirstName AS StudentFirstName, 
                    s.MiddleName AS StudentMiddleName, s.Sex, s.Birth_Place, s.Address, s.Section, s.Strand, 
                    s.Birthday AS StudentBirthday, s.Age AS StudentAge,

                    g.GuardianID, g.FullName AS GuardianName, g.Relationship, g.ContactNumber AS GuardianContact, 
                    g.Birthday AS GuardianBirthday, g.Age AS GuardianAge

                FROM teacher t
                INNER JOIN subject subj ON t.SubjectID = subj.SubjectID
                INNER JOIN student s ON t.StudentID = s.StudentID
                INNER JOIN guardian g ON t.GuardianID = g.GuardianID
            ");
            $records = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($records);
            break;

        default:
            echo json_encode(["status" => "error", "message" => "Invalid action"]);
            break;
    }
} catch (PDOException $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
