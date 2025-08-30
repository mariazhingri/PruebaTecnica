export function fetchProducts() {
    return axios.get('../../../api/products/listProducts.php')
        .then(response => response.data.data)
        .catch(error => {
            console.error('Error al obtener productos:', error);
            return [];
        });
}

export function addProducts(data) {
    return axios.post('../../../api/products/addProducts.php', data)
        .then(response => response.data)
        .catch(error => {
            console.error('Error al agregar productos:', error);
            return [];
        });
}

export function editProducts(id,data) {
    return axios.post('../../../api/products/editProducts.php', { id, ...data })
    .then(response => {
        console.log('Datos enviados al servidor:', { id, ...data });
        return response.data;
    })
    .catch(error => {
        console.error('Error al editar productos:', error);
        return [];
    });
}

export function deleteProduct(id) {
    return axios.post('../../../api/products/deleteProducts.php', { id })
        .then(response => response.data)
        .catch(error => {
            console.error('Error al eliminar producto:', error);
            return [];
        });
}
export function addOrders(data) {
    return axios.post('../../../api/orders/addOrders.php', data)
        .then(response => {
            console.log('Datos enviados al servidor:', data);
            return response.data;
        })
        .catch(error => {
            console.error('Error al agregar pedidos:', error);
            return [];
        });
}
export function listOrders() {
    return axios.get('../../../api/orders/listOrders.php')
        .then(response => {
            console.log('respuesta del servidor', response);
            return response.data;
        })
        .catch(error => {
            console.error('Error al obtener pedidos:', error);
            return [];
        });
}

export function validationStock(id) {
    return axios.post('../../../api/products/validationStock.php', { id })
        .then(response => response.data)
        .catch(error => {
            console.error('Error al validar stock:', error);
            return [];
        });
}