# Proyecto Prueba Técnica
Este proyecto es una aplicación en PHP que utiliza MySQL y XAMPP. Contiene scripts para crear la base de datos, cargar datos iniciales y procedimientos almacenados.

## Requisitos

- PHP 8.2.12  
- Composer 2.8.11  
- XAMPP (MySQL y Apache)  

## Instalación

1. Descargar y descomprimir el archivo ".zip" del proyecto 
2. Abrir **XAMPP** y asegurarse de que Apache y MySQL estén corriendo.
3. Crear la base de datos ejecutando el script "schema.sql"
4. Crear datos iniciales en la base de datos ejecute el script "seed.sql"
5. Crear procedimientos ejecutando el script "procedures.sql"
6. instalar composer "composer require --dev phpunit/phpunit", en caso de no tenerlo instalado (esto se requiere para ejecutar las pruebas de PHPUnit)

## ejecutar tests
para poder ejecutar los test copie esta ruta "vendor\bin\phpunit test\NombreDelTest.php" en el terminal del proyecto

