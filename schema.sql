create database prueba_tecnica;
use prueba_tecnica

-- --------- CREACION DE TABLAS ----------
CREATE TABLE catalogo_productos (
    id_producto INT PRIMARY key AUTO_INCREMENT,
    sku VARCHAR(50) UNIQUE NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT null,
    estado CHAR(1),
  	reg_fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  	reg_usuario varchar(150),
  	act_fecha DATETIME null,
  	act_usuario varchar(150),
  	eli_fecha DATETIME null,
 	eli_usuario varchar(150)
);

CREATE TABLE clientes (
    cliente_id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    telefono VARCHAR(20),
    direccion VARCHAR(500),
    estado CHAR(1),
  	reg_fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  	reg_usuario varchar(150),
  	act_fecha DATETIME null,
  	act_usuario varchar(150),
  	eli_fecha DATETIME null,
 	eli_usuario varchar(150)
);

CREATE TABLE pedidos (
    id_pedido INT PRIMARY KEY AUTO_INCREMENT,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    cliente_id INT,
    estado CHAR(1),
  	reg_fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  	reg_usuario varchar(150),
  	act_fecha DATETIME null,
  	act_usuario varchar(150),
  	eli_fecha DATETIME null,
 	eli_usuario varchar(150),
    FOREIGN KEY (cliente_id) REFERENCES Clientes(cliente_id)
);

CREATE TABLE pedido_items (
    id_pedido_item INT PRIMARY KEY AUTO_INCREMENT,
    pedido_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    estado CHAR(1),
  	reg_fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  	reg_usuario varchar(150),
  	act_fecha DATETIME null,
  	act_usuario varchar(150),
  	eli_fecha DATETIME null,
 	eli_usuario varchar(150),
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id_pedido),
    FOREIGN KEY (producto_id) REFERENCES catalogo_productos(id_producto)
);

