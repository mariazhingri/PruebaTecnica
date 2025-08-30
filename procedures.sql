-- --------- TRANSACCIONES ---------------

-- ---LISTAR PRODUCTOS---
DELIMITER 

CREATE PROCEDURE ListProducts()
BEGIN
    SELECT id_producto, sku, nombre, precio, stock, estado 
    FROM catalogo_productos
    WHERE estado = 'A';
END 

DELIMITER ;

-- CREAR PRODUCTO ----
DELIMITER 

CREATE PROCEDURE AddProduct(
    IN p_sku VARCHAR(50),
    IN p_nombre VARCHAR(100),
    IN p_precio DECIMAL(10,2),
    IN p_stock INT,
    IN p_estado CHAR(1)
)
BEGIN
    INSERT INTO catalogo_productos (sku, nombre, precio, stock, estado)
    VALUES (p_sku, p_nombre, p_precio, p_stock, p_estado);
END 

DELIMITER ;

--EDITAR PRODUCTO ---
DELIMITER 

CREATE PROCEDURE EditProduct(
    IN p_id INT,
    IN p_sku VARCHAR(50),
    IN p_nombre VARCHAR(100),
    IN p_precio DECIMAL(10,2),
    IN p_stock INT,
    IN p_estado CHAR(1)
)
BEGIN
    UPDATE catalogo_productos
    SET sku = p_sku,
        nombre = p_nombre,
        precio = p_precio,
        stock = p_stock,
        estado = p_estado
    WHERE id_producto = p_id;
END 

DELIMITER ;

-- ELIMINAR -------
DELIMITER 

CREATE PROCEDURE DeleteProduct(
    IN p_id INT
)
BEGIN
    DELETE FROM catalogo_productos
    WHERE id_producto = p_id;
END 

DELIMITER ;

-- VALIDAR DEISPONIBLIDAD DE STOCK
DELIMITER 

CREATE PROCEDURE GetStock(
    IN p_id INT
)
BEGIN
    SELECT stock FROM catalogo_productos WHERE id_producto = p_id;
END 

DELIMITER ;

-- listar pedidos
DELIMITER 

CREATE PROCEDURE ListOrders()
BEGIN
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
END 

DELIMITER ;


--  CREAR CLIENTE
DELIMITER $$

CREATE PROCEDURE CrearCliente(
    IN p_nombre VARCHAR(150),
    IN p_email VARCHAR(150),
    IN p_telefono INT,
    IN p_direccion VARCHAR(150),
    OUT p_cliente_id INT
)
BEGIN
    START TRANSACTION;

    INSERT INTO clientes (nombre, email, telefono, direccion, reg_fecha)
    VALUES (p_nombre, p_email, p_telefono, p_direccion, NOW());

    SET p_cliente_id = LAST_INSERT_ID();

    COMMIT;
END;


DELIMITER ;

-- ---------------

SELECT VERSION();

DELIMITER $$

CREATE PROCEDURE CrearPedidoConValidacion(
    IN p_cliente_id INT,
    IN p_items JSON -- JSON con array de objetos {producto_id, cantidad, precio_unitario}
)
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE v_producto_id INT;
    DECLARE v_cantidad INT;
    DECLARE v_precio_unitario DECIMAL(10,2);
    DECLARE v_stock INT;
    DECLARE v_pedido_id INT;
	DECLARE msg_text VARCHAR(255);
	

    DECLARE cur_items CURSOR FOR
        SELECT 
            JSON_UNQUOTE(JSON_EXTRACT(item, '$.producto_id')) AS producto_id,
            JSON_UNQUOTE(JSON_EXTRACT(item, '$.cantidad')) AS cantidad,
            JSON_UNQUOTE(JSON_EXTRACT(item, '$.precio_unitario')) AS precio_unitario
        FROM JSON_TABLE(p_items, '$[*]' COLUMNS (item JSON PATH '$')) AS jt;

    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;

   
    START TRANSACTION;

    -- Crear pedido
    INSERT INTO pedidos (fecha, cliente_id, estado)
    VALUES (now(),p_cliente_id, 'A');

    SET v_pedido_id = LAST_INSERT_ID();

    OPEN cur_items;

    read_loop: LOOP
        FETCH cur_items INTO v_producto_id, v_cantidad, v_precio_unitario;
        IF done THEN
            LEAVE read_loop;
        END IF;

        -- Bloquear fila del producto para evitar condiciones de carrera
        SELECT stock INTO v_stock FROM catalogo_productos WHERE id_producto = v_producto_id FOR UPDATE;


-- Validar stock
IF v_stock < v_cantidad THEN
    SET msg_text = CONCAT('Stock insuficiente para producto_id: ', v_producto_id);
    ROLLBACK;
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = msg_text;
END IF;


        -- Insertar item del pedido
        INSERT INTO pedido_items (pedido_id, producto_id, cantidad, precio_unitario, estado, reg_fecha)
        VALUES (v_pedido_id, v_producto_id, v_cantidad, v_precio_unitario, 'A', now());

        -- Actualizar stock
        UPDATE catalogo_productos
        SET stock = stock - v_cantidad,
            act_fecha = NOW()
        WHERE id_producto = v_producto_id;
    END LOOP;

    CLOSE cur_items;

    COMMIT;
end;

DELIMITER ;