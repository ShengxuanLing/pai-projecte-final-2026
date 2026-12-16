# Mapa de seguretat viària de Barcelona

Projecte final de Programació d’Aplicacions a Internet (MO88878), Grau en Gestió de Ciutats Intel·ligents i Sostenibles, UAB · curs 2026–2027.

## Integrants

- Shengxuan Ling · NIU 1798439
- Albert Navarro Bujardon · NIU 1796331

## Enllaços

- **Repositori:** [ShengxuanLing/pai-projecte-final-2026](https://github.com/ShengxuanLing/pai-projecte-final-2026)
- **Web WordPress.com:** [seguretatvialbcn2025.wordpress.com](https://seguretatvialbcn2025.wordpress.com/)
- **Memòria final:** [documents/Memoria_Final_PAI_2026.pdf](documents/Memoria_Final_PAI_2026.pdf)

## Què inclou el projecte

| Part | Implementació |
| --- | --- |
| 1. Formulari | Formulari de pràctica amb validació progressiva i en enviar, noms i cognoms, sis franges d’edat, codi postal, correu, contrasenya i confirmació amb controls per mostrar o ocultar, consentiment, restabliment i resum sense contrasenyes. Les dades no s’envien a cap servidor. |
| 2. Anàlisi de dades | Exercicis 2.1–2.4 calculats a partir del CSV seleccionat: total de files, dia amb més registres, llista dinàmica per districte amb el codi −1 i recompte del districte triat. Els resultats tenen estils propis. |
| 3. WordPress.com | Lloc públic amb quatre pàgines, navegació, dues categories i tres entrades amb text i imatges. |
| 4. Web manual | Tres pàgines locals de mapa, dades i formulari; navegació compartida, maquetació responsive, mapa amb text alternatiu i validació interactiva del formulari. |

## Fitxers de cada part

| Part | Fitxers principals |
| --- | --- |
| 1. Formulari | `lloc-manual/html/aviso.html`, `lloc-manual/js/aviso.js` i `lloc-manual/css/estilo.css`. El formulari de pràctica es reutilitza a la web manual. |
| 2. Anàlisi de dades | `index.html`, `js/script.js`, `css/style.css`, `js/estudiants.js` i `css/estudiants.css`. Els tres primers són els fitxers base de l'exercici. |
| 3. WordPress.com | [seguretatvialbcn2025.wordpress.com](https://seguretatvialbcn2025.wordpress.com/). |
| 4. Web manual | `lloc-manual/html/`, `lloc-manual/css/`, `lloc-manual/js/` i `lloc-manual/img/`. |

## Com provar-lo

No cal instal·lar paquets ni compilar el projecte.

1. Obre **lloc-manual/html/index.html** per veure el mapa. El menú permet anar a les dades i al formulari. Els fitxers HTML, CSS, JavaScript i les imatges són a les carpetes **html/**, **css/**, **js/** i **img/** dins de **lloc-manual/**.
2. Descarrega el [CSV oficial de causes de conductor de 2025](https://opendata-ajuntament.barcelona.cat/data/dataset/29d1b774-a83e-4c1e-91f7-1b9ad042ea83/resource/796504f6-7602-41a7-82a9-d3bd47e68dee/download/2025_accidents_causa_conductor_gu_bcn.csv). No s’inclou al repositori.
3. Obre el **index.html** de l’arrel, prem **Selecciona el CSV** i tria el fitxer. Després activa els exercicis 01–04. El CSV es processa al navegador.

## Resultats de referència del CSV 2025

El fitxer té **8.072 files** i **7.741 números d’expedient diferents**. Un mateix expedient pot aparèixer en més d’una fila, per això els exercicis compten registres del fitxer i no accidents únics. El dimecres és el dia amb més files (**1.377**). El resum de WordPress compta expedients únics: per això hi apareixen **1.319** expedients del dimecres, en lloc de 1.377 files. La comparació de risc entre dies o districtes requeriria també dades d’exposició, com ara els volums de desplaçaments.

## Fonts i atribucions

- La interfície i el lector CSV de la part 2 parteixen del repositori de pràctiques del professorat: [MarcEsteve/projecte-final-pai](https://github.com/MarcEsteve/projecte-final-pai), especialment **part2/index.html**, **part2/js/script.js** i els fitxers d’estil. Aquests fitxers base es conserven; les respostes de l’equip són a **js/estudiants.js** i **css/estudiants.css**. El repositori públic actual del professorat descriu una carpeta **solucio-professorat/** al README, però aquesta ruta retorna 404; per això no s’hi atribueix ni se n’ha copiat cap solució.
- Les dades dels accidents provenen d’[Open Data BCN — Accidents segons causa conductor](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/accidents_causa_conductor_gu_bcn). Els límits administratius del mapa provenen de [Districtes i barris](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/20170706-districtes-barris).
- S’ha utilitzat Cindy amb Codex com a suport d’IA per revisar els requisits, implementar i comprovar parts del JavaScript i preparar la documentació. L’equip ha de revisar i poder explicar el codi lliurat.
- Algunes imatges editorials publicades a WordPress indiquen «Made with Google AI» a les metadades; les dades i el mapa d’aquest repositori provenen de les fonts obertes citades.

## Lliurament i defensa

La memòria final en PDF, el repositori i l’URL de WordPress són els materials indicats a l’enunciat. La secció de lliurament final de la pàgina 5 fixa el termini administratiu en **18 de desembre de 2026 a les 23.59 h**; la mateixa pàgina recomana tenir preparada abans, el 16 de desembre a les 23.59 h, la versió que es defensarà. Tots dos integrants han d’assistir a la defensa presencial.
