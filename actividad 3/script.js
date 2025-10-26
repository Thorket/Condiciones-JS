const boton = document.querySelector("#btn-ingresar");

boton.addEventListener("click", () => {
  const d1 = document.querySelector("#digit1").value;
  const d2 = document.querySelector("#digit2").value;
  const d3 = document.querySelector("#digit3").value;

  const password = d1 + d2 + d3;

  const resultado = document.querySelector("#resultado-password");

  if (password === "911") {
    resultado.innerHTML = "password 1 correcto";
    resultado.className = "correcto";
  } else if (password === "714") {
    resultado.innerHTML = "password 2 es correcto";
    resultado.className = "correcto";
  } else {
    resultado.innerHTML = "password incorrecto";
    resultado.className = "incorrecto";
  }
});
