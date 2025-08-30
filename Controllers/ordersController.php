<?php
require_once __DIR__ . "/../Model/ordersModel.php";
class OrdersController {
    private $model;
    public function __construct() {
        $this->model = new OrdersModel();
    }

public function listOrders(){
    $orders = $this->model->listOrders();

    if ($orders === false) {
        return ['status' => 'error', 'message' => 'Error al obtener los pedidos'];
    }

    return ['status' => 'success', 'data' => $orders];
}


    public function addOrders($data){
        $result = $this->model->addOrders($data);
        if ($result) {
            return ['status' => 'success', 'message' => 'Pedido creado correctamente'];
        } else {
            return ['status' => 'error', 'message' => 'Error al crear el pedido'];
        }
    }
}
?>
