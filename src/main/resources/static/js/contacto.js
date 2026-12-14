document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formContacto");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", async function (event) {
        event.preventDefault();

        const contacto = {
            nombre: document.getElementById("nombre").value.trim(),
            telefono: document.getElementById("telefono").value.trim(),
            correo: document.getElementById("correo").value.trim(),
            nivel: document.getElementById("nivel").value,
            mensaje: document.getElementById("mensaje").value.trim()
        };

        const boton = formulario.querySelector('button[type="submit"]');
        boton.disabled = true;

        try {
            const respuesta = await fetch("/api/contactos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(contacto)
            });

            if (!respuesta.ok) {
                throw new Error("DATOS_INVALIDOS");
            }

            const texto = [
                "SOLICITUD DE INFORMACIÓN - NEWTON SCHOOL",
                "",
                "Nombre completo: " + contacto.nombre,
                "Teléfono: " + contacto.telefono,
                "Correo electrónico: " + contacto.correo,
                "Nivel de interés: " + contacto.nivel,
                "Mensaje: " + (contacto.mensaje || "Sin mensaje adicional")
            ].join("\n");

            formulario.reset();
            window.open(
                "https://wa.me/51937714816?text=" + encodeURIComponent(texto),
                "_blank",
                "noopener,noreferrer"
            );
        } catch (error) {
            console.error(error);
            alert(error.message === "DATOS_INVALIDOS"
                ? "Revisa los datos e intenta nuevamente."
                : "No se pudo conectar con el servidor.");
        } finally {
            boton.disabled = false;
        }
    });
});
