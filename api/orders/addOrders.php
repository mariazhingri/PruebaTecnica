<?php
    header('Content-Type: application/json');
    $data = json_decode(file_get_contents('php://input'), true);
    require_once("../../Controllers/ordersController.php");

    $controller = new OrdersController();
    if ($data === null) {
        echo json_encode(['status' => 'error', 'message' => 'Datos JSON inválidos o no enviados']);
        exit;
    }
    $response = $controller->addOrders($data);
    echo json_encode($response);
?>