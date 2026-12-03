# Homepage: „Cumpără pe categorii” și „Echipăm companii de top” (schița „Propus”)

Restul homepage-ului (header, căutare, garanții, hero, grila de bocanci, „Echipezi o firmă?”, subsol) rămâne neschimbat.

## Noua ordine pe homepage

```text
Header · Căutare · Garanții
Hero (fotografia cu echipa)
Cumpără pe categorii        <- nou, înlocuiește „Cumpără după domeniu”
  rând de butoane cu contur
Echipăm companii de top     <- mutat aici, grilă 3 × 2
  „și încă 16 companii ›”
  SafetyOne · Portwest Gold Distributor
Bocanci S3 recomandați (neschimbat)
Echipezi o firmă? (neschimbat)
Subsol
```

## 1. Cumpără pe categorii

- Titlu „Cumpără pe categorii”, subtitlu „Cele mai căutate pe telefon”.
- Rând derulabil lateral, cu oprire pe fiecare card; cardul are cam 250 px lățime, iar următorul se vede pe margine, ca indiciu că lista continuă.
- Fiecare card: fotografie mare de produs pe fond deschis, numele categoriei pe o bandă închisă jos, apoi trei miniaturi de produse reale și „›”. Tot cardul este un singur link.
- Cardurile, în ordine:
  1. Încălțăminte de protecție: FW65 mare; FC18, SJ5754, FE04 mici; duce la `#/incaltaminte`.
  2. Medical: halate și costume: SO14 mare; SO13 și încă două produse medicale din `products.json`; duce la setul medical folosit acum.
  3. HoReCa: tunici și șorțuri: C733 mare; S903, C070, 2208 mici; duce la setul HoReCa folosit acum.
  4. Îmbrăcăminte de iarnă: PW369 mare; T400, ES466, S463 mici; duce la pagina reală de pe site.
  5. Mănuși de protecție: A146 mare; A080, GL14 mici; duce la pagina reală de pe site.
- Sub carduri, butoane scurte cu contur (zonă de tap de 44 px): Veste reflectorizante, Protecție personală, Personalizare, Outlet, spre paginile reale de pe safetyone.ro.

## 2. Echipăm companii de top

- Titlu normal de secțiune, cu subtitlul exact de pe prima pagină a site-ului; îl verific pe pagina live. Dacă site-ul nu are subtitlu, secțiunea rămâne doar cu titlul, fără text inventat.
- Grilă 3 × 2 de căsuțe albe cu chenar subțire, cam 64 px înălțime, logo-ul cât mai mare în căsuță: Bureau Veritas, DP World, Lloyd's Register, Pullman, Dallmayr, Teilor Holding.
- Logo-urile sunt copii închise la culoare ale SVG-urilor: `#A6A6A6` devine `#1F2937`, iar chenarul alb (`stroke:#FEFEFE`) dispare. Fac copii pentru toate cele 22 de logo-uri, ca și cele 16 ascunse să se citească.
- „și încă 16 companii ›” deschide pe loc restul logo-urilor în aceeași grilă; după deschidere, butonul devine „Arată mai puțin”.
- Dedesubt, un rând mic: logo-ul SafetyOne și „Portwest Gold Distributor”.

## Verificare

- În browser, la 375 px: ordinea secțiunilor, derularea laterală a cardurilor, linkurile cardurilor și ale butoanelor, deschiderea și închiderea logo-urilor ascunse.
- Căutarea în textul afișat a cuvintelor „DE COMPLETAT”, „reconfirmat”, „Prototip”, „date de test”: zero apariții.
- `npm run build:pages` produce `pages-dist/index.html`, cu `noindex` și cu noile imagini și logo-uri incluse.

## Detalii tehnice

- Imaginile produselor: descarc imaginea principală a fiecărui produs (URL-ul din `products.json`; FW65 folosește `fw65-1.webp`, deja existent) în `public/prototype/cat-products/<cod>.webp` și le referențiez prin `import.meta.env.BASE_URL`, după regula existentă.
- Logo-uri închise: `public/prototype/partners-dark/<nume>.svg`, generate o singură dată din `public/prototype/partners/` prin înlocuirea culorii și scoaterea `stroke`; originalele rămân neatinse.
- Datele cardurilor (titlu, link, cod mare, trei coduri mici) stau într-o listă statică nouă în `src/data/`; „Cumpără după domeniu” iese din `HomeScreen.tsx`.
- Derularea: `overflow-x-auto` cu `snap-x snap-mandatory`, carduri `w-[250px] shrink-0 snap-start`.
- Fără referiri la audit sau la alte magazine în cod sau în comentarii.
