import { calcularSubtotal, calcularDescuento, calcularIVA, calcularTotal } from './cartCalculation.js';
import { fetchProducts, addProducts } from './api/apiProducts.js';

document.addEventListener('DOMContentLoaded', function() {

    // Carrito de compras
        let cart = JSON.parse(localStorage.getItem("cart-productos"))?.map(item => ({
        id_producto: item.producto_id,
        nombre: item.nombre || "",
        precio: item.precio_unitario,
        cantidad: item.cantidad
    })) || [];

    // Renderizamos la tabla del carrito
    renderTableShops();

    // ... resto de tu código: renderCards, botones, checkout, etc.


    // Renderizar resumen de compra
    function renderTableShops() {
        const cartSummary = document.getElementById('cart-summary');
        if (!cartSummary) return;

        if (cart.length === 0) {
            cartSummary.innerHTML = '<p>No hay productos en el carrito.</p>';
            // Encera los valores de totales
            const subtotalElem = document.querySelector('.total-container .total:nth-child(1) p');
            const descuentoElem = document.querySelector('.total-container .Total:nth-child(2) p');
            const ivaElem = document.querySelector('.total-container .total:nth-child(3) p');
            const totalElem = document.querySelector('.total-container .total:nth-child(4) p');
            if (subtotalElem) subtotalElem.textContent = '$0.00';
            if (descuentoElem) descuentoElem.textContent = '$0.00';
            if (ivaElem) ivaElem.textContent = '$0.00';
            if (totalElem) totalElem.textContent = '$0.00';
            return;
        }

        let html = `
            <table class="card-summary-table">
                <thead class="card-summary-thead">
                    <tr>
                        <th>N°</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Cantidad</th>
                        <th>Subtotal</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
        `;

        cart.forEach((item, idx) => {
            html += `
                <tr>
                    <td>${idx + 1}</td>
                    <td>${item.nombre}</td>
                    <td>$${item.precio}</td>
                    <td>
                        <button class="decrease-btn" data-idx="${idx}">-</button>
                        <span id="cantidad">${item.cantidad}</span>
                        <button class="increase-btn" data-idx="${idx}">+</button>
                    </td>
                    <td>$${(item.precio * item.cantidad).toFixed(2)}</td>
                    <td>
                        <button class="delete-button" data-idx="${idx}">
                            <i class="fas fa-trash"></i> 
                        </button>                    
                    </td>
                </tr>
            `;
        });

        html += `
                </tbody>
            </table>
        `;

        cartSummary.innerHTML = html;

        // Eventos para los botones
        cartSummary.querySelectorAll('.increase-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const idx = parseInt(btn.getAttribute('data-idx'));
                cart[idx].cantidad += 1;
                renderTableShops();
            });
        });

        cartSummary.querySelectorAll('.decrease-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const idx = parseInt(btn.getAttribute('data-idx'));
                if (cart[idx].cantidad > 1) {
                    cart[idx].cantidad -= 1;
                }
                renderTableShops();
            });
        });
        //eliminar producto
        cartSummary.querySelectorAll('.delete-button').forEach(btn => {
            btn.addEventListener('click', function() {
                const idx = parseInt(btn.getAttribute('data-idx'));
                cart.splice(idx, 1); // Elimina el producto del carrito
                renderTableShops();
            });
        });

        const subtotal = calcularSubtotal(cart);
        const descuento = calcularDescuento(subtotal);
        const subtotalConDescuento = subtotal - descuento;
        const iva = calcularIVA(subtotalConDescuento);
        const total = calcularTotal(cart);

        // Actualiza los elementos del DOM
        const subtotalElem = document.querySelector('.total-container .total:nth-child(1) p');
        const descuentoElem = document.querySelector('.total-container .Total:nth-child(2) p');
        const ivaElem = document.querySelector('.total-container .total:nth-child(3) p');
        const totalElem = document.querySelector('.total-container .total:nth-child(4) p');
        if (subtotalElem) subtotalElem.textContent = `$${subtotal.toFixed(2)}`;
        if (descuentoElem) descuentoElem.textContent = `$${descuento.toFixed(2)}`;
        if (ivaElem) ivaElem.textContent = `$${iva.toFixed(2)}`;
        if (totalElem) totalElem.textContent = `$${total.toFixed(2)}`;

        localStorage.setItem("cart-subtotal", subtotalConDescuento.toFixed(2));
        localStorage.setItem("cart-total", total.toFixed(2));
        localStorage.setItem("cart-cantidad", cart.reduce((acc, item) => acc + item.cantidad, 0));
        const carritoResumido = cart.map(item => ({
            producto_id: item.id_producto,
            precio_unitario: item.precio,
            cantidad: item.cantidad
        }));
        console.log('Carrito resumido guardado:', carritoResumido);

        localStorage.setItem("cart-productos", JSON.stringify(carritoResumido));
    }

    // Renderizar tarjetas con evento click
    function renderCards(products) {
        const container = document.getElementById('products-container');
        container.innerHTML = '';

        if (products && products.length > 0) {
            products.forEach(product => {
                const card = document.createElement('div');
                card.classList.add('card');
                card.innerHTML = `
                    <img src="${product.imagen || '../assets/blusa.png'}" alt="${product.nombre}">
                    <div class="container">
                        <h4><b>${product.nombre}</b></h4>
                        <p class="descripcion">${product.descripcion || ''}</p>
                        <p> $${product.precio}</p>
                    </div>
                `;
                // Evento click para agregar al carrito
                card.addEventListener('click', function() {
                    const existing = cart.find(item => item.id_producto === product.id_producto);
                    if (existing) {
                        existing.cantidad += 1;
                    } else {
                        cart.push({
                            id_producto: product.id_producto,
                            nombre: product.nombre,
                            precio: product.precio,
                            cantidad: 1
                        });
                    }
                    renderTableShops();
                });
                container.appendChild(card);
            });
        } else {
            container.innerHTML = `<p>No hay productos disponibles</p>`;
        }
    }


    // Fetch de productos
    fetchProducts().then(productos => {
        console.log('Productos:', productos);

        const tableBody = document.getElementById('product-table-body');
        if (tableBody) {
            renderTable(productos);
        }

        const cardsContainer = document.getElementById('products-container');
        if (cardsContainer) {
            renderCards(productos);
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn-checkout");
    btn.addEventListener("click", () => {
        window.location.href = '../Screens/checkout.html';
    });
});
