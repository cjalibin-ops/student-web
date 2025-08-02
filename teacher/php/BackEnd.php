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

    // MySQL DB connection (compatible with MySQL Workbench)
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
                $stmt = $pdo->prepare("INSERT INTO Teacher (TeacherID, LastName, FirstName, MiddleName, ContactNumber, MasterDegree, SubjectID, StudentID, GuardianID) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
                $stmt->execute([
                    $data->teacherID,
                    $data->lastName,
                    $data->firstName,
                    $data->middleName,
                    $data->contactNumber,
                    $data->masterDegree,
                    $data->subjectID,
                    $data->guardianID,
                    $data->studentID
                ]);
                
                echo json_encode(["status" => "success", "message" => "Teacher inserted successfully"]);
                break;
    
            case "update":
                $stmt = $pdo->prepare("UPDATE Teacher SET LastName=?, FirstName=?, MiddleName=?, ContactNumber=?, MasterDegree=?, SubjectID=?, StudentID=?, GuardianID=? WHERE TeacherID=?");
                $stmt->execute([
                    $data->lastName,
                    $data->firstName,
                    $data->middleName,
                    $data->contactNumber,
                    $data->masterDegree,
                    $data->subjectID,
                    $data->studentID,
                    $data->guardianID,
                    $data->teacherID
                ]);
                
                echo json_encode(["status" => "success", "message" => "Teacher updated successfully"]);
                break;
    
            case "delete":
                $stmt = $pdo->prepare("DELETE FROM Teacher WHERE TeacherID=?");
                $stmt->execute([$data->teacherID]);
                echo json_encode(["status" => "success", "message" => "Teacher deleted successfully"]);
                break;
    
            case "load":
                $stmt = $pdo->query("SELECT * FROM Teacher");
                $teachers = $stmt->fetchAll(PDO::FETCH_ASSOC);
                echo json_encode($teachers);
                break;
        
            default:
                echo json_encode(["status" => "error", "message" => "Invalid action"]);
                break;
            }
    } catch (PDOException $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }

