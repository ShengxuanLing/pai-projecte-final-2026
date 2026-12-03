const formulario = document.getElementById("aviso");
const resumen = document.getElementById("resumen");
const campos = formulario.querySelectorAll("input, select, textarea");

function esCifra(letra) {
  return letra >= "0" && letra <= "9";
}

function errorCampo(campo) {
  const texto = campo.value.trim();
  if (campo.type === "checkbox") {
    return campo.checked ? "" : "Acepta el uso de los datos para ver el resumen.";
  }
  if (!texto) return campo.id === "edad" ? "Elige una franja de edad." : "Completa este campo.";

  if (campo.id === "nombre") {
    const inicial = texto[0];
    if (inicial === inicial.toLowerCase() || inicial !== inicial.toUpperCase()) {
      return "Empieza el nombre con una letra mayúscula.";
    }
  }
  if (campo.id === "postal") {
    if (texto.length !== 5 || !Array.from(texto).every(esCifra)) {
      return "El código postal tiene que tener cinco cifras.";
    }
  }
  if (campo.id === "correo") {
    const arroba = texto.indexOf("@");
    const dominio = texto.slice(arroba + 1);
    const punto = dominio.indexOf(".");
    if (arroba < 1 || arroba !== texto.lastIndexOf("@") || punto < 1 ||
        dominio.endsWith(".") || campo.validity.typeMismatch) {
      return "Revisa el correo. Por ejemplo, ana@ejemplo.es.";
    }
  }
  if (campo.id === "clave") {
    let cifras = 0;
    let mayuscula = false;
    let minuscula = false;
    let simbolo = false;
    const signos = "!¡?¿@#$%&*()[]{}<>/\\|:;,.-_+=~^`'\"·€ºª";
    for (const letra of campo.value) {
      if (esCifra(letra)) cifras++;
      if (letra !== letra.toLowerCase()) mayuscula = true;
      if (letra !== letra.toUpperCase()) minuscula = true;
      if (signos.includes(letra)) simbolo = true;
    }
    if (campo.value.length < 8 || cifras < 2 || !mayuscula || !minuscula || !simbolo) {
      return "Falta algún requisito de la contraseña.";
    }
  }
  if (campo.id === "repite" && campo.value !== document.getElementById("clave").value) {
    return "Las contraseñas no coinciden.";
  }
  return "";
}

function revisar(campo) {
  const error = errorCampo(campo);
  document.getElementById(campo.id + "-error").textContent = error;
  campo.setAttribute("aria-invalid", error ? "true" : "false");
  return error === "";
}

for (const campo of campos) {
  campo.addEventListener("blur", () => revisar(campo));
  campo.addEventListener("input", () => {
    resumen.replaceChildren();
    if (campo.hasAttribute("aria-invalid") || campo.type === "checkbox" || campo.id === "edad") {
      revisar(campo);
    }
    const repite = document.getElementById("repite");
    if (campo.id === "clave" && repite.hasAttribute("aria-invalid")) revisar(repite);
  });
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  resumen.replaceChildren();
  let primero = null;
  for (const campo of campos) {
    if (!revisar(campo) && !primero) primero = campo;
  }
  if (primero) {
    primero.focus();
    return;
  }

  const titulo = document.createElement("h2");
  titulo.textContent = "Resumen del aviso";
  resumen.append(titulo);
  // solo copiamos los campos que queremos enseñar
  for (const id of ["cruce", "detalle", "nombre", "edad", "postal", "correo"]) {
    const campo = document.getElementById(id);
    const linea = document.createElement("p");
    linea.textContent = campo.labels[0].textContent + ": " + campo.value.trim();
    resumen.append(linea);
  }
  resumen.scrollIntoView({block: "nearest"});
});

formulario.addEventListener("reset", () => {
  resumen.replaceChildren();
  for (const campo of campos) {
    campo.removeAttribute("aria-invalid");
    document.getElementById(campo.id + "-error").textContent = "";
  }
});
