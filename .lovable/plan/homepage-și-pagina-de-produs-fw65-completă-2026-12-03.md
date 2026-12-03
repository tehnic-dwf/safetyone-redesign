# Homepage și pagina de produs FW65 completă

Tot ce merge acum rămâne (praguri, mărimi, bara fixă, garanții sub buton, TVA, panou, coș, checkout). Se adaugă cele nouă blocuri, în ordinea de mai jos pe pagină. Checkout-ul își păstrează headerul simplu.

## Ce am verificat pe pagina live (03.12)

- Calea de navigare de pe site este „Incaltaminte › Incaltaminte Safety › Bocanci protectie”, nu „… › Bocanci”. Folosesc textul de pe site, cu diacritice: „Încălțăminte › Încălțăminte Safety › Bocanci protecție”, cu linkuri spre paginile reale.
- Recenzii: 1 recenzie, nota 5 din 5. Recenzia e din 15.08.2024, marcată „Achizitie verificata”, cu textul „Sunt exact ca în poze”.
- Detaliile produsului: brand Portwest; standard EN ISO 20345:2022 +A1:2024 S3 (SR HRO); material caramb: piele spaltuita/1200D Oxford; material talpă: EVA/Cauciuc. Caracteristici: bombeu din oțel, talpă intermediară din oțel, antistatic, zonă de sprijin cu absorbție de energie, SRC, talpă exterioară rezistentă la căldură 300°C, rezistentă la combustibil și ulei, densitate dublă. Fișa tehnică e un PDF Portwest, cu link pe pagină.
- În subsol am găsit: Safety One Pro, Portwest Gold Distributor, Reg. Com. J2012002075137, CUI 30701214, adresa „Incinta CERES, Str. Drum Incinta Lot 33 (C36), Com. Mihail Kogălniceanu 907195, Constanța”, 0800 800 047 („Linie Telefonica Gratuita”), vanzari@safetyone.ro, Facebook, Instagram. Am găsit și linkurile spre Livrare, Retur, Termeni, Confidențialitate, ANPC, ANPC SAL și Blog. **Programul nu apare.**

## Blocurile

1. **Header complet.** În header: logo, hamburger, cont, coș cu numărul de produse și comutatorul TVA de 44 px. Hamburgerul deschide un panou cu categoriile Îmbrăcăminte, Încălțăminte, Protecție personală, Tehnice, Producție proprie, Personalizări, Outlet și Blog. Fiecare duce la pagina reală de pe safetyone.ro, iar panoul are eticheta „Prototip”. Contul nu face nimic și arată „Prototip”. Sub header stă permanent un câmp de căutare: „Caută după produs, cod sau clasă (ex. S3, FW65)”. Căutarea filtrează `products.json` după cod sau nume și arată maximum 5 rezultate, cu link spre pagina reală și eticheta „Prototip”.
2. **Calea de navigare**, deasupra titlului: „Acasă” (spre homepage-ul prototipului) › Încălțăminte › Încălțăminte Safety › Bocanci protecție.
3. **Patru beneficii sub titlu**, din pagina live: „Clasa S3 SR HRO”, „Bombeu și lamelă din oțel”, „Talpă rezistentă la căldură 300°C”, „Talpă rezistentă la combustibil și ulei”.
4. **Galerie.** Cele 2 fotografii reale, cu glisare, contor „1/5” și buline. După ele vin trei cadre marcate „[DE COMPLETAT DE CLIENT: fotografie bombeu]”, „… etichetă” și „… interior”. Contorul numără și aceste cadre, ca să se vadă că lipsesc.
5. **Tabel de specificații**, deschis. Rânduri cu valori de pe site: brand, standard, clasă (S3 SR HRO), bombeu (oțel), lamelă (oțel), material caramb, talpă, culoare și mărimile 37–48. Greutatea și înălțimea carambului rămân „[DE COMPLETAT DE CLIENT]”. Rămâne linkul „Deschide fișa tehnică (PDF)”. Lista completă de caracteristici apare sub tabel, ca listă.
6. **Recenzii**: nota 5/5 și „1 recenzie”. Recenzia apare cu numele scurtat „Sorin U.”, nu cu numele complet, apoi data 15.08.2024, „Achiziție verificată”, nota și textul „Sunt exact ca în poze”, exact ca pe site. Lângă titlu, un link „1 recenzie” duce la acest bloc. Nu inventez alte recenzii.
7. **„Accesorii potrivite” și „Produse similare”**, deschise.
   - Accesoriile sunt SK18, FC81, FC86, BL120, cu „+ Adaugă”. Folosesc același rând ca în panou și păstrez nota „preț din 03.12, de reconfirmat”.
   - Produsele similare sunt patru bocanci S3 din `products.json`: FC18, SJ5754, SJ5746 și FE04. Fiecare are imagine, cod, nume, link spre pagina reală și preț pe bucată după comutatorul TVA (vezi Prețuri mai jos).
