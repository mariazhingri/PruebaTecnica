import { calcularSubtotal, calcularDescuento, calcularIVA, calcularTotal } from './cartCalculation.js';
import { listOrders } from './api/apiProducts.js';

document.addEventListener('DOMContentLoaded', function() {
    let ordersData = []; // variable global para poder usar en el modal

    function renderTable(orders) {
        const tableBody = document.getElementById('order-table-body');
        tableBody.innerHTML = '';

        if (orders && orders.length > 0) {
            orders.forEach((pedido, idx) => {
                const items = pedido.items || [];
                const subtotal = calcularSubtotal(items);
                const descuento = calcularDescuento(subtotal);
                const subtotalConDescuento = subtotal - descuento;
                const iva = calcularIVA(subtotalConDescuento);
                const total = subtotalConDescuento + iva;

                console.log('Pedido:', pedido, 'Subtotal:', subtotal, 'Total:', total);

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${idx + 1}</td>
                    <td>${pedido.nombre}</td>
                    <td>${pedido.fecha}</td>
                    <td>${subtotal.toFixed(2)}</td>
                    <td>${iva.toFixed(2)}</td>
                    <td>${total.toFixed(2)}</td>
                    <td>
                        <button class="detail-button" data-id="${pedido.id_pedido}">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        } else {
            tableBody.innerHTML = `<tr><td colspan="7">No hay productos disponibles</td></tr>`;
        }
    }

    // Modal
    const modal = document.getElementById('order-modal');
    const modalBody = document.getElementById('order-modal-body');
    const closeModal = document.getElementById('close-modal');

    function openOrderModal(pedido) {
        modalBody.innerHTML = '';
        pedido.items.forEach((item, idx) => {
            const nombre = item.nombre || '';
            const cantidad = Number(item.cantidad) || 0;
            const precio = Number(item.precio) || 0;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${idx + 1}</td>
                <td>${nombre}</td>
                <td>${cantidad}</td>
                <td>${precio.toFixed(2)}</td>
                <td>${(cantidad * precio).toFixed(2)}</td>
            `;
            modalBody.appendChild(row);
        });
        modal.style.display = 'block';
    }


    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    // Delegar evento click a los botones de detalle
    document.getElementById('order-table-body').addEventListener('click', (e) => {
        const btn = e.target.closest('.detail-button');
        if (!btn) return;

        const idPedido = parseInt(btn.dataset.id, 10);
        const pedido = ordersData.find(o => o.id_pedido === idPedido);
        if (pedido) openOrderModal(pedido);
    });

    // Fetch de pedidos
    listOrders().then(response => {
        ordersData = response.data || [];
        renderTable(ordersData);
    }).catch(err => console.error('Error al cargar pedidos:', err));
});
