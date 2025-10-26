const boton = document.querySelector("#btn-verificar");

boton.addEventListener("click", () => {
  const input1 = document.querySelector("#sticker1");
  const input2 = document.querySelector("#sticker2");
  const input3 = document.querySelector("#sticker3");

  const val1 = Number(input1.value) || 0;
  const val2 = Number(input2.value) || 0;
  const val3 = Number(input3.value) || 0;

  const totalStickers = val1 + val2 + val3;

  const parrafoResultado = document.querySelector("#resultado-texto");

  if (totalStickers <= 10) {
    parrafoResultado.innerHTML = "Llevas " + totalStickers + " stickers";
    parrafoResultado.classList.remove("error");
  } else {
    parrafoResultado.innerHTML = "Llevas demasiados stickers";
    parrafoResultado.classList.add("error");
  }
});
