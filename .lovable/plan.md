# SafetyOne – prototip mobil: produs → coș → checkout

Prototip vizual finisat, doar pentru telefon (375 px), cu identitatea safetyone.ro (logo țestoasă, galben, negru, gri închis, Jost). Totul rulează în browser, fără server, cu date fixe; nicio comandă nu pleacă nicăieri.

## Drumul
```text
Pagina produs FW65 ─► Panou „Adăugat în coș” ─► Coș ─► Checkout ─► Confirmare
        ▲                    │ Continuă cumpărăturile (link)
        └────────────────────┘
```

## Ce am verificat pe pagina live FW65
Adresa: /incaltaminte/p/bocanci-steelite-taskforce-s3-hro-fw65.html
- Nume: „Bocanci Steelite™ Taskforce S3 HRO”, cod FW65, brand Portwest, culoare negru (o singură culoare).
- Prețuri: textul paginii live arată doar un set (360,87 / 342,81 / 324,77 lei), fără să pot citi care variantă TVA e selectată. Folosesc valorile din 18.11, marcate „preț din 18.11, de reconfirmat”:
  - cu TVA: 360,87 lei (1–4 buc.), 342,81 lei (5–19), 324,77 lei (20+)
  - fără TVA: 298,24 lei (1–4 buc.), 283,32 lei (5–19), 268,41 lei (20+)
  - Comutatorul alege între cele două seturi; TVA-ul nu se calculează din cotă. Rândul „TVA” din sumar = total cu TVA − total fără TVA.
- Mărimi: 37–48, afișate dublat în pagina actuală. Stocul pe mărime e marcat doar vizual (suficient / limitat / epuizat), nu l-am putut citi.
- Livrare: „în stoc intern: 1–2 zile lucrătoare, maximum 3”; „fără stoc intern: maximum 7 zile lucrătoare”. Pe pagină apare „Estimare livrare: 7 zile lucratoare”.
- Transport: gratuit de la 2000 lei + TVA; easybox 17 lei (sub 4 kg) / 22 lei (4–8 kg); GLS 22 / 26 / 30 / 38 lei după greutate, toate cu TVA. Ramburs doar prin GLS.
- Fișa tehnică: EN ISO 20345:2022 +A1:2024 S3 (SR HRO), descrierea, material caramb (piele spălțuită / 1200D Oxford), talpă EVA/cauciuc, cele 9 caracteristici, link PDF Portwest.
- Imagini: 2 fotografii de produs.
- Linkuri ofertă: „cere ofertă personalizată” și „cere ofertă SICAP”.
- Accesorii SK18, FC81, FC86, BL120 există în datele de produs strânse deja (nume, preț, poză).

## Ecranele și ce conține fiecare

Header comun (produs, panou, coș): logo, comutator „fără TVA / cu TVA” de 44 px, coș cu număr de produse. Alegerea TVA se păstrează pe toate ecranele. Checkout: header redus – logo, „Înapoi la coș”, telefonul 0800 800 047; aici comutatorul TVA stă lângă sumar, iar alegerea făcută anterior se păstrează.

1. Pagina de produs
   - Galerie cu cele 2 poze, cod + nume, preț pe bucată (după comutator) și „plus transport” care se deschide lângă preț (easybox de la 17 lei, curier de la 22 lei, gratuit peste 2.000 lei + TVA).
   - 3 plăci egale de prag: 1–4 / 5–19 / 20+ buc., cu placa activă evidențiată la schimbarea cantității.
   - Selector de mărime: fiecare mărime o dată, epuizatele tăiate și neselectabile, nicio mărime preselectată; link „Ghid mărimi” (tabel în cm + „Cum măsori”). După alegere: mesajul de disponibilitate și data estimată.
   - Cantitate + butonul principal cât mai sus. Fără mărime, butonul spune „Alege mărimea” și duce la selector.
   - Sub buton: „Total 5 × … = … lei · economisești … lei” (calculat din prețul de prag afișat, față de prețul 1–4 buc.), apoi linkurile „cere ofertă”, apoi cele 3 rânduri: retur, plată, telefon.
   - Fișa tehnică pliabilă.
   - Bară fixă jos când butonul principal iese din ecran: preț/buc., mărimea aleasă, „Adaugă în coș”.
2. Panoul după „Adaugă în coș” (se deschide de jos, imediat)
   - Produsul adăugat (mărime, cantitate), subtotalul coșului, „Mai ai X lei până la transport gratuit” cu bară de progres / „Ai transport gratuit”.
   - 2–3 accesorii cu „+ Adaugă” dintr-un tap; „Vezi coșul” și „Continuă cumpărăturile”.
