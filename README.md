# Mapa de Seguridad Vial de Barcelona

Projecte final de Programació d’Aplicacions a Internet (MO88878), UAB, curs 2026–2027.

- Shengxuan Ling · NIU 1798439
- Albert Navarro Bujardon · NIU 1796331

**GitHub:** [ShengxuanLing/pai-projecte-final-2026](https://github.com/ShengxuanLing/pai-projecte-final-2026)

**WordPress.com:** [seguretatvialbcn2025.wordpress.com](https://seguretatvialbcn2025.wordpress.com/)

## Com provar el projecte

Descarrega o clona el repositori i obre `lloc-manual/index.html` al navegador. Des del menú pots passar del mapa a les dades o al formulari. També pots obrir directament `index.html` (l’analitzador de classe). Totes dues entrades funcionen en local sense instal·lar res.

## Lliurament 2

| Part | Què funciona | Què queda pendent |
| --- | --- | --- |
| 1. Formulari | A [Avisar de un cruce](lloc-manual/aviso.html) es poden indicar les dues vies i descriure el problema. El formulari valida el nom amb inicial majúscula, la franja d’edat, el codi postal, el correu, la contrasenya, la confirmació i la casella de privacitat. Mostra els errors al costat de cada camp. Es pot netejar tot i veure el resum sense les contrasenyes. | És una pràctica local. No recollim ni enviem avisos reals. |
| 2. Dades | El lector del professor carrega el CSV de 2025. Els enllaços dels exercicis 2.1 i 2.2 mostren el nombre de registres i el dia amb més registres. Si hi ha empat, es mostren tots els dies empatats. | Per al lliurament final falten els exercicis de districtes 2.3 i 2.4 i els estils de la part 2.5. |
| 3. WordPress.com | Lloc públic a [seguretatvialbcn2025.wordpress.com](https://seguretatvialbcn2025.wordpress.com/), amb tema, pàgines inicials (Inicio, Datos de accidentes, Consejos, Contacto), menú i tres entrades. El formulari de Contacto recull avisos de punts perillosos. | Afegir més contingut i Articles a la entrega final. |
| 4. Web manual | Tres pàgines en castellà amb navegació compartida: [mapa](lloc-manual/index.html), [dades](lloc-manual/datos.html) i [avís](lloc-manual/aviso.html). El mapa és una imatge preparada amb les coordenades del CSV i els límits dels deu districtes. | Ampliar la informació per districtes quan estiguin fets els exercicis corresponents. |

## Prova amb les dades de 2025

1. Descarrega el [CSV oficial de causes de conductor de 2025](https://opendata-ajuntament.barcelona.cat/data/dataset/29d1b774-a83e-4c1e-91f7-1b9ad042ea83/resource/796504f6-7602-41a7-82a9-d3bd47e68dee/download/2025_accidents_causa_conductor_gu_bcn.csv) d’Open Data BCN. Es conserva fora del repositori.
2. Obre l’analitzador i carrega’l amb **Selecciona el CSV**. L’indicador ha de mostrar **2025**.
3. **Exercici 01** dona **8.072 registres**. **Exercici 02** dona **dimecres, amb 1.377 registres**. Comptem les files que carrega la plantilla. Un mateix expedient pot constar en més d’una fila.

El lector i la pàgina principal provenen del [repositori de Marc Esteve](https://github.com/MarcEsteve/projecte-final-pai). Les funcions dels exercicis són a [js/estudiants.js](js/estudiants.js). Per al mapa hem utilitzat les [dades d’accidents](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/accidents_causa_conductor_gu_bcn) i les [divisions administratives](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/20170706-districtes-barris) de l’Ajuntament de Barcelona.
