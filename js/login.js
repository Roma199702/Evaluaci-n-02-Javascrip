const formLogin = document.getElementById("formLogin");
const errores = document.getElementById("errores");

formLogin.addEventListener("submit", function (e) {
    e.preventDefault();

    errores.innerHTML = "";

    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    let listaErrores = [];

    if (usuario === "") {
        listaErrores.push("El usuario es obligatorio.");
    }

    if (password === "") {
        listaErrores.push("La contraseña es obligatoria.");
    }

    if (listaErrores.length > 0) {
        mostrarErrores(listaErrores);
        return;
    }

    const usuarioValido = "romane.nunez";
    const passwordValida = "JS2026RN11";

    if (usuario !== usuarioValido || password !== passwordValida) {
        mostrarErrores(["Usuario o contraseña incorrectos."]);
        return;
    }

    localStorage.setItem("sesionActiva", "true");
    localStorage.setItem("usuario", usuario);

    window.location.href = "formulario.html";
});

function mostrarErrores(erroresArray) {
    let html = "<ul>";

    erroresArray.forEach(error => {
        html += `<li>${error}</li>`;
    });

    html += "</ul>";

    errores.innerHTML = html;
}