3. Coș
   - Rânduri de produs cu cantitate și „Șterge” scris (zonă de 44 px), care funcționează după orice schimbare de cantitate.
   - Bara spre transport gratuit, același termen de livrare cu dată estimată.
   - „Completează comanda”: cele 4 accesorii, ordonate după cât de aproape aduc coșul de prag.
   - Sumar „Total fără TVA · TVA · Total de plată”; bară fixă jos cu totalul și „Continuă spre livrare”; „Continuă cumpărăturile” ca link.
4. Checkout (comandă fără cont, varianta principală)
   - Sus, restrâns: „Total … · 5 produse ▾”, cu comutatorul TVA lângă el; deschis arată „Total fără TVA · TVA · Total de plată”. Același sumar apare și la final, deasupra butonului.
   - Pași: Date (persoană fizică / firmă; la firmă CUI + „Preia date ANAF” care completează firma – simulat cu date de test marcate ca exemplu), Livrare, Plată. Secțiunile terminate se restrâng pe un rând.
   - Livrare: easybox și curier GLS, fiecare cu costul (același ca în coș) și termenul. Easybox: alegere locker dintr-o listă de test, confirmat înainte de afișare; adresa scrisă rămâne și trece în facturare.
   - Plată: ramburs cu limita scrisă pe opțiune înainte de alegere; la easybox rambursul apare indisponibil cu „Plata la livrare nu e disponibilă la easybox. [DE COMPLETAT DE CLIENT: plata cu cardul la locker]”; card; OP în avans pentru firme, cu rândul „Reducere OP −2%” și totalul recalculat.
   - Câmpuri cu completare automată corectă; tastatură numerică la telefon și cod poștal.
   - Buton final fix jos, care trece în „Se procesează…” și se dezactivează după un tap.
5. Confirmare simplă: număr de comandă de test, rezumat, termen de livrare, telefon.

## Ce rămâne [DE COMPLETAT DE CLIENT: …]
- Plafonul rambursului.
- Plata cu cardul la locker.
- Stocul pe fiecare mărime (prototipul arată structura cu valori marcate ca exemplu).
- Regula termenului de livrare; până atunci folosesc textul de pe site: „1–2 zile lucrătoare” în stoc, „maximum 7 zile lucrătoare” la comandă (nu „24 h”).
- Valorile din tabelul de mărimi în cm și textul „Cum măsori”.
- Greutatea coletului (decide tariful exact easybox/GLS).

## Confirmate, intră ca text final
- Retur în 30 de zile, cu formular online fără cont.
- Reducere 2% la plata prin OP în avans, aplicată în checkout.
- La easybox, rambursul cash nu e disponibil.
## Date de test în prototip
- Lista de lockere easybox și răspunsul „Preia date ANAF” sunt date de test.
- Numărul de comandă de pe confirmare e de test.

Recenziile/ratingurile nu apar în prototip.

## Build static pentru GitHub Pages – răspuns sincer
Proiectul e TanStack Start, cu ieșire pentru Cloudflare. Configurația folosită (versiunea 2.28) permite pre-randarea paginilor în HTML static, așa că un build static pare posibil, dar nu l-am rulat încă. Primul pas al implementării rămâne o probă: build cu pre-randare, deschis dintr-un server de fișiere simplu, cu refresh și cu un subdosar de bază. Dacă proba eșuează, vă spun înainte să construiesc ecranele și propun varianta: un build separat doar de client.

## Detalii tehnice
- Rutare: un singur URL („/”) pre-randat; ecranele (produs, coș, checkout, confirmare) comutate prin hash (#/cos, #/checkout), deci refresh-ul merge pe GitHub Pages fără 404. Copie `404.html` = `index.html` ca rezervă.
- Configurare: script nou `build:pages` care setează `base` pe numele repo-ului (variabilă de mediu, implicit „/” pentru previzualizarea Lovable) și pre-randarea cu `autoStaticPathsDiscovery: false`, `pages: [{ path: "/" }]`; `basepath` aliniat în router. Build-ul obișnuit rămâne neschimbat ca preview-ul Lovable să meargă.
- Ieșirea statică (folderul client) se publică prin GitHub Actions către Pages; `.nojekyll` inclus.
- Fără funcții de server, fără bază de date; starea coșului și alegerea TVA în memorie + sessionStorage, citite doar în browser.
- Imaginile prototipului (2 poze FW65, 4 accesorii, logo) descărcate de pe safetyone.ro în `public/prototype/` ca fișiere reale, referite relativ la `base`.
- Culorile (oklch) și Jost în `styles.css` / head-ul rădăcinii; `meta robots noindex, nofollow`; robots.txt cu Disallow.
- Date: `src/data/fw65.ts` cu ce e listat mai sus, placeholder-ele ca text vizibil `[DE COMPLETAT DE CLIENT: …]`.
- Logica de preț (prag după cantitate, alegerea setului cu/fără TVA, economie, prag transport, ordonarea accesoriilor, OP −2%) în funcții separate, cu teste mici.
- Capturile de referință nu se salvează în proiect.
