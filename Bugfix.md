SQL INYECTION

*Fragmento vulnerable* -Vulnerable porque insertaba los datos del usuario directamente en la consulta, corrigiéndose con prepared statements y bind_param para evitar que se ejecute SQL malicioso.

$sql = "INSERT INTO catalogo_productos (sku, nombre, precio)
        VALUES ('" . $data['sku'] . "', '" . $data['nombre'] . "', " . $data['precio'] . ")";
$this->data_base->query($sql);

*Fragmento corregido*

$stmt = $this->data_base->prepare("CALL AddProduct(?, ?, ?, ?, ?)");
$stmt->bind_param("ssdis", $data['sku'], $data['nombre'], $data['precio'], $data['stock'], $data['estado']);
$stmt->execute();

*Fragmento vulnerable* - porque concatenaba directamente datos del usuario en la query, corrigiéndose usando prepared statements y bind_param que separan datos del código SQL.

$sql = "INSERT INTO clientes (nombre, email, telefono, direccion) 
        VALUES ('" . $data['nombre'] . "', '" . $data['email'] . "', '" . $data['telefono'] . "', '" . $data['direccion'] . "')";
$this->data_base->query($sql);

*Fragmento corregido*
$stmt = $this->data_base->prepare("CALL CrearCliente(?, ?, ?, ?, @p_cliente_id)");
$stmt->bind_param("ssss", $data['nombre'], $data['email'], $data['telefono'], $data['direccion']);
$stmt->execute();

-- -------------------------
N+1 EN LISTADO DE PEDIDOS
El N+1 pasa cuando primero se saca todos los pedidos y luego se hace otra query por cada pedido para traer los items, lo que mata el rendimiento.
En este caso lo que hice para solucionar eso fue usar joins y JSON_ARRAYAGG en la consulta, así traigo todo de golpe y en PHP solo parsee el JSON, evitando queries innecesarias.

N+1
while ($pedido = $result->fetch_assoc()) {
    $items = $this->data_base->query("SELECT * FROM pedido_items WHERE pedido_id = ".$pedido['id_pedido']);
}

Solucion realizada
SELECT 
    p.id_pedido,
    p.cliente_id,
    c.nombre,
    p.fecha,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'producto_id', pi.producto_id,
            'nombre', cp.nombre,
            'cantidad', pi.cantidad,
            'precio', pi.precio_unitario
        )
    ) AS items
FROM pedidos p
INNER JOIN pedido_items pi ON p.id_pedido = pi.pedido_id
INNER JOIN clientes c ON p.cliente_id = c.cliente_id
INNER JOIN catalogo_productos cp ON pi.producto_id = cp.id_producto
GROUP BY p.id_pedido, p.cliente_id, c.nombre, p.fecha;


