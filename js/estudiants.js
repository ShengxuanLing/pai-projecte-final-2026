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

// Agrupa pel codi de districte, inclòs el -1 dels registres no identificats.
function exercici03() {
  const resultats = document.getElementById("resultats");
  if (obj.length === 0) {
    resultats.textContent = "Carrega primer el CSV.";
    return;
  }

  const totals = new Map();
  obj.forEach((accident) => {
    const codi = accident.nDist;
    if (!Number.isInteger(codi)) {
      return;
    }

    const nom = String(accident.districte ?? "").trim();
    if (!totals.has(codi)) {
      totals.set(codi, { nom, total: 0 });
    }

    const districte = totals.get(codi);
    if (!districte.nom && nom) {
      districte.nom = nom;
    }
    districte.total += 1;
  });

  if (totals.size === 0) {
    resultats.textContent = "No s'han trobat codis de districte als registres carregats.";
    return;
  }

  const introduccio = document.createElement("p");
  introduccio.className = "resum-resultat";
  introduccio.textContent =
    "Registres d'accident per districte, calculats a partir del CSV carregat:";

  const llista = document.createElement("ul");
  llista.className = "llista-districtes";

  [...totals.entries()]
    .sort(([primer], [segon]) => primer - segon)
    .forEach(([codi, districte]) => {
      const element = document.createElement("li");
      const etiqueta = document.createElement("span");
      const total = document.createElement("span");
      const nom = codi === -1
        ? "Districte desconegut"
        : districte.nom || "Districte " + codi;

      etiqueta.className = "nom-districte";
      etiqueta.textContent = nom + " (" + codi + ")";
      total.className = "total-districte";
      total.textContent = districte.total +
        (districte.total === 1 ? " registre" : " registres");

      element.append(etiqueta, total);
      llista.appendChild(element);
    });

  resultats.replaceChildren(introduccio, llista);
}

function exercici04() {
  creaFormulari();
  const resultats = document.getElementById("resultats");
  const selector = document.getElementById("districtes");
  if (!selector) {
    return;
  }
  // El selector del professorat ordena els codis, però posa el nom com a valor.
  const codis = [...new Set(obj.map((accident) => accident.nDist))]
    .sort((primer, segon) => primer - segon);

  const resposta = document.createElement("p");
  resposta.className = "resultat-seleccio";
  resposta.setAttribute("role", "status");
  resposta.setAttribute("aria-live", "polite");

  function mostraTotal() {
    const opcio = selector.options[selector.selectedIndex];
    const codi = codis[selector.selectedIndex];
    const total = obj.filter((accident) => accident.nDist === codi).length;
    const nom = codi === -1
      ? "Districte desconegut (-1)"
      : opcio.textContent;

    resposta.textContent = nom + ": " + total +
      (total === 1 ? " registre." : " registres.");
  }

  selector.addEventListener("change", mostraTotal);
  mostraTotal();
  resultats.appendChild(resposta);
}

document.getElementById("exer03").addEventListener("click", exercici03);
document.getElementById("exer04").addEventListener("click", exercici04);