8. **Plata în rate**, sub preț, doar când TVA e pe „cu TVA”, adică pe vizualizarea pentru persoane fizice: „sau în rate fără dobândă cu cardurile partenere · Vezi cum”. „Vezi cum” deschide un mic panou cu „[DE COMPLETAT DE CLIENT: băncile partenere și numărul de rate]”.
9. **Subsol.** Datele firmei și contactul de mai sus, plus „Program: [DE COMPLETAT DE CLIENT: programul de lucru]”. Linkuri reale spre Livrare, Retur, Termeni și condiții, Confidențialitate, ANPC, ANPC SAL și Blog. Pe pagina de produs, subsolul stă deasupra spațiului ocupat de bara fixă.


## Homepage (prima pagină a prototipului)

Pe homepage am verificat (03.12):
- „Echipăm companii de top” este pe site titlul blocului cu logo-urile clienților, cu subtitlul „Parteneri care au ales SafetyOne pentru performanța zilnică a echipelor lor”.
- Pe site, partea de sus e un carusel de bannere-imagine, fără text în HTML.
- Blocurile „Ofertă personalizată” și „Servicii de personalizare” au textul „Expertul tău nr. 1 în tehnici de personalizare realizate în atelierul propriu!”.

Homepage-ul are același header, aceeași căutare și același subsol ca pagina de produs. Pe mobil, la 375 px, blocurile sunt, de sus în jos:

1. **Rândul cu motivele de a cumpăra**, fix sub header, static, cu derulare orizontală dacă nu încape:
   - „Prețuri pe cantitate” (pragurile de pe paginile de produs).
   - „Livrare din stoc în 1–2 zile lucrătoare”.
   - „Personalizare în atelierul propriu”.
   - „Factură pe firmă”, dacă îl găsesc formulat pe site; altfel „[DE COMPLETAT DE CLIENT: factură pe firmă]”.
2. **Hero static**, fără rotire automată. Fundalul e un banner real de pe site. Titlul „Echipăm companii de top” și butonul „Vezi categoriile” (duce la blocul 4) sunt în HTML. Blocul clienților păstrează subtitlul de pe site, ca titlul să nu se repete.
3. **Bara de garanții**: e cea comună de sub header (vezi „Garanțiile pe toate paginile”), deci nu se repetă aici.
4. **Categoriile ca plăci cu imagine**, în aceeași ordine ca în meniu (Îmbrăcăminte, Încălțăminte, Protecție personală, Tehnice, Producție proprie, Personalizări, Outlet). Imaginile sunt produse reale din fiecare categorie, din `products.json`. Unde nu există o imagine potrivită, placa e marcată „[DE COMPLETAT DE CLIENT: imagine categorie]”. „Încălțăminte” duce la o listă scurtă cu bocanci în prototip, `#/incaltaminte`. Celelalte duc la paginile reale de pe site.
5. **Carusel „Bocanci S3 recomandați”** cu „Vezi toate” (duce la `#/incaltaminte`). Pornește doar când glisezi; nu se rotește singur. Ordinea e FW65, apoi FC18, SJ5754, SJ5746, FE04.
   - Pe fiecare card, prețul mare e prețul pe bucată, după comutatorul TVA. Dedesubt, mic: „de la 20 buc.: …” la FW65 (din prețurile din 18.11) sau pragul de pe site la celelalte.
   - Prețurile au aceeași sursă ca la „Produse similare”, cu marcajul „de reconfirmat”.
   - Cardul FW65 duce la `#/produs/fw65`; celelalte duc la paginile reale.
6. **„Cumperi pentru firmă?”**:
   - Prețuri fără TVA: comutatorul trece pe „fără TVA”.
   - Reduceri de la 5 bucăți (pragurile 5–19 și 20+).
   - Factură cu CUI și „Preia date ANAF” în checkout.
   - Linkuri reale: „Ofertă personalizată” (oferta-personalizata.html) și „Achiziții publice SICAP”.
7. **Logo-urile clienților**: cele 22 deja strânse, sub titlul de pe site, „Parteneri care au ales SafetyOne pentru performanța zilnică a echipelor lor”.

