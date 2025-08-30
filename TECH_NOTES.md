## Uso e implementación de los Procedimientos Almacenados (SP)

En este proyecto, decidí usar procedimientos almacenados para manejar la lógica principal de la base de datos, como crear productos y pedidos, y listar órdenes. Esto ayuda a mantener el código PHP más limpio y seguro, ya que la lógica compleja queda en la base de datos y el código solo se encarga de llamar a esos SP con los parámetros necesarios.

Para llamar a los SP desde PHP, uso consultas preparadas (prepare y bind_param), lo que evita inyección SQL y mejora la seguridad. Además, manejo los resultados con cuidado, verificando errores en cada paso para asegurar que todo funcione correctamente.

Por ejemplo, para crear un cliente, llamo al SP CrearCliente pasando los datos necesarios y recupero el ID generado usando una variable de salida. Luego, uso ese ID para crear el pedido con otro SP llamado CrearPedidoConValidacion, que recibe el cliente y los items en formato JSON.


## Decisiones Técnicas y Justificación
1. Consultas Preparadas en PHP
Para interactuar con los SP, se utilizan consultas preparadas (prepare y bind_param), lo que garantiza:
    Protección contra inyección SQL.
    Manejo seguro y eficiente de los parámetros.
    Mejor legibilidad y mantenimiento del código.

2. Validación y Sanitización de Datos
Se implementó una función dedicada a validar los datos de entrada antes de enviarlos a la base de datos, asegurando que:
    Los campos obligatorios estén presentes y con formato correcto (ejemplo: email válido, teléfono numérico).
    Los items del pedido tengan estructura y valores válidos.
    Se eviten errores y posibles ataques desde la entrada de datos.
    La sanitización para evitar vulnerabilidades XSS se realiza al momento de mostrar los datos, usando funciones como htmlspecialchars.

3. Manejo de Errores
Se registra cualquier error en la ejecución de consultas o procedimientos almacenados mediante error_log, facilitando la detección y solución de problemas sin exponer información sensible al usuario final.

4. Formato JSON para Items
Los items del pedido se codifican en JSON para ser enviados como parámetro a los procedimientos almacenados, permitiendo manejar estructuras complejas de datos de forma sencilla y flexible.

