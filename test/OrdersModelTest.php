<?php
use PHPUnit\Framework\TestCase;

require_once __DIR__ . '/../Model/OrdersModel.php';

class OrdersModelTest extends TestCase {
    private $ordersModel;

    protected function setUp(): void {
        $this->ordersModel = new OrdersModel();
    }

    // Prueba 1: Validar que listOrders devuelve un array
    public function testListOrdersReturnsArray() {
        $orders = $this->ordersModel->listOrders();
        $this->assertIsArray($orders, "listOrders debe devolver un array");
    }

    // Prueba 2: Validar que addOrders con datos inválidos retorna false
    public function testAddOrdersWithInvalidData() {
        $invalidData = [
            'nombre' => '',
            'email' => 'no-es-email',
            'telefono' => 'abc123',
            'direccion' => '',
            'items' => 'no es array'
        ];
        $result = $this->ordersModel->addOrders($invalidData);
        $this->assertFalse($result, "addOrders debe retornar false con datos inválidos");
    }

    // Prueba 3: Validar que addOrders con datos válidos retorna true
    public function testAddOrdersWithValidData() {
        $validData = [
            'nombre' => 'Marthin',
            'email' => 'marthin@example.com',
            'telefono' => '1234567890',
            'direccion' => 'Calle Falsa 123',
            'items' => [
                ['producto_id' => 1, 'cantidad' => 7, 'precio_unitario' => 10.00],
                ['producto_id' => 4, 'cantidad' => 3, 'precio_unitario' => 15.00]
            ]
        ];
        $result = $this->ordersModel->addOrders($validData);
        $this->assertTrue($result, "addOrders debe retornar true con datos válidos");
    }
}