<?php

    header('Content-Type: application/json');
    $data = json_decode(file_get_contents('php://input'), true);
    $id = $data['id'] ?? null;

    require_once("../../Controllers/productsController.php");
    $controller = new ProductController();
    $response = $controller->validationStock($id);
    echo json_encode($response);
    //echo json_encode(['status' => 'success', 'data' => $result]);
?>