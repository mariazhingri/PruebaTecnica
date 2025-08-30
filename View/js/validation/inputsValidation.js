export function validarTelefono(telefono) {
    const valor = telefono.trim();
    if (!valor) return { valido: false, mensaje: 'El teléfono es obligatorio' };
    if (!/^\d+$/.test(valor)) return { valido: false, mensaje: 'El teléfono solo puede contener números' };
    if (valor.length !== 10) return { valido: false, mensaje: 'El teléfono debe tener 10 dígitos' };
    return { valido: true };
}

export function validarCorreo(email) {
    const valor = email.trim();
    if (!valor) return { valido: false, mensaje: 'El correo es obligatorio' };
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(valor)) return { valido: false, mensaje: 'El correo no es válido' };
    return { valido: true };
}

export function validarNombre(nombre) {
    const valor = nombre.trim();
    if (!valor) return { valido: false, mensaje: 'El nombre es obligatorio' };
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    if (!regex.test(valor)) return { valido: false, mensaje: 'El nombre solo puede contener letras y espacios' };
    return { valido: true };
}

export function validarDireccion(direccion) {
    const valor = direccion.trim();
    if (!valor) return { valido: false, mensaje: 'La dirección es obligatoria' };
    const regex = /^[A-Za-z0-9ÁÉÍÓÚáéíóúñÑ\s\.,#-]+$/;
    if (!regex.test(valor)) return { valido: false, mensaje: 'La dirección contiene caracteres no permitidos' };
    return { valido: true };
}

export function validarStock(stock) {
    const valor = stock.toString().trim();
    if (!valor) return { valido: false, mensaje: 'El stock es obligatorio' };
    const regex = /^[0-9]+$/;
    if (!regex.test(valor)) return { valido: false, mensaje: 'El stock debe ser un número entero positivo' };
    return { valido: true };
}
