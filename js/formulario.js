if (localStorage.getItem("sesionActiva") !== "true") {
    window.location.href = "login.html";
}

document.getElementById("nombreUsuario").textContent =
    localStorage.getItem("usuario");

const formulario = document.getElementById("formulario");
const errores = document.getElementById("errores");

formulario.addEventListener("click", () => {

    let listaErrores = [];

    const nombre = document.getElementById("nombre").value.trim();
    const destino = document.getElementById("destino").value.trim();
    const fecha = document.getElementById("fecha").value;
    const pasajeros = document.getElementById("pasajeros").value;
    const hospedaje = document.getElementById("hospedaje").value;

    if (nombre === "") {
        listaErrores.push("Debe ingresar el nombre del pasajero.");
    }

    if (destino === "") {
        listaErrores.push("Debe ingresar un destino");
    }

    if (fecha === "") {
        listaErrores.push("Debe seleccionar una fecha");
    }

      if(pasajeros === ""){
        listaErrores.push("Debes ingresar de pasajero");
    }else if (parseFloat (promedio) < 1 || parseFloat (promedio) >7){
        listaErrores.push("Los pasajeros deben ser de 1 a 8");
    }

    if (hospedaje === "") {
        listaErrores.push("Debe seleccionar un hospedaje");
    }

    if (listaErrores.length > 0) {
        mostrarErrores(listaErrores);
        return;
    }

    localStorage.setItem("nombre", nombre);
    localStorage.setItem("destino", destino);
    localStorage.setItem("fecha", fecha);
    localStorage.setItem("pasajeros", pasajeros);
    localStorage.setItem("hospedaje", hospedaje);

    window.location.href = "exito.html";
});

function mostrarErrores(erroresArray) {
    let html = "<ul>";

    erroresArray.forEach(error => {
        html += `<li>${error}</li>`;
    });

    html += "</ul>";

    errores.innerHTML = html;
}