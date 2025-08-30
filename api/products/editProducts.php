<?php
    require_once("../../Controllers/productsController.php");
    header('Content-Type: application/json');
    $input = json_decode(file_get_contents('php://input'), true);

    $id = $input['id'] ?? null;
    $data = $input ?? null;

    if ($id && $data) {
        $controller = new ProductController();
        $response = $controller->editProducts($id, $data);
        echo json_encode($response);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Datos incompletos']);
    }
?>
