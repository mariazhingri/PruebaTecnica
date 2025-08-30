<?php
require_once __DIR__ . "/../config/connection.php";
class OrdersModel {
    private $data_base;

    public function __construct() {
        $this->data_base = getConnection();
    }

    public function listOrders() {
        $orders = [];
        $stmt = $this->data_base->prepare("CALL ListOrders()");
        if (!$stmt) {
            error_log("Error en prepare ListOrders: " . $this->data_base->error);
            return $orders;
        }
        if (!$stmt->execute()) {
            error_log("Error en execute ListOrders: " . $stmt->error);
            $stmt->close();
            return $orders;
        }
        $result = $stmt->get_result();
        while ($row = $result->fetch_assoc()) {
            $row['items'] = json_decode($row['items'], true);
            $orders[] = $row;
        }
        $stmt->close();
        return $orders;
    }

    public function addOrders($data) {
        if (!$this->validateOrderData($data)) {
            return false;
        }
        // Sanitizar strings (trim)
        $nombre = trim($data['nombre']);
        $email = trim($data['email']);
        $telefono = trim($data['telefono']);
        $direccion = trim($data['direccion']);
        
        // Paso 1: Crear cliente
        $stmt = $this->data_base->prepare("CALL CrearCliente(?, ?, ?, ?, @p_cliente_id)");
        if (!$stmt) {
            error_log("Error en prepare CrearCliente: " . $this->data_base->error);
            return false;
        }
        $stmt->bind_param("ssss", $data['nombre'], $data['email'], $data['telefono'], $data['direccion']);
        if (!$stmt->execute()) {
            error_log("Error en execute CrearCliente: " . $stmt->error);
            $stmt->close();
            return false;
        }
        $stmt->close();
        // Obtener el ID 
        $result = $this->data_base->query("SELECT @p_cliente_id AS cliente_id");
        if (!$result) {
            error_log("Error al obtener id_cliente: " . $this->data_base->error);
            return false;
        }
        $cliente_id = $result->fetch_assoc()['cliente_id'];

        // Paso 2: Crear pedido con items
        $items_json = json_encode($data['items']); 
        $stmt = $this->data_base->prepare("CALL CrearPedidoConValidacion(?, ?)");
        if (!$stmt) {
            error_log("Error en prepare CrearPedidoConValidacion: " . $this->data_base->error);
            return false;
        }

        $stmt->bind_param("is", $cliente_id, $items_json);
        if (!$stmt->execute()) {
            error_log("Error en execute CrearPedidoConValidacion: " . $stmt->error);
            $stmt->close();
            return false;
        }

        $stmt->close();
        return true;
    }

    private function validateOrderData($data) {
        $errors = [];
        if (empty($data['nombre'])) {
            $errors[] = "El nombre es obligatorio.";
        }
        if (empty($data['email']) || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            $errors[] = "El email es obligatorio y debe ser válido.";
        }
        if (empty($data['telefono']) || !preg_match('/^\d{7,15}$/', $data['telefono'])) {
            $errors[] = "El teléfono es obligatorio y debe contener entre 7 y 15 dígitos.";
        }
        if (empty($data['direccion'])) {
            $errors[] = "La dirección es obligatoria.";
        }
        if (empty($data['items']) || !is_array($data['items'])) {
            $errors[] = "Los items son obligatorios y deben ser un arreglo.";
        } else {
            foreach ($data['items'] as $index => $item) {
                if (!isset($item['producto_id']) || !is_int($item['producto_id'])) {
                    $errors[] = "El producto_id en el item $index es inválido.";
                }
               if (!isset($item['cantidad']) || !is_int($item['cantidad']) || $item['cantidad'] <= 0) {
                    $errors[] = "La cantidad en el item $index debe ser un entero positivo.";
                }
            }
        }
        if (!empty($errors)) {
            foreach ($errors as $error) {
                error_log($error);
            }
            return false;
        }
        return true;
    }
}
?>