# Etapa 2: Product Discovery & Navigation

Scopul este ca produsele să fie mai ușor de găsit, filtrat și comparat, fără să atingem PDP-ul, coșul, checkout-ul sau regulile comerciale din etapa 1. Imaginea atașată e folosită doar pentru structură: trei secțiuni în autocomplete (Sugestii de căutare, Categorii, Produse relevante) și butonul „Vezi toate rezultatele”. Stilul rămâne cel actual: negru, galben, Jost.

## Ce am găsit în arhitectura actuală

- **Căutarea** este scrisă direct în `SiteHeader.tsx` (`SearchBox`), peste `searchItems` din `src/lib/catalog.ts`. Caută doar după cod și nume, fără sinonime și fără greșeli de tastare, și afișează un singur tip de rezultat. Nu există o pagină de rezultate.
- **Lista de produse (PLP)** este una singură, `#/incaltaminte`, în `CategoryScreen.tsx`. Filtrele se țin în memorie, așa că se pierd la ieșirea din pagină. Nu există sortare, iar poziția de scroll nu se păstrează la întoarcere.
- **Datele:**
  - Încălțămintea are prețuri complete, cu și fără TVA, cu prag, mărimi, tip și clasă (`src/data/catalog.ts`, 33 de produse).
  - Celelalte 55 de produse din `products.json` au doar prețul minim din listă, fără precizarea TVA, plus culori și categorie.
  - Nu avem date despre ESD, sezon, material, brand per produs sau stoc pentru produsele care nu sunt FW65.
- **Navigarea** se face prin hash (`#/...`), cu tranziție doar între ecrane. Overlay-urile (meniul, foaia TVA, filtrele) nu răspund la butonul Back.

## Ce construiesc

### 1. Motorul de căutare demonstrativ (logică separată de interfață)

Fișier nou: `src/lib/search/`.

- **`normalize`:** litere mici, fără diacritice și o reducere simplă la singular/plural (bocanc/bocanci, manusa/manusi, alba/alb).
- **`synonyms`:** ghete ↔ bocanci, tunica ↔ tunică bucătar, halat. Lista e mică, documentată și ușor de extins.
- **`typos`:** distanța de editare 1 pentru termeni de cel puțin 5 litere. Dacă potrivirea e unică, se aplică direct („Rezultate pentru «bocanci»”, cu „ai căutat «bocnaci»”). Dacă sunt mai multe potriviri, se afișează „Ai vrut să cauți…?”.
- **Intenții, în ordinea priorității:**
  1. Cod exact: FW65 apare primul.
  2. Informațional: retur, livrare, factură, personalizare duc la linkuri spre paginile reale.
  3. Clasă sau standard: S1, S1P, S3, S3L, S5, O2, OB, SB, citite din clasa din catalog. Se potrivesc exact, fără echivalențe: S3 nu înseamnă și S3L sau S1P.
  4. Tip de produs: produsele principale apar înaintea accesoriilor. La „bocanci” nu apar șireturi sau acoperitori deasupra bocancilor.
  5. Atribute: culoare, din datele existente; mărime, la încălțăminte.
- **Rezultatul** are forma `{ suggestions, categories, products, info, correction }`. Prețul nu se calculează aici: interfața îl ia prin `cardPrice` din `commerce`.
- **Limitări documentate, nu ascunse:** ESD, sezon, material și brand nu sunt în date. Sugestia „Bocanci ESD” apare doar dacă există produse care o susțin, iar acum nu există, deci nu apare. „Bocanci de iarnă” apare doar pe baza numelor care conțin „iarna”/„extreme”.

### 2. Autocomplete (componentă nouă `SearchPanel`)

- **Câmp gol:** căutări recente salvate în browser, cu „Șterge istoricul”, apar doar dacă există. Apoi căutările populare, care sunt termenii din catalog, documentați ca demonstrativi, nu ca date reale de trafic. Apoi categoriile reale.
- **Cu termen introdus**, trei secțiuni:
  - Sugestii, cu partea tastată evidențiată.
  - Categorii, care duc direct la categorie.
  - Produse, maximum 4, cu imagine, nume, cod și preț pe bucată după TVA, plus „de la N buc.: …” ca informație secundară.
  - Produsele fără preț complet afișează „Vezi prețul și disponibilitatea”, fără preț inventat.
