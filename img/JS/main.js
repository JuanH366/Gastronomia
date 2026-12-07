document.addEventListener("DOMContentLoaded", () => {
    // Manejo del formulario de contacto
    const formulario = document.querySelector(".formulario-contacto");

    if (formulario) {
        formulario.addEventListener("submit", (event) => {
            event.preventDefault();

            const nombre = document.getElementById("nombre")?.value.trim();
            const correo = document.getElementById("correo")?.value.trim();
            const region = document.getElementById("region-interes")?.value;
            const mensaje = document.getElementById("mensaje")?.value.trim();

            if (!nombre || !correo || !mensaje) {
                alert("Por favor, completa todos los campos obligatorios.");
                return;
            }

            alert(`¡Gracias, ${nombre}! Tu mensaje sobre la región ${region} ha sido recibido.`);
            formulario.reset();
        });
    }
});