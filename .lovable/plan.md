# Homepage în noua ordine

## Header (toate paginile, fără checkout)
Hamburger · logo · eticheta „fără TVA ▾” · iconița de cont (persoană, spre pagina reală de autentificare de pe safetyone.ro) · coș. Contul rămâne și în meniu. Dedesubt: căutarea și banda de garanții, neschimbate.

## Homepage, de sus în jos
1. Hero — neschimbat.
2. Echipăm companii de top — mutat imediat după hero, conținut neschimbat (grila 3 × 2, „și încă 16 companii ›”, rândul SafetyOne · Portwest Gold Distributor).
3. Cumpără pe categorii — „Cele mai căutate pe telefon”, două slidere a câte trei carduri:
   - Slider 1: Încălțăminte de protecție (FW65), Medical (SO14), HoReCa (C733).
   - Slider 2: Îmbrăcăminte de iarnă (PW369), Mănuși de protecție (A146), Veste reflectorizante (C470).
   - Card cam 62% din lățime, imagine pătrată pe fond alb, fără miniaturi, numele pe un singur rând cu „…”, fără bară de derulare vizibilă.
   - Dedesubt, butoanele cu contur: Protecție personală, Personalizare, Outlet.
4. Bocanci S3 cei mai căutați — grila 2 coloane, neschimbată.
5. Ce spun clienții — „Fotografii trimise de cumpărători”: slider cu review_SO27, review_FE08, review_KWJM32, imagini întregi, card 62%, colțuri rotunjite, fond gri foarte deschis.
6. Echipezi o firmă? — neschimbat.
7. Personalizare în atelierul propriu — banner personalizare.webp, textul cerut, butonul galben „Vezi detalii” spre pagina reală.
8. Mai multe pentru echipa ta — slider cu trei carduri închise: Ofertă personalizată, Echipament pentru doamne, Revânzători, fiecare cu imagine, titlu, un rând și „Vezi detalii ›” galben, spre paginile reale.
9. Gamele Portwest — „Portwest Gold Distributor”: grilă 3 × 2 de plăci foto cu numele peste imagine (Dynamic, Durable, Stretch, Versatile, Performance, Street), spre paginile reale ale gamelor.
10. Ghiduri — un card cu articolul „Cum alegi mănușile de protecție în funcție de risc” (imaginea și linkul de pe blog) și „Toate ghidurile ›”.
11. Subsolul — neschimbat.

Etichetele gri din capturi nu apar în pagină. „Cumpără după domeniu” și miniaturile din carduri dispar.

## Pașii
1. Verific la 375 px de ce imaginile de la Mănuși au lățimea 0. Fișierele sunt valide (1100 × 1100), deci cauza e probabil în așezarea sau încărcarea cardului; o confirm întâi în browser și pe build-ul de Pages, apoi o repar.
2. Descarc în public/prototype/ imaginile noi: C470, cele 3 recenzii, personalizare, cere-oferta, dama-mobil, reseller-v2, cele 6 game, imaginea ghidului. Linkurile reale (autentificare, personalizare, ofertă, doamne, revânzători, game, articol, blog) le citesc de pe site.
3. Adaug iconița de cont în header.
4. Rearanjez homepage-ul și adaug secțiunile 5, 7–10.
5. Verificare la 375 px: toate imaginile au lățime > 0, niciun text de lucru vizibil („DE COMPLETAT”, „reconfirmat”, „Prototip”, „date de test”), apoi `npm run build:pages` produce pages-dist/index.html.

## Detalii tehnice
- Date noi pentru carduri, game, recenzii și ghid în src/data/fw65.ts (lângă lista de categorii existentă); imagini prin import.meta.env.BASE_URL.
- Un singur component de slider orizontal reutilizat (scroll-snap, basis ~62%, scrollbar ascuns), cu imagini fără lazy-load în primul ecran și dimensiuni fixe (aspect-square) ca să nu iasă cu lățime 0.
- noindex și pages-dist rămân neschimbate.
