# Etapa 2: Product Discovery & Navigation (prototip UX/UI)

Scopul este să arăt clar cum trebuie să arate și să se comporte descoperirea produselor în magazinul optimizat. Ce construiesc e o simulare convingătoare pe câteva trasee reprezentative, nu un motor de căutare. PDP-ul, coșul, checkout-ul și regulile comerciale din etapa 1 rămân neschimbate. Imaginea atașată e folosită doar pentru structură, în stilul actual: negru, galben, Jost.

## Ce există acum
- **Căutarea:** stă în `SiteHeader.tsx` și găsește doar după cod sau nume. Afișează o listă simplă și nu are pagină de rezultate.
- **Lista de produse:** există una singură, `#/incaltaminte` (33 de bocanci, cu prețuri complete). Filtrele se pierd când ieși din pagină și nu există sortare.
- **Datele:** celelalte produse au doar prețul minim din listă. Nu avem ESD, sezon, material sau stoc.

## Livrabile
1. **Header și meniu:**
   - placeholderul „Caută produs, cod sau clasă de protecție”;
   - meniu pe niveluri (categorie, apoi subcategorii, cu „‹ Înapoi”);
   - telefonul de suport în meniu;
   - Back închide mai întâi meniul, căutarea sau filtrele, fără ca pagina să sară.
2. **Homepage, doar rafinări:**
   - CTA-uri specifice în locul lui „Vezi detalii”;
   - blocul B2B devine „Echipezi o întreagă echipă?”;
   - „Ai vizualizat recent” apare doar dacă ai deschis produse;
   - un rând discret „Ai N produse în coș ›”.
3. **Autocomplete, după referință:**
   - **Câmp gol:** căutările recente (cu „Șterge”), căutările populare și categoriile.
   - **Cu termen**, trei secțiuni:
     - Sugestii, cu partea tastată evidențiată;
     - Categorii;
     - maximum 4 produse cu imagine, nume, cod și preț pe bucată după TVA, plus prețul de la cantitate.
   - Butonul „Vezi toate rezultatele” e galben, fix jos în panou.
   - Produsele fără preț complet afișează „Vezi prețul și disponibilitatea”.
4. **Scenariile demonstrative**, scrise ca o listă clară într-un singur fișier de date:

   | Ce tastezi | Ce arată prototipul |
   |---|---|
   | „bocanci” | bocancii înainte de accesorii |
   | „FW65” | FW65 primul |
   | „ghete” | aceleași rezultate ca „bocanci” |
   | „manusi” | mănușile, fără diacritice |
   | „bocnaci” | „Rezultate pentru «bocanci»” |
   | „S3” | doar clasa S3 exact, fără S3L sau S1P |
   | „retur” / „livrare” | linkuri spre paginile reale |
   | orice altceva | căutare simplă după nume sau cod |
5. **Pagina de rezultate `#/cautare?q=…`:**
   - titlul „Rezultate pentru «…»”, cu numărul de produse;
   - termenul rămâne în câmp;
   - aceleași carduri, filtre și sortare ca în listă.
6. **Pagina fără rezultate:**
   - mesajul cerut și câmpul editabil;
   - reformulări și categorii;
   - consultanța: 0800 800 047 și cererea de ofertă.
7. **Cardurile pentru comparare,** în această ordine:
   1. imagine;
   2. nume;
   3. cod;
   4. clasa și tipul;
   5. prețul pe bucată;
   6. prețul de la cantitate, cu text mic;
   7. disponibilitatea, doar dacă există date; altfel „Vezi disponibilitatea”.

   Nu există buton de coș direct pe card.
8. **Filtrele:**
   - **Filtre rapide:** S3, Mărime, Preț.
   - **Panoul de filtre:**
     - acordeoane, cu numărul de produse la fiecare valoare;
     - etichete pentru filtrele active, fiecare cu „×”;
     - „Șterge toate filtrele”;
     - butonul fix „Vezi X produse”.
   - **Sortarea:** Recomandate și preț crescător/descrescător, după prețul pe bucată.
