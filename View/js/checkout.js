import { validarNombre, validarCorreo, validarTelefono, validarDireccion } from './validation/inputsValidation.js';
import { addOrders } from './api/apiProducts.js';
 
const btn = document.getElementById('add-client-button');

let cart = [];
if (btn) {
    btn.addEventListener('click', function() {
        const nombre = document.getElementById('customer-name')?.value || "";
        const email = document.getElementById('customer-email')?.value || "";
        const telefono = document.getElementById('customer-phone')?.value || "0";
        const direccion = document.getElementById('customer-address')?.value || "";
        const estado = 'A';

         // Validaciones
        const valNombre = validarNombre(nombre);
        const valCorreo = validarCorreo(email);
        const valTelefono = validarTelefono(telefono);
        const valDireccion = validarDireccion(direccion);

        // Reset de errores
        document.getElementById('customer-name').classList.remove('input-error');
        document.getElementById('error-name').textContent = '';
        document.getElementById('customer-email').classList.remove('input-error');
        document.getElementById('error-email').textContent = '';
        document.getElementById('customer-phone').classList.remove('input-error');
        document.getElementById('error-phone').textContent = '';
        document.getElementById('customer-address').classList.remove('input-error');
        document.getElementById('error-address').textContent = '';

    let hayError = false;

    if (!valNombre.valido) {
        document.getElementById('customer-name').classList.add('input-error');
        document.getElementById('error-name').textContent = valNombre.mensaje;
        hayError = true;
    }

    if (!valCorreo.valido) {
        document.getElementById('customer-email').classList.add('input-error');
        document.getElementById('error-email').textContent = valCorreo.mensaje;
        hayError = true;
    }

    if (!valTelefono.valido) {
        document.getElementById('customer-phone').classList.add('input-error');
        document.getElementById('error-phone').textContent = valTelefono.mensaje;
        hayError = true;
    }

    if (!valDireccion.valido) {
        document.getElementById('customer-address').classList.add('input-error');
        document.getElementById('error-address').textContent = valDireccion.mensaje;
        hayError = true;
    }

    if (hayError) return; // Si hay errores no se envía


        const cliente = { nombre, email, telefono, direccion, estado };
        const productos = JSON.parse(localStorage.getItem("cart-productos")) || [];
        const data = {
            ...cliente,
            items: productos
        };
        console.log('Datos a enviar:', data);

        addOrders(data)
        .then(response => {
            console.log('Respuesta del servidor:', response);

            localStorage.removeItem("cart-productos");
            localStorage.removeItem("cart-subtotal");
            localStorage.removeItem("cart-total");
            localStorage.removeItem("cart-cantidad");
            cart = []; 

            window.location.href = '../Screens/orders.html';
        })
        .catch(err => {
            console.error('Error al crear pedido:', err);
        });

    });
}

// Mantener los valores de subtotal y total
document.addEventListener("DOMContentLoaded", () => {
    const subtotalElem = document.getElementById("cart-subtotal");
    const totalElem = document.getElementById("cart-total");

    if (subtotalElem) subtotalElem.textContent = localStorage.getItem("cart-subtotal") || "0.00";
    if (totalElem) totalElem.textContent = localStorage.getItem("cart-total") || "0.00";

    const btnAtras = document.getElementById("btn-atras");
    if (btnAtras) {
        btnAtras.addEventListener("click", () => {
            window.location.href = '../Screens/index.html';
        });
    }
});

