if (localStorage.getItem("sesionActiva") !== "true") {
    window.location.href = "login.html";
}

document.getElementById("dato1").textContent =
    localStorage.getItem("nombre");

document.getElementById("dato2").textContent =
    localStorage.getItem("destino");

document.getElementById("dato3").textContent =
    localStorage.getItem("fecha");

document.getElementById("dato4").textContent =
    localStorage.getItem("pasajeros");

document.getElementById("dato5").textContent =
    localStorage.getItem("hospedaje");

document.getElementById("btnCerrar").addEventListener("click", function () {

    localStorage.removeItem("sesionActiva");
    localStorage.removeItem("usuario");

    localStorage.removeItem("nombre");
    localStorage.removeItem("destino");
    localStorage.removeItem("fecha");
    localStorage.removeItem("pasajeros");
    localStorage.removeItem("hospedaje");

    window.location.href = "login.html";
});