9. **Fără rezultate după filtrare:** explicația, filtrele active și „Elimină ultimul filtru”, fără resetare automată.
10. **Contextul păstrat:** filtrele, sortarea și poziția de scroll rămân când intri în PDP și te întorci. Termenul rămâne în căutare.

## Ce reutilizez / ce e nou
- **Reutilizez:**
  - `useStore`, pentru TVA, coș și navigare;
  - `cardPrice` din commerce, ca prețurile să rămână identice;
  - `ProductCard`, `Sheet`, filtrele și numărătorile existente;
  - `Footer`, `GuaranteeBar` și `Slider`.
- **Nou:**
  - `SearchPanel`;
  - `ResultsScreen`, cu pagina fără rezultate;
  - `QuickFilters` și `SortSelect`;
  - meniul pe niveluri;
  - un mic hook pentru Back;
  - `RecentlyViewed`;
  - fișierul cu scenariile de căutare.

## Ordinea implementării
1. Fișierul cu scenariile de căutare.
2. Autocomplete-ul.
3. Pagina de rezultate și pagina fără rezultate.
4. Cardurile, filtrele, sortarea și contextul păstrat.
5. Meniul și Back-ul.
6. Rafinările de pe homepage.
7. `DEVELOPER_HANDOFF.md`.
8. Verificarea: cele 22 de scenarii în browser, lățimile 320, 375, 390 și 430 px, capturile și rerularea celor 40 de teste.

## Riscuri de regresie
- **Prețurile:** se citesc doar prin `cardPrice`. Testul de consistență pentru FW65 se extinde la autocomplete și la pagina de rezultate.
- **Ruta nouă `#/cautare`:** trebuie să reziste la refresh și pe GitHub Pages. Verific cu `build:pages`.
- **Back-ul în overlay-uri:** nu trebuie să scoată utilizatorul din prototip. Îl testez pe fiecare ecran.
- **Butonul fix din autocomplete:** nu trebuie acoperit de tastatura mobilă.

## DEVELOPER_HANDOFF.md
Câte o secțiune pentru fiecare funcționalitate:
- problema din audit, descrisă în cuvinte, fără procente și fără date GA4;
- soluția din prototip;
- comportamentul în magazinul real;
- ce e simulat;
- ce are de implementat programatorul (motor de căutare real, sinonime, toleranță la greșeli, stoc, atribute ESD/sezon/material);
- dependențele;
- criteriile de acceptare.

## Limitări
- Doar încălțămintea are prețuri complete.
- ESD, sezon, material și stoc lipsesc din date, deci nu apar ca filtre.
- Căutările populare sunt demonstrative.

## Completări aprobate
1. **Filtre demonstrative în panou:** ESD, Sezon, Material, Brand, Culoare, Disponibilitate, adaptate fiecărei categorii. Arată exact ca filtrele finale, nu dezactivate.
   - Culoarea și mărimea funcționează pe datele reale.
   - Celelalte filtre simulează interacțiunea pentru câteva exemple: valoarea se bifează, apare eticheta activă, iar numărul și lista se actualizează.
   - Nu atribui niciunui produs real certificări sau caracteristici neconfirmate.
   - Datele demonstrative și limitările sunt explicate separat în DEVELOPER_HANDOFF.md.
2. **Două căutări complexe demonstrative,** cu etichete de atribute deasupra rezultatelor (de exemplu „Bocanci · S3 · Mărimea 42”), fiecare cu „×”:
   - „bocanci S3 42”: tip, clasă exactă și mărime;
   - „tunică bucătar albă”: tip, domeniu și culoare.
3. **Calitatea vizuală este prioritară:** ierarhie, spațiere, contrast, proporții de imagine, tipografie unitară și densitate potrivită pe mobil.
4. **Capturi la final:**
   - homepage: primul ecran, categoriile și blocul B2B;
   - autocomplete: fără termen și cu „bocanci”;
   - pagina de rezultate și pagina fără rezultate;
   - PLP: primul ecran, panoul de filtre și lista cu filtre active;
   - meniul cu subcategorii.