Lista `#/incaltaminte` cuprinde FW65 și produsele din categoria încălțăminte din `products.json`, cu filtrele descrise mai jos.

## Rutare

- `#/` este homepage-ul.
- `#/produs/fw65` este pagina de produs și se poate deschide direct sau după refresh.
- `#/incaltaminte` este lista de bocanci.
- `#/cos`, `#/checkout` și `#/confirmare` rămân.
- Logo-ul și „Înapoi la magazin” de pe confirmare duc la `#/`.
- Linkurile vechi spre produs, din coșul gol și din „Continuă cumpărăturile”, duc la `#/produs/fw65`.


## Căutarea (header, pe toate paginile)

- Termenul căutat rămâne în câmp după căutare.
- Un cod exact duce direct la produs, fără să conteze literele mari sau mici. FW65 duce la `#/produs/fw65`, iar celelalte coduri din `products.json` duc la pagina lor reală de pe site.
- Căutarea fără rezultate păstrează termenul în câmp și arată:
  - „Nu am găsit „…””;
  - sugestiile „bocanci S3”, „Încălțăminte” și celelalte categorii din meniu;
  - „Sună gratuit: 0800 800 047”, ca link de apel.
- Rezultatele vin din `products.json` și sunt marcate „Prototip”.

## Garanțiile pe toate paginile

Bara de garanții (retur în 30 de zile, plata la livrare, transport gratuit peste 2.000 lei + TVA, 0800 800 047 apel gratuit) stă sub header și căutare pe homepage, pe listă, pe pagina de produs și în coș. Pe homepage nu se mai repetă ca bloc separat. În checkout rămâne headerul simplu, fără bară. Cele trei rânduri de sub butonul de coș rămân.

## Pagina de produs: completări

- Plăcile de prag arată și economia în procent: „5–19 buc. · −5%” și „20+ buc. · −10%”. Procentul e calculat în cod din prețurile afișate, rotunjit la procent întreg: 283,32 față de 298,24 dă −5%, 268,41 față de 298,24 dă −10%, iar cu TVA iese la fel. Un test verifică cele două valori.
- Termenul scurt de livrare stă lângă preț de la început: „În stoc: livrare în 1–2 zile lucrătoare”. După alegerea mărimii, rândul de lângă preț și cel de sub selector arată termenul acelei mărimi, același în coș și în checkout.

## Prima vizită

- La prima vizită în sesiune apare o alegere simplă: „Cumperi pentru firmă sau pentru tine?”, cu butoanele „Pentru firmă” și „Pentru mine”. Apare peste homepage și, la intrarea directă, peste pagina de produs. Se poate închide; dacă e închisă, rămâne „fără TVA”, ca acum.
- „Pentru firmă” pune prețurile fără TVA și ascunde rândul de rate.
- „Pentru mine” pune prețurile cu TVA și arată rândul de rate.
- Alegerea se ține minte în sesiune și se poate schimba oricând din comutatorul TVA. Rândul de rate urmează comutatorul.

## Lista `#/incaltaminte`

- Categoria stă în calea de navigare: „Acasă › Încălțăminte”, ca titlu, nu ca filtru.
- Butonul „Filtre (n)” deschide un panou. Primele grupuri sunt deschise. Grupurile sunt Clasă, Mărime, Tip și Preț, cu nota „Ordinea finală: [DE COMPLETAT DE CLIENT: ordinea întrebărilor pe care le pune consultantul]”.
- De unde vin valorile filtrelor:
  - **Clasă:** din numele produsului de pe site (S1, S1P, S3, S3S, S3L…).
  - **Tip:** din primul cuvânt al numelui (Bocanci, Ghete, Pantofi, Sandale, Cizme).
  - **Mărime:** din paginile live ale produselor din listă, citite la implementare. Un produs la care nu pot citi mărimile nu intră în numărătoarea mărimilor și are nota „[DE COMPLETAT DE CLIENT: mărimi]”.
  - **Preț:** intervale pe bucată, fără TVA: 0–150, 151–300 și peste 300 lei, ca bife, nu slider.
- Lângă fiecare valoare apare un număr, calculat din produsele din listă și actualizat în funcție de celelalte filtre active.
- Lista se actualizează la fiecare bifă. Filtrele active apar ca etichete deasupra listei, fiecare cu „×”, plus „Șterge toate”.
- Pe card, prețul mare e prețul pe bucată, după comutatorul TVA. Dedesubt, mic, apare prețul de la cantitate, ca pe homepage.
- Pentru produsele din `products.json`, intervalul de preț folosește prețul pe bucată fără TVA citit la implementare (vezi Prețuri). La un produs fără acest preț, intervalul se calculează din prețul din listă, marcat „de reconfirmat”.
- Filtrele active nu intră în link; rămân în pagină cât timp ești pe listă.

## Prețuri pentru produsele similare

`products.json` are doar prețul minim din listă, fără TVA, de la 20–30 buc., nu prețul pe bucată. La implementare citesc de pe pagina live a fiecăruia prețul cu TVA la 1 buc. Prețul fără TVA îl calculez o singură dată cu 21% și îl scriu în fișierul de date, ca la accesorii. Toate apar marcate „preț din 03.12, de reconfirmat”. Dacă pentru un produs nu pot citi prețul live, afișez exact ce scrie în listă, „de la X lei fără TVA, de la N buc.”, marcat la fel. În modul „cu TVA” afișez atunci „[DE COMPLETAT DE CLIENT: preț cu TVA]”.

## Reguli păstrate

- Nimic inventat; ce lipsește apare ca „[DE COMPLETAT DE CLIENT: …]”.
- Nu pun cifre GA4 și nu fac referiri la audit.
- `noindex` rămâne.
- Build-ul `pages-dist` rămâne neschimbat.

## Verificare la final

- Drumul la 375 px, în browser: homepage → cardul FW65 → pagina de produs → coș → checkout, plus deschiderea directă și refresh-ul pe `#/produs/fw65`.
- Căutarea: „FW65” deschide produsul, „S3” arată rezultate, iar „xyz” arată sugestiile și telefonul, cu termenul păstrat în câmp.
- Alegerea de la prima vizită, pe ambele variante.
- Filtrele pe listă: numărătorile, etichetele cu „×” și actualizarea listei.
- Pagina de produs la 375 px: headerul, meniul deschis, căutarea cu rezultatul „S3”, galeria cu glisare și contor, tabelul, recenziile, accesoriile, cu „+ Adaugă” care deschide panoul, produsele similare cu comutatorul TVA, rândul de rate doar pe „cu TVA” și subsolul.
- Verific și că bara fixă, pragurile și drumul coș → checkout merg ca înainte.
- `npm run build:pages` produce `pages-dist/index.html`, plus `404.html` și `.nojekyll`. Testele existente trebuie să treacă.

## Detalii tehnice

- `HomeScreen.tsx` și `CategoryScreen.tsx` sunt noi. `store.tsx` primește ecranele `acasa`, `produs` și `incaltaminte`, iar ecranul implicit devine `acasa`. Un test de rutare verifică `#/`, `#/produs/fw65` și refresh-ul.
- Logo-urile clienților, bannerul hero și imaginile categoriilor se copiază în `public/prototype/`, ca pe GitHub Pages să nu depindă de Lovable.
- Fișiere noi în `src/components/proto/`: `SiteHeader.tsx` (meniu și căutare), `Gallery.tsx`, `ProductDetails.tsx` (beneficii, tabel, recenzii), `Similar.tsx`, `Footer.tsx`. Headerul actual din `ui.tsx` se extinde, iar `CheckoutHeader` rămâne.
- Date noi în `src/data/fw65.ts`: `BREADCRUMB`, `BENEFITS`, `SPECS`, `REVIEWS`, `SIMILAR` (cu prețuri cu și fără TVA), `MENU`, `FOOTER`. Toate au comentarii exacte despre sursă.
- `src/lib/catalog.ts` are funcțiile pentru căutare (cod exact, potrivire după text, fără rezultate), pentru filtre (clasă și tip din nume, intervale de preț, numărători) și pentru procentul de economie. Fiecare regulă are un test în `src/test/`.
- Alegerea de la prima vizită și comutatorul TVA folosesc aceeași valoare din sesiune (`so-proto`), plus un indicator că alegerea a fost făcută.
- Galeria folosește un container cu scroll-snap, fără bibliotecă nouă. Imaginile vin din `public/prototype/` prin `BASE_URL`. Copiez imaginile produselor similare tot acolo, ca pe GitHub Pages să nu depindă de Lovable.
- Mă asigur că `AGENTS.md` păstrează regulile despre prețuri și despre `pages-dist`.

## Optional ideas

- Butoanele „Compară”, „Adaugă favorit” și „Distribuie pe WhatsApp” de pe site nu sunt incluse, fiindcă nu le-ai cerut.
