// Valida el formulario de login en el navegador, antes de enviarlo.
// El servidor lo vuelve a comprobar todo (forms.py): esto es solo una comodidad.
const formulario = document.getElementById("entrar");
const campoEmail = document.getElementById("email");
const campoClave = document.getElementById("password");

formulario.addEventListener("submit", (evento) => {
limpiarErrores(formulario);
let hayErrores = false;

if (!campoEmail.value.includes("@")) {
mostrarError(campoEmail, "El correo debe contener una arroba.");
hayErrores = true;
}

if (campoClave.value.length < 6) {
mostrarError(campoClave, "La contraseña necesita al menos 6  caracteres.");
hayErrores = true;
}

if (hayErrores) {
evento.preventDefault();
}
}
);

