const formulario = document.getElementById("formContacto");

if (formulario) {

    formulario.addEventListener("submit", async function (event) {

        event.preventDefault();

        const contacto = {
            nombre: document.getElementById("nombre").value,
            telefono: document.getElementById("telefono").value,
            correo: document.getElementById("correo").value,
            nivel: document.getElementById("nivel").value,
            mensaje: document.getElementById("mensaje").value
        };

        try {

            const respuesta = await fetch("/api/contactos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contacto)
            });

            if (respuesta.ok) {

                alert("Solicitud enviada correctamente");

                formulario.reset();

            } else {

                alert("Error al enviar la solicitud");

            }

        } catch (error) {

            console.error("Error:", error);

            alert("No se pudo conectar con el servidor");

        }

    });

}