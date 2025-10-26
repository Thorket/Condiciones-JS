const imagen = document.querySelector("#lotus");

imagen.addEventListener("click", () => {
  if (imagen.classList.contains("borde-rojo-activo")) {
    imagen.classList.remove("borde-rojo-activo");
  } else {
    imagen.classList.add("borde-rojo-activo");
  }
});
