export const calcularSubtotal = (cart) =>
    cart.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

export const calcularDescuento = (subtotal) =>
    subtotal > 100 ? subtotal * 0.10 : 0;

export const calcularIVA = (subtotalConDescuento, porcentaje = 12) =>
    subtotalConDescuento * (porcentaje / 100);

export const calcularTotal = (cart) => {
    const subtotal = calcularSubtotal(cart);
    const descuento = calcularDescuento(subtotal);
    const subtotalConDescuento = subtotal - descuento;
    const iva = calcularIVA(subtotalConDescuento);
    return subtotalConDescuento + iva;
};