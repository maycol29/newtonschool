// =====================================================
// MENÚ HAMBURGUESA PARA CELULAR
// =====================================================
document.addEventListener("DOMContentLoaded", function () {

    const boton = document.getElementById("menuToggle");
    const menu = document.querySelector(".header .menu");

    if (!boton || !menu) {
        return;
    }

    function cerrar() {
        boton.classList.remove("abierto");
        menu.classList.remove("abierto");
        boton.setAttribute("aria-expanded", "false");
        boton.setAttribute("aria-label", "Abrir menú");
    }

    boton.addEventListener("click", function () {
        const abierto = menu.classList.toggle("abierto");
        boton.classList.toggle("abierto", abierto);
        boton.setAttribute("aria-expanded", abierto ? "true" : "false");
        boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    // Cierra al tocar un enlace del menú
    menu.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", cerrar);
    });

    // Cierra al volver a pantalla grande
    window.addEventListener("resize", function () {
        if (window.innerWidth > 900) {
            cerrar();
        }
    });
});
