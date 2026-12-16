const formulario = document.getElementById("aviso");
const resumen = document.getElementById("resumen");
const campos = Array.from(formulario.querySelectorAll("input, select, textarea"));

function esCifra(caracter) {
  return caracter >= "0" && caracter <= "9";
}

function esLetra(caracter) {
  return caracter.toLocaleLowerCase() !== caracter.toLocaleUpperCase();
}

function separaPalabras(texto) {
  const palabras = [];
  let palabra = "";

  for (const caracter of texto.trim()) {
    if (caracter === " " || caracter === "\t" || caracter === "\n" || caracter === "\r") {
      if (palabra) palabras.push(palabra);
      palabra = "";
    } else {
      palabra += caracter;
    }
  }

  if (palabra) palabras.push(palabra);
  return palabras;
}

// Exige al menos nombre y apellido, con la inicial de cada palabra en mayúscula.
function validaNombre(texto) {
  const palabras = separaPalabras(texto);
  if (palabras.length < 2) {
    return "Escribe el nombre y al menos un apellido.";
  }

  for (const palabra of palabras) {
    const inicial = palabra[0];
    if (!esLetra(inicial) || inicial !== inicial.toLocaleUpperCase()) {
      return "La primera letra de cada palabra debe ir en mayúscula.";
    }
  }
  return "";
}

// Devuelve un mensaje por campo sin usar expresiones regulares.
function errorCampo(campo) {
  const texto = campo.value.trim();
  if (campo.type === "checkbox") {
    return campo.checked ? "" : "Acepta el uso de los datos para ver el resumen.";
  }
  if (!texto) {
    return campo.id === "edad" ? "Elige una franja de edad." : "Completa este campo.";
  }

  if (campo.id === "nombre") {
    return validaNombre(texto);
  }

  if (campo.id === "postal") {
    if (texto.length !== 5 || !Array.from(texto).every(esCifra)) {
      return "El código postal debe tener exactamente cinco cifras.";
    }
  }

  if (campo.id === "correo") {
    const arroba = texto.indexOf("@");
    const dominio = texto.slice(arroba + 1);
    const punto = dominio.indexOf(".");
    if (
      arroba < 1 ||
      arroba !== texto.lastIndexOf("@") ||
      punto < 1 ||
      punto === dominio.length - 1 ||
      campo.validity.typeMismatch
    ) {
      return "Revisa el correo: debe incluir una sola @ y un punto después.";
    }
  }

  if (campo.id === "clave") {
    let cifras = 0;
    let mayuscula = false;
    let minuscula = false;
    let simbolo = false;
    const signos = "!@#$%&?";

    for (const caracter of campo.value) {
      if (esCifra(caracter)) cifras += 1;
      if (esLetra(caracter) && caracter === caracter.toLocaleUpperCase()) mayuscula = true;
      if (esLetra(caracter) && caracter === caracter.toLocaleLowerCase()) minuscula = true;
      if (signos.includes(caracter)) simbolo = true;
    }

    if (campo.value.length < 8 || cifras < 2 || !mayuscula || !minuscula || !simbolo) {
      return "Usa al menos 8 caracteres, mayúscula, minúscula, dos cifras y un símbolo permitido.";
    }
  }

  if (campo.id === "repite" && campo.value !== document.getElementById("clave").value) {
    return "Las contraseñas no coinciden.";
  }

  return "";
}

// Se normaliza al salir o enviar, para no eliminar el espacio mientras se escribe.
function normalizaNombre() {
  const nombre = document.getElementById("nombre");
  nombre.value = separaPalabras(nombre.value)
    .map((palabra) => palabra[0].toLocaleUpperCase() + palabra.slice(1))
    .join(" ");
}

function revisar(campo) {
  const error = errorCampo(campo);
  document.getElementById(campo.id + "-error").textContent = error;
  campo.setAttribute("aria-invalid", error ? "true" : "false");
  return error === "";
}

campos.forEach((campo, indice) => {
  campo.addEventListener("blur", (evento) => {
    if (campo.id === "nombre") normalizaNombre();
    if (!revisar(campo) && evento.relatedTarget) {
      const siguienteIndice = campos.indexOf(evento.relatedTarget);
      if (siguienteIndice > indice) {
        campo.focus();
      }
    }
  });

  campo.addEventListener("keydown", (evento) => {
    if (evento.key === "Tab" && !evento.shiftKey) {
      if (campo.id === "nombre") normalizaNombre();
      if (!revisar(campo)) evento.preventDefault();
    }
  });

  const actualizaCampo = () => {
    resumen.replaceChildren();
    revisar(campo);

    const repite = document.getElementById("repite");
    if (campo.id === "clave" && repite.hasAttribute("aria-invalid")) {
      revisar(repite);
    }
  };

  campo.addEventListener("input", actualizaCampo);
  campo.addEventListener("change", actualizaCampo);
});

formulario.querySelectorAll("[data-password-toggle]").forEach((boton) => {
  boton.addEventListener("click", () => {
    const campo = document.getElementById(boton.dataset.passwordToggle);
    const mostrar = campo.type === "password";
    campo.type = mostrar ? "text" : "password";
    boton.textContent = mostrar ? "Ocultar" : "Mostrar";
    boton.setAttribute("aria-pressed", String(mostrar));
  });
});

// Valida todos los campos antes de mostrar un resumen que excluye las contraseñas.
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  resumen.replaceChildren();
  normalizaNombre();

  let primerCampoIncorrecto = null;
  for (const campo of campos) {
    if (!revisar(campo) && !primerCampoIncorrecto) {
      primerCampoIncorrecto = campo;
    }
  }

  if (primerCampoIncorrecto) {
    primerCampoIncorrecto.focus();
    return;
  }

  const titulo = document.createElement("h2");
  titulo.textContent = "Resumen del aviso";
  const confirmacion = document.createElement("p");
  confirmacion.textContent = "El resumen de prueba está preparado. No se ha enviado ningún aviso real.";
  resumen.append(titulo, confirmacion);

  for (const id of ["cruce", "detalle", "nombre", "edad", "postal", "correo"]) {
    const campo = document.getElementById(id);
    const linea = document.createElement("p");
    const valor = campo.tagName === "SELECT"
      ? campo.options[campo.selectedIndex].textContent
      : campo.value.trim();
    linea.textContent = campo.labels[0].textContent.trim() + ": " + valor;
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

  formulario.querySelectorAll("[data-password-toggle]").forEach((boton) => {
    const campo = document.getElementById(boton.dataset.passwordToggle);
    campo.type = "password";
    boton.textContent = "Mostrar";
    boton.setAttribute("aria-pressed", "false");
  });
});
