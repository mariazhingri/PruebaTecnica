import { fetchProducts, addProducts, editProducts, deleteProduct } from './api/apiProducts.js';

document.addEventListener('DOMContentLoaded', function() {
    
    function setEditMode(isEditing) {
        btn.textContent = isEditing ? 'Guardar cambios' : 'Agregar';
    }

    // Renderizar tabla
    function renderTable(products) {
        const tableBody = document.getElementById('product-table-body');
        tableBody.innerHTML = ''; 

        if (products && products.length > 0) {
            products.forEach((product, idx) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${idx + 1}</td>
                    <td>${product.sku}</td>
                    <td>${product.nombre}</td>
                    <td>${product.precio}</td>
                    <td>${product.stock}</td>
                    <td>${product.stock > 0 ? 'Disponible' : 'Sin stock'}</td>
                    <td>
                        <button class="edit-button" data-id="${product.id_producto}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="delete-button" data-id="${product.id_producto}">
                            <i class="fas fa-trash"></i> 
                        </button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
            // Evento para editar
            tableBody.querySelectorAll('.edit-button').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = btn.getAttribute('data-id');
                    console.log('Editar producto con ID:', id);
                    if (window.editingProductId === id) return; // Ya estás editando este producto

                    const product = products.find(p => p.id_producto == id);
                    document.getElementById('product-sku').value = product.sku;
                    document.getElementById('product-name').value = product.nombre;
                    document.getElementById('product-price').value = product.precio;
                    document.getElementById('product-stock').value = product.stock;
                    window.editingProductId = id;
                    setEditMode(true);
                });
            });
            //evento para eliminar
            tableBody.querySelectorAll('.delete-button').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = btn.getAttribute('data-id');
                    console.log('Eliminar producto con ID:', id);
                    if (confirm('¿Seguro que deseas eliminar este producto?')) {
                        deleteProduct(id).then(response => {
                            limpiarInputs();
                            setEditMode(false);
                            fetchProducts().then(products => renderTable(products));
                        });
                    }
                });
            });
        } else {
            tableBody.innerHTML = `<tr><td colspan="7">No hay productos disponibles</td></tr>`;
        }
    }
    
    const btn = document.getElementById('add-product-button');
    btn.addEventListener('click', function() {
        const sku = document.getElementById('product-sku').value;
        const nombre = document.getElementById('product-name').value;
        const precio = parseFloat(document.getElementById('product-price').value);
        const stock = parseInt(document.getElementById('product-stock').value, 10);
        const estado = 'A';

        const data = { sku, nombre, precio, stock, estado };
        console.log('Datos a enviar:', data);
        if (window.editingProductId) {
            editProducts(window.editingProductId, data).then(response => {
                window.editingProductId = null;
                limpiarInputs();
                setEditMode(false);
                fetchProducts().then(products => renderTable(products));
            });
        } else {
            addProducts(data).then(response => {
                console.log('Respuesta:', response);
                limpiarInputs();
                fetchProducts().then(products => {renderTable(products);});
            });
        }
    });
    function limpiarInputs() {
        document.getElementById('product-sku').value = '';
        document.getElementById('product-name').value = '';
        document.getElementById('product-price').value = '';
        document.getElementById('product-stock').value = '';
    }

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