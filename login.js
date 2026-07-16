// ========================================
// LOGIN.JS
// Funciones del formulario de inicio
// ========================================

// Mostrar / Ocultar contraseña
const password = document.getElementById("password");
const mostrar = document.getElementById("mostrar");

mostrar.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";
        mostrar.classList.remove("fa-eye");
        mostrar.classList.add("fa-eye-slash");

    } else {

        password.type = "password";
        mostrar.classList.remove("fa-eye-slash");
        mostrar.classList.add("fa-eye");

    }

});

// Validación del formulario
const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", function (e) {

    const correo = document.getElementById("correo").value.trim();
    const clave = document.getElementById("password").value.trim();

    // Validar correo
    if (correo === "") {

        alert("Debe ingresar un correo electrónico.");
        e.preventDefault();
        return;

    }

    // Validar formato de correo
    const expresionCorreo =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionCorreo.test(correo)) {

        alert("Ingrese un correo válido.");
        e.preventDefault();
        return;

    }

    // Validar contraseña
    if (clave === "") {

        alert("Debe ingresar una contraseña.");
        e.preventDefault();
        return;

    }

    if (clave.length < 6) {

        alert("La contraseña debe tener al menos 6 caracteres.");
        e.preventDefault();
        return;

    }

});

// Efecto al cargar la página
window.addEventListener("load", () => {

    document.querySelector(".lado-izquierdo").style.opacity = "0";
    document.querySelector(".lado-derecho").style.opacity = "0";

    setTimeout(() => {

        document.querySelector(".lado-izquierdo").style.transition = "1s";
        document.querySelector(".lado-derecho").style.transition = "1s";

        document.querySelector(".lado-izquierdo").style.opacity = "1";
        document.querySelector(".lado-derecho").style.opacity = "1";

    }, 100);

});