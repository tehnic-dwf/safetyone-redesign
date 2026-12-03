# SafetyOne – redesign: etapa 1, preluarea identității vizuale

## Ce am găsit pe safetyone.ro
- Logo: țestoasa „SAFETY one” negru pe galben, doar ca imagine mică (100×100 px). Pentru un redesign clar pe ecrane mari e nevoie de o variantă vectorială (SVG/AI/PDF) de la voi.
- Culori: galben de siguranță (în jur de #FDE047 / #FACC15), negru și gri foarte închis (#111827) pentru antet, alb pentru conținut.
- Font: Jost (titluri și text).
- Telefon: 0800 800 047 (linie gratuită). Insignă „Portwest Distributor Gold”.
- Meniu: Îmbrăcăminte, Încălțăminte, Protecție personală, Tehnice, Producție proprie, Personalizări, Outlet, Blog.
- Imagini: 3 bannere de sezon (Safety, HoReCa, Medicale), 22 de logo-uri de clienți (Bureau Veritas, DP World, Lloyd's Register etc.), fotografii de pe prima pagină (personalizare, reseller, cere ofertă, recenzii), poze de produse.
- Mesaje: „Echipăm companii de top”, „Expertul tău nr. 1 în tehnici de personalizare realizate în atelierul propriu”, prețuri „de la X buc, fără TVA”.

## Pașii
1. Descarc logo-ul, insigna Portwest, bannerele, logo-urile clienților și fotografiile de pe prima pagină și le găzduiesc în proiect.
2. Setez culorile (galben, negru, gri închis, alb) și fontul Jost ca sistem de design al aplicației, plus iconița din browser din logo.
3. Salvez în memoria proiectului regulile de brand (culori, font, telefon, ton), ca să rămână la fel în toate paginile.
4. Fac o primă pagină nouă cu antet, meniu, banner, „Echipăm companii de top”, produse recomandate și subsol, ca să vedeți direcția vizuală.

## Detalii tehnice
- Imagini urcate cu lovable-assets (pointere .asset.json în src/assets), nu fișiere binare în repo.
- Jost încărcat prin link Google Fonts în head-ul din __root.tsx, token --font-sans în styles.css; culori în oklch.
- Produsele afișate la început sunt date statice luate de pe site; un catalog real (bază de date, coș) e o etapă separată.

## Optional ideas
- Logo vectorial redesenat dacă nu aveți fișierul original.
