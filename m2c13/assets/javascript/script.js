// Referencias a los elementos del DOM 
const form = document.getElementById("registroForm"); // ID 
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");
const inputEdad = document.getElementById("edad");
const areaMensaje = document.getElementById("mensaje"); // ID 

// --- FUNCIONES DE VALIDACIÓN ESPECÍFICAS ---

/**
 * Función que verifica si el valor contiene SÓLO letras (mayúsculas/minúsculas) y espacios.
 * @param {string} valor - El valor del campo Nombre.
 * @returns {boolean} - true si solo contiene letras y espacios.
 */
function validarSoloLetras(valor) {
    // Regex: ^[a-zA-Z\s]+$ -> Solo letras y espacios
    const regex = /^[a-zA-Z\s]+$/; 
    return regex.test(valor);
}

// Función para mostrar mensajes en el área designada
function mostrarMensaje(texto, tipo) {
    areaMensaje.textContent = texto; // Escribe el texto

    // Limpia clases anteriores y agrega la nueva
    areaMensaje.className = "";
    areaMensaje.classList.add(tipo); // 'error' o 'ok'
}

// Función principal de validación
function validarFormulario(evento) {
    // Evita que el formulario se envíe automáticamente
    evento.preventDefault();

    // Obtiene y limpia los valores
    const nombre = inputNombre.value.trim();
    const correo = inputCorreo.value.trim();
    const edadStr = inputEdad.value.trim();
    const edad = Number(edadStr);

    // 1) Verificar que los campos no estén vacíos
    if (!nombre || !correo || !edadStr) {
        mostrarMensaje("Todos los campos son obligatorios.", "error");
        return;
    }

    //  NUEVA RESTRICCIÓN: Solo letras para el Nombre
    if (!validarSoloLetras(nombre)) {
        mostrarMensaje("El Nombre solo puede contener letras y espacios.", "error");
        return;
    }

    // 2) Validar formato mínimo de correo 
    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronCorreo.test(correo)) {
        mostrarMensaje("Ingresa un correo electrónico válido.", "error");
        return;
    }

    // 3) Verificar que la edad sea un número mayor de 18
    // (Tu condición original era 'mayor o igual a 18', la mantengo)
    if (Number.isNaN(edad) || edad < 18) {
        mostrarMensaje("La edad debe ser un número mayor o igual a 18.", "error");
        return;
    }

    // Si todo está correcto
    mostrarMensaje(" Registro completado correctamente.", "ok");
    
    // Opcional: Limpiar el formulario
    // form.reset();
}

// Asocia la función al evento submit del formulario 
form.addEventListener("submit", validarFormulario);