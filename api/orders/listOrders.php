<?php
    require_once("../../Controllers/ordersController.php");
    header('Content-Type: application/json');
    $controller = new OrdersController();
    $response = $controller->listOrders();
    echo json_encode($response);
?>