<?php
require_once __DIR__ . "/../config/connection.php";

class ProductsModel {
    private $data_base;

    public function __construct() {
        $this->data_base = getConnection();
    }

    public function listProducts() {
        $products = [];
        $stmt = $this->data_base->prepare("CALL ListProducts()");
        if (!$stmt) {
            error_log("Error en prepare: " . $this->data_base->error);
            return $products;
        }
        if (!$stmt->execute()) {
            error_log("Error en execute: " . $stmt->error);
            $stmt->close();
            return $products;
        }
        $result = $stmt->get_result();
        if ($result) {
            while ($row = $result->fetch_assoc()) {
                $products[] = $row;
            }
            $result->free();
        }
        $stmt->close();
        return $products;
    }

    public function addProducts($data) {
        $errores = $this->validarDatos($data);
        if (!empty($errores)) {
            return $errores;
        }
        $data['sku'] = htmlspecialchars($data['sku'], ENT_QUOTES, 'UTF-8');
        $data['nombre'] = htmlspecialchars($data['nombre'], ENT_QUOTES, 'UTF-8');
        $data['precio'] = (float)$data['precio'];
        $data['stock'] = (int)$data['stock'];
        $data['estado'] = $data['estado'];

        $stmt = $this->data_base->prepare("CALL AddProduct(?, ?, ?, ?, ?)");
        if (!$stmt) {
            error_log("Error en prepare: " . $this->data_base->error);
            return false;
        }
        $stmt->bind_param(
            "ssdis",
            $data['sku'],
            $data['nombre'],
            $data['precio'],
            $data['stock'],
            $data['estado']
        );
        $resultado = $stmt->execute();
        if (!$resultado) {
            error_log("Error en execute: " . $stmt->error);
        }

        $stmt->close();
        return $resultado;
    }

    public function editProducts($id, $data) {
        $errores = $this->validarDatos($data);
        if (!empty($errores)) {
            return $errores;
        }
        $data['sku'] = htmlspecialchars($data['sku'], ENT_QUOTES, 'UTF-8');
        $data['nombre'] = htmlspecialchars($data['nombre'], ENT_QUOTES, 'UTF-8');
        $data['precio'] = (float)$data['precio'];
        $data['stock'] = (int)$data['stock'];
        $data['estado'] = $data['estado'];
        
        $stmt = $this->data_base->prepare("CALL EditProduct(?, ?, ?, ?, ?, ?)");
        if (!$stmt) {
            error_log("Error en prepare: " . $this->data_base->error);
            return false;
        }
        $stmt->bind_param(
            "issdis",
            $id,
            $data['sku'],
            $data['nombre'],
            $data['precio'],
            $data['stock'],
            $data['estado']
        );
        $resultado = $stmt->execute();
        if (!$resultado) {
            error_log("Error en execute: " . $stmt->error);
        }
        $stmt->close();
        return $resultado;
    }

    public function deleteProducts($id) {
        $stmt = $this->data_base->prepare("CALL DeleteProduct(?)");
        if (!$stmt) {
            error_log("Error en prepare: " . $this->data_base->error);
            return false;
        }
        $stmt->bind_param("i", $id);
        $resultado = $stmt->execute();
        if (!$resultado) {
            error_log("Error en execute: " . $stmt->error);
        }
        $stmt->close();
        return $resultado;
    }

    public function validationStock($id) {
        $stmt = $this->data_base->prepare("CALL GetStock(?)");
        if (!$stmt) {
            error_log("Error en prepare: " . $this->data_base->error);
            return false;
        }
        $stmt->bind_param("i", $id);
        if (!$stmt->execute()) {
            error_log("Error en execute: " . $stmt->error);
            $stmt->close();
            return false;
        }
        $result = $stmt->get_result();
        $stock = null;
        if ($row = $result->fetch_assoc()) {
            $stock = $row['stock'];
        }
        $stmt->close();
        return $stock;
    }

    private function validarDatos($data) {
        $errores = [];
        if (empty($data['sku']) || !preg_match('/^[a-zA-Z0-9\-]{1,20}$/', $data['sku'])) {
            $errores[] = "SKU inválido. Debe ser alfanumérico y hasta 20 caracteres.";
        }
        if (empty($data['nombre']) || strlen($data['nombre']) > 100) {
            $errores[] = "El nombre es obligatorio y debe tener máximo 100 caracteres.";
        }
        if (!isset($data['precio']) || !is_numeric($data['precio']) || $data['precio'] < 0) {
            $errores[] = "El precio debe ser un número mayor o igual a 0.";
        }
        if (!isset($data['stock']) || !filter_var($data['stock'], FILTER_VALIDATE_INT, ["options" => ["min_range" => 0]])) {
            $errores[] = "El stock debe ser un entero mayor o igual a 0.";
        }
        if (!in_array($data['estado'], ['A', 'I'], true)) {
            $errores[] = "El estado debe ser 'A' (activo) o 'I' (inactivo).";
        }
        return $errores;
    }


    // public function __destruct() {
    //     $this->data_base->close();
    // }
}
?>