- Butonul „Vezi toate rezultatele” rămâne fix jos în panou.
- **Comportament:**
  - un buton × care golește câmpul;
  - Escape sau Back închid panoul;
  - navigare cu săgețile și Enter (rol listbox/option);
  - fără buton de închidere dublat;
  - starea de încărcare, simulată scurt, cu debounce;
  - starea „fără rezultate” direct în panou.
- **Placeholder:** „Caută produs, cod sau clasă de protecție”.

### 3. Pagina de rezultate `#/cautare?q=…` și pagina „fără rezultate”

Reutilizează grila, cardurile și filtrele din PLP.

- Titlul este „Rezultate pentru «…»”, cu numărul de produse, iar termenul rămâne în câmp.
- **Fără rezultate:**
  - mesajul cerut;
  - câmpul editabil;
  - reformulări;
  - categoriile;
  - consultanță: telefonul 0800 800 047 și linkul spre cererea de ofertă.
- Alternativele apar într-o secțiune separată, „Produse apropiate (nu corespund exact căutării)”. La clase și standarde nu se oferă alternative.

### 4. PLP și cardurile

- **Ordinea pe card:**
  1. imagine;
  2. nume;
  3. cod;
  4. 1–2 atribute din date: clasa și tipul;
  5. prețul pe bucată;
  6. prețul de la cantitate, cu text mic;
  7. disponibilitatea, doar dacă există date. Altfel apare „Vezi disponibilitatea”.
- Fără coș direct din listă, fiindcă produsele cer alegerea mărimii.
- **Filtre rapide** deasupra grilei: Clasă S3, Mărime, Preț. Sezon și ESD nu apar, fiindcă nu avem date.
- **Panoul de filtre:**
  - grupurile sunt acordeoane;
  - fiecare valoare arată numărul de produse;
  - etichete pentru filtrele active, fiecare cu „×”;
  - butonul „Șterge toate filtrele”;
  - butonul fix „Vezi X produse”, cu spațiu sub ultima opțiune, ca să nu o acopere.
- **Sortarea:** Recomandate (ordinea actuală), Preț crescător, Preț descrescător, după prețul pe bucată prin `cardPrice`. Fără „Cele mai vândute”, fiindcă nu avem date.
- **Combinație de filtre fără rezultate:** apare un mesaj, rămân filtrele active și apare „Elimină ultimul filtru”. Filtrele nu se resetează automat.
- **Starea filtrelor, a sortării și a scroll-ului** se păstrează la intrarea în PDP și la întoarcere, în hash și în memoria sesiunii.

### 5. Header și navigație

- **Meniul pe niveluri:** categorie → subcategorii (încălțămintea are tipurile reale din catalog), cu „‹ Înapoi” la nivelul anterior.
- **Overlay-urile** (meniu, căutare, filtre, TVA) răspund la Back: închid overlay-ul înainte să se părăsească pagina. Blochează scroll-ul paginii fără să o mute și mută focusul în overlay, apoi îl întorc la buton.
- **Suport:** telefonul ajunge în meniu, nu în header, ca să nu-l aglomereze. Headerul păstrează doar meniul, logo-ul, TVA, contul și coșul.

### 6. Homepage (rafinări, fără redesign)

- **CTA-uri specifice:**
  - „Vezi încălțămintea de protecție”;
  - „Descoperă echipamentele pentru firme”;
  - „Solicită ofertă”;
  - „Personalizează cu logo”, în locul lui „Vezi detalii”.
