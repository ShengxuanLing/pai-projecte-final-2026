/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats. No modifiquis el contingut de js/script.js.

  Després de completar una funció, crea l'esdeveniment corresponent sobre
  l'enllaç del menú. Aquesta connexió també forma part de l'exercici.
*/

function exercici01() {
  const resultat = document.getElementById("resultats");
  resultat.textContent = obj.length === 0
    ? "Carrega primer el CSV."
    : "Nombre total de registres: " + obj.length + ".";
}

function exercici02() {
  const resultat = document.getElementById("resultats");
  if (obj.length === 0) {
    resultat.textContent = "Carrega primer el CSV.";
    return;
  }

  const perDia = new Map();
  for (const accident of obj) {
    if (accident.diaSet) {
      perDia.set(accident.diaSet, (perDia.get(accident.diaSet) || 0) + 1);
    }
  }
  if (perDia.size === 0) {
    resultat.textContent = "Els registres no indiquen el dia de la setmana.";
    return;
  }

  const maxim = Math.max(...perDia.values());
  const dies = [];
  for (const [dia, total] of perDia) {
    if (total === maxim) dies.push(dia);
  }
  const unitat = maxim === 1 ? " registre" : " registres";
  resultat.textContent = dies.join(" i ") + ": " + maxim + unitat +
    (dies.length > 1 ? " per dia (empat)." : ".");
}

document.getElementById("exer01").addEventListener("click", exercici01);
document.getElementById("exer02").addEventListener("click", exercici02);

function exercici03() {
  // TODO: Calcula els accidents de cada districte i genera'n una llista HTML.
}

function exercici04() {
  creaFormulari();
  // TODO: Afegeix un eventListener al selector creat per mostrar els accidents del districte triat.
}
