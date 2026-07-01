const formulario = document.getElementById("formulario-registro");
const tablaRegistros = document.getElementById("tabla-registros");
const contadorRegistros = document.getElementById("contador-registros");
const sinRegistros = document.getElementById("sin-registros");
const tablaContenedor = document.getElementById("tabla-contenedor");

const nombresPaises = {
    mx: "México",
    es: "España",
    ar: "Argentina",
    co: "Colombia",
    cl: "Chile"
};

let totalRegistros = 0;

const campos = {
    nombre: {
        input: document.getElementById("nombre"),
        error: document.getElementById("error-nombre"),
        contenedor: document.getElementById("nombre").closest(".campo")
    },
    email: {
        input: document.getElementById("email"),
        error: document.getElementById("error-email"),
        contenedor: document.getElementById("email").closest(".campo")
    },
    comentario: {
        input: document.getElementById("comentario"),
        error: document.getElementById("error-comentario"),
        contenedor: document.getElementById("comentario").closest(".campo")
    },
    tipoCuenta: {
        error: document.getElementById("error-tipo-cuenta"),
        contenedor: document.querySelector('fieldset')
    },
    pais: {
        input: document.getElementById("pais"),
        error: document.getElementById("error-pais"),
        contenedor: document.getElementById("pais").closest(".campo")
    },
    terminos: {
        input: document.getElementById("terminos"),
        error: document.getElementById("error-terminos"),
        contenedor: document.querySelector(".campo-checkbox")
    }
};

function limpiarErrores() {
    Object.values(campos).forEach((campo) => {
        campo.error.textContent = "";
        campo.contenedor.classList.remove("invalido");
    });
}

function mostrarError(campo, mensaje) {
    campo.error.textContent = mensaje;
    campo.contenedor.classList.add("invalido");
}

function validarNombre(valor) {
    if (valor.trim() === "") {
        return "El nombre es obligatorio.";
    }
    if (valor.trim().length < 3) {
        return "El nombre debe tener al menos 3 caracteres.";
    }
    if (!/^[A-ZÁÉÍÓÚÑa-záéíóúñ]+(?:\s[A-ZÁÉÍÓÚÑa-záéíóúñ]+)*$/.test(valor.trim())) {
        return "Solo se permiten letras y espacios.";
    }
    return "";
}

function validarEmail(valor) {
    if (valor.trim() === "") {
        return "El correo es obligatorio.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim())) {
        return "Ingresa un correo válido (ej. usuario@dominio.com).";
    }
    return "";
}

function validarComentario(valor) {
    if (valor.trim() === "") {
        return "El comentario es obligatorio.";
    }
    if (valor.trim().length < 10) {
        return "El comentario debe tener al menos 10 caracteres.";
    }
    return "";
}

function validarTipoCuenta() {
    const seleccionado = document.querySelector('input[name="tipo-cuenta"]:checked');
    if (!seleccionado) {
        return "Selecciona un tipo de cuenta.";
    }
    return "";
}

function validarPais(valor) {
    if (valor === "") {
        return "Debes seleccionar un país.";
    }
    return "";
}

function validarTerminos(checked) {
    if (!checked) {
        return "Debes aceptar los términos y condiciones.";
    }
    return "";
}

function validarFormulario() {
    limpiarErrores();

    const nombre = campos.nombre.input.value;
    const email = campos.email.input.value;
    const comentario = campos.comentario.input.value;
    const pais = campos.pais.input.value;
    const terminos = campos.terminos.input.checked;

    const errores = [
        { campo: campos.nombre, mensaje: validarNombre(nombre) },
        { campo: campos.email, mensaje: validarEmail(email) },
        { campo: campos.comentario, mensaje: validarComentario(comentario) },
        { campo: campos.tipoCuenta, mensaje: validarTipoCuenta() },
        { campo: campos.pais, mensaje: validarPais(pais) },
        { campo: campos.terminos, mensaje: validarTerminos(terminos) }
    ];

    let esValido = true;

    errores.forEach(({ campo, mensaje }) => {
        if (mensaje) {
            mostrarError(campo, mensaje);
            esValido = false;
        }
    });

    return esValido;
}

function agregarRegistro(datos) {
    totalRegistros += 1;

    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${totalRegistros}</td>
        <td>${datos.nombre}</td>
        <td>${datos.email}</td>
        <td title="${datos.comentario}">${datos.comentario}</td>
        <td>${datos.tipoCuenta}</td>
        <td>${datos.pais}</td>
    `;

    tablaRegistros.appendChild(fila);
    contadorRegistros.textContent = totalRegistros;
    sinRegistros.classList.add("oculto");
    tablaContenedor.classList.remove("oculto");
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    const tipoCuentaSeleccionado = document.querySelector('input[name="tipo-cuenta"]:checked');

    const datos = {
        nombre: campos.nombre.input.value.trim(),
        email: campos.email.input.value.trim(),
        comentario: campos.comentario.input.value.trim(),
        tipoCuenta: tipoCuentaSeleccionado.value === "personal" ? "Personal" : "Empresa",
        pais: nombresPaises[campos.pais.input.value]
    };

    agregarRegistro(datos);
    formulario.reset();
    limpiarErrores();
});

formulario.addEventListener("reset", () => {
    setTimeout(limpiarErrores, 0);
});