- **Blocul B2B:** devine „Echipezi o întreagă echipă?”, cu prețuri pe cantitate, factură pe firmă, personalizare cu logo și ofertă. Comanda pe mai multe mărimi nu apare.
- **„Ai vizualizat recent”:** apare doar dacă există istoric de produse văzute. Dacă e ceva în coș, apare un rând discret „Ai N produse în coș ›”, fără pop-up.
- **Verificări:**
  - hero-ul compact, fără autoplay;
  - banda de garanții nu se repetă cu blocul B2B.

## Ce reutilizez și ce e nou

- **Reutilizez:**
  - `useStore` (TVA, coș, navigare);
  - `cardPrice` și `savingPercent` din `commerce`;
  - `ProductCard`, `Sheet`, `facetCounts`, `matches`, `PRICE_BANDS`;
  - `GuaranteeBar`, `Footer`, `Slider` de pe homepage;
  - datele din `catalog.ts`, `products.json` și `fw65.ts`.
- **Nou:**
  - `src/lib/search/` (engine, normalize, synonyms, intents);
  - `SearchPanel`;
  - `ResultsScreen`;
  - `NoResults`;
  - `QuickFilters`;
  - `SortSelect`;
  - `MenuSheet` pe niveluri;
  - hook-ul `useOverlayBack`;
  - `RecentlyViewed`;
  - `src/lib/history.ts` (căutări recente și produse văzute, în localStorage).

## Ordinea implementării

1. Motorul de căutare și testele lui, fără interfață.
2. Hook-ul pentru Back în overlay-uri și meniul pe niveluri.
3. `SearchPanel`, care înlocuiește `SearchBox` din header.
4. Pagina de rezultate și pagina „fără rezultate”, cu ruta nouă `#/cautare`.
5. PLP: cardul, filtrele rapide, sortarea, persistența filtrelor și a scroll-ului.
6. Homepage: CTA-urile, blocul B2B, „Ai vizualizat recent” și accesul la coș.
7. Teste automate, cele 22 de scenarii în browser, verificarea la 320, 375, 390 și 430 px, plus capturile.
8. Raportul.

## Riscuri de regresie și cum le acopăr

- **Calculele comerciale:** căutarea și cardurile citesc doar `cardPrice`. Testul de consistență a prețului FW65 se extinde la autocomplete și la pagina de rezultate.
- **Rutarea pe hash:** ruta nouă `#/cautare?q=` trebuie să meargă și la refresh, și pe GitHub Pages. Testez parsarea și rulez `build:pages`.
- **Back-ul în overlay-uri** poate interfera cu navigarea prin hash, de exemplu un dublu Back care iese din aplicație. Îl testez separat pe fiecare ecran.
- **Butonul fix „Vezi toate rezultatele”** poate fi acoperit de tastatura de pe mobil. Îl verific cu viewport redus.
- **Filtrele și testele existente:** filtrele sunt păstrate, iar cele 40 de teste se rulează după fiecare pas.

## Limitări care rămân și apar în raport

- Prețurile cu și fără TVA există doar pentru încălțăminte. Celelalte produse apar fără preț în autocomplete și în rezultate.
- ESD, sezon, material, brand și stoc nu există în date, deci nu apar ca filtre și nu se caută.
- Căutările populare sunt demonstrative, fără date reale de trafic.
- Cifrele din audit nu ajung în repo și nici în pagină.

## Detalii tehnice

- `Screen` primește „cautare”. Hash-ul primește parametri: `#/cautare?q=…` și `#/incaltaminte?cls=S3&size=42&sort=price_asc`. Ambele se parsează în `src/lib/catalog.ts`.
- Scroll-ul se salvează per hash în `sessionStorage`.
- `useOverlayBack(open, close)` face `history.pushState` la deschidere și ascultă `popstate`.
- Testele noi din `src/test/search.test.ts` acoperă:
  - codul exact;
  - accesoriile clasate după bocanci;
  - sinonimul ghete;
  - căutarea fără diacritice;
  - greșeala de tastare;
  - potrivirea exactă a clasei S3 (nu întoarce S3L);
  - intenția informațională;
  - zero rezultate;
  - sortarea după prețul pe bucată;
  - păstrarea filtrelor din hash.
