# Homepage A, preț cantitate după TVA, fără notițe vizibile

## 1. Homepage nou (schița A · „Echipa în teren”)
De sus în jos, la 375 px:
1. Header comun (toate ecranele în afară de checkout): hamburger, logo, eticheta mică „fără TVA ▾” / „cu TVA ▾”, coș. Tap pe etichetă deschide alegerea „Pentru firmă / Pentru mine” (aceeași logică ca la prima vizită). Contul trece în meniu.
2. Căutarea sub header, neschimbată.
3. O singură bandă subțire de garanții: „Retur 30 de zile · Plata la livrare · 0800 800 047 gratuit”, pe toate ecranele cu header comun. Rândul de motive dispare.
4. Hero cu `hero.webp`, încadrat dreapta (oamenii vizibili, textul din imagine în afara cadrului), gradient închis jos, titlu „Pregătește echipa pentru sezonul rece”, subtitlu „Echipamente de iarnă pentru echipele din teren. Livrare din stoc în 1–2 zile lucrătoare.”, butoane „Vezi bocanci S3” (galben → `#/incaltaminte`) și „Ofertă pentru firmă” (contur alb → pagina reală de ofertă personalizată).
5. „Echipăm companii de top” mic + rând de logo-uri clienți în gri.
6. „Cumpără după domeniu”: Construcții (PW369), HoReCa (C733), Medical (SO14), imagini copiate în `public/prototype/`, linkuri spre paginile reale ale gamelor.
7. „Bocanci S3 cei mai căutați”: grilă 2 coloane FW65, FC18, SJ5754, SJ5746 — imagine, cod · clasă, nume, preț/buc. după TVA, rând verde („de la 5 buc. −5%” la FW65, „în stoc · 1–2 zile” la rest). FW65 → `#/produs/fw65`.
8. Bloc închis „Echipezi o firmă?” cu cele trei rânduri și butoanele „Cere ofertă” / „Achiziții SICAP” (linkuri reale).
9. Subsolul actual.
Se scot: plăcile de categorii, rândul de motive, caruselul vechi. Categoriile rămân în meniu.

## 2. Prețul de la cantitate pe carduri
Pe cardurile din listă, „Produse similare” și homepage, prețul de la cantitate urmează comutatorul TVA. Valoarea fără TVA se calculează o singură dată (cu TVA / 1,21, rotunjit la bani) și se scrie în `src/data/catalog.ts` ca câmp separat; codul nu împarte la rulare.

## 3. Fără notițe vizibile
Se elimină din textul afișat: „[DE COMPLETAT DE CLIENT: …]”, „preț din …, de reconfirmat”, „Prototip”, „(date de test)”, „date de test”. Înlocuiri:
- Stoc pe mărime: valorile actuale.
- Livrare: „În stoc, livrare în 1–2 zile lucrătoare” / „La comandă, livrare în maximum 7 zile lucrătoare”.
- Galerie FW65: doar 2 fotografii, „1/2”, fără cadre goale.
- Specificații: fără rândurile Greutate și Înălțime carambului.
- Ghid mărimi: EU 37–48, lungime interioară 24,0 → 31,3 cm (~0,67 cm/mărime), „Cum măsori: în picioare, de la călcâi la degetul mare”.
- Rate: „sau în rate fără dobândă cu cardurile partenere”; „Vezi cum” → „Alegi numărul de rate pe pagina de plată, în funcție de card.”
- Ramburs: „Plata la livrare, pentru comenzi de până la 1.000 lei. Peste această sumă, firmele pot plăti prin OP în avans, cu 2% reducere.”
- Easybox: „Plata la livrare nu e disponibilă la easybox. Plătești online, cu cardul.”
- Subsol: „Program: L–V 08:00–16:30”.
- „Factură pe firmă”: păstrat.
- Producție proprie / Outlet în meniu: imagine dintr-un produs real din `products.json` dacă există, altfel placa se scoate.
- Filtre: Clasă, Mărime, Tip, Preț.
- SJ4496: exclus din numărătoarea pe mărimi.
- Lockere „Easybox Centru”, „Easybox Gară”, „Easybox Mall”, răspuns ANAF simulat, comanda „SO-100245”, fără etichete.
Comentariile din cod despre sursa valorilor rămân.

## Verificare
- Browser la 375 px: homepage, produs, listă, coș, checkout; drumul homepage → FW65 → coș → checkout și deschiderea directă `#/produs/fw65`.
- Căutare în textul afișat al fiecărui ecran (inclusiv panouri deschise: meniu, ghid mărimi, „Vezi cum”, easybox): zero apariții pentru „DE COMPLETAT”, „reconfirmat”, „Prototip”, „date de test”.
- Testele existente actualizate (preț cantitate fără TVA pe card) și rulate.
- `npm run build:pages` produce `pages-dist/index.html`; `noindex` rămâne.

## Detalii tehnice
- Fișiere: `SiteHeader.tsx` (etichetă TVA + foaie de alegere, cont în meniu, banda unică), `HomeScreen.tsx` (rescris), `Cards.tsx` (preț cantitate după TVA), `src/data/catalog.ts` (câmp nou cu valoarea fără TVA), `ProductScreen/ProductDetails/Gallery.tsx`, `CartScreen`, `CheckoutScreen`, `ConfirmScreen`, `Footer.tsx`, `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/data/fw65.ts` (texte afișate).
- Imagini noi pentru domenii copiate din sursele produselor în `public/prototype/`, referite prin `import.meta.env.BASE_URL`.
- Regula din `AGENTS.md` „code never derives a price from a VAT rate” rămâne adevărată: împărțirea se face o dată, în date. Se adaugă o regulă: prototipul nu afișează notițe de lucru.
