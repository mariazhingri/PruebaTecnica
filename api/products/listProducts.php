<?php
    require_once("../../Controllers/productsController.php");
    header('Content-Type: application/json');
    $controller = new ProductController();
    $response = $controller->listProducts();
    echo json_encode($response);
?>