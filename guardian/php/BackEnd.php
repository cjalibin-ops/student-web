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
                $stmt = $pdo->prepare("INSERT INTO Guardian (GuardianID, FullName, Relationship, Address, ContactNumber, Birthday, Age) VALUES ( ?, ?, ?, ?, ?, ?, ?)");
                $stmt->execute([
                    $data->guardianID,
                    $data->fullName,
                    $data->relationship,
                    $data->address,
                    $data->contactNumber,
                    $data->birthday,
                    $data->age
                ]);
                echo json_encode(["status" => "success", "message" => "Guardian inserted successfully"]);
                break;
        
            case "update":
                $stmt = $pdo->prepare("UPDATE Guardian SET FullName=?, Relationship=?, Address=?, ContactNumber=?, Birthday=?, Age=? WHERE GuardianID=?");
                $stmt->execute([
                    $data->fullName,
                    $data->relationship,
                    $data->address,
                    $data->contactNumber,
                    $data->birthday,
                    $data->age,
                    $data->guardianID
        
                ]);
                echo json_encode(["status" => "success", "message" => "Guardian updated successfully"]);
                break;
        
            case "delete":
                $stmt = $pdo->prepare("DELETE FROM Guardian WHERE GuardianID=?");
                $stmt->execute([$data->guardianID]);
                echo json_encode(["status" => "success", "message" => "Guardian deleted successfully"]);
                break;
        
            case "load":
                $stmt = $pdo->query("SELECT * FROM Guardian");
                $guardians = $stmt->fetchAll(PDO::FETCH_ASSOC);
                echo json_encode($guardians);
                break;
        
            default:
                echo json_encode(["status" => "error", "message" => "Invalid action"]);
                break;
            }
    } catch (PDOException $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
