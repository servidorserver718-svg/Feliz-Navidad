
const finalOverlay = document.getElementById("finalOverlay");

// Mostrar la carta de despedida
function mostrarDespedida() {
  finalOverlay.classList.add("visible");
}

// Ocultar la carta si necesitas hacerlo desde tu código
function ocultarDespedida() {
  finalOverlay.classList.remove("visible");
}

// Permite volver a mostrar la animación de entrada
function reiniciarDespedida() {
  finalOverlay.classList.remove("visible");

  void finalOverlay.offsetWidth;

  finalOverlay.classList.add("visible");
}
