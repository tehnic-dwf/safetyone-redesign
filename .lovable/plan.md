# V1 → V2, etapa 1: fundația comercială

Fără redesign (homepage, căutare, modul B2B rămân neatinse). Aceleași componente și aceeași identitate vizuală; se schimbă doar regulile din spatele prețurilor, livrării și plății.

## Ce am găsit în prototipul actual
- Prima vizită deschide obligatoriu „Pentru firmă / Pentru mine”, iar alegerea setează TVA-ul. Implicit e „fără TVA”.
- Preferința TVA și coșul stau în sessionStorage: se pierd la închiderea tabului.
- Pragul de cantitate se aplică pe fiecare rând de coș (pe mărime). 3× mărimea 42 + 2× mărimea 43 nu primesc pragul de 5 buc.
- Calculele sunt împărțite între `pricing.ts`, `store.tsx` (useTotals) și ecrane (ProductScreen calculează separat).
- Disponibilitatea are deja 3 stări pe mărime, dar termenul e fix: 2 zile în stoc, 7 la comandă, indiferent de cantitate. FW65 apare cu 1–2 zile, deși site-ul live arată 7 zile lucrătoare.
- Taxa ramburs nu există în calcul. Limita de 1.000 lei e doar text, nu blochează opțiunea.
- Livrarea are două opțiuni (easybox, curier GLS) cu tariful minim fix; nu există GLS Locker separat și nici eligibilitate pentru locker.
- Reducerea OP de 2% se aplică pe totalul cu TVA, înainte de transport. Nu e clar pe ce bază se aplică pe site.
- Ratele sunt legate de alegerea „Pentru mine”, nu de o regulă proprie.

## 1. TVA separat de tipul cumpărătorului
- Elimin dialogul de la prima vizită și legătura lui cu TVA-ul.
- Implicit „cu TVA”. Comutatorul compact din header rămâne („cu TVA ▾ / fără TVA”), cu cele două opțiuni scrise „Cu TVA / Fără TVA”, fără „Pentru firmă / Pentru mine”.
- Preferința se salvează în localStorage (rămâne după refresh și redeschidere), separat de coș. Nu e cookie și nu ține de consimțământ.
- Tipul cumpărătorului (persoană fizică / firmă) se alege doar în checkout și nu se schimbă când comuți TVA-ul.
- Rândul de rate pe pagina de produs se afișează după regula de eligibilitate (punctul 5), nu după TVA.

## 2. O singură sursă pentru calcule
Un modul nou, `src/lib/commerce/`, folosit de homepage, căutare, listă, pagina de produs, panoul de adăugare, coș și checkout:
- `config.ts` – toate valorile comerciale configurabile, într-un loc.
- `price.ts` – preț unitar cu/fără TVA, prag activ, preț după prag, economie.
- `cart.ts` – totalul comenzii: subtotal fără TVA, reduceri (prag, OP), TVA, transport, taxe (ramburs), total de plată.
- `availability.ts` – stare și termen pe variantă și cantitate.
- `shipping.ts`, `payment.ts` – opțiuni, eligibilitate, costuri.
Funcțiile sunt pure (fără React); `useTotals` și ecranele doar le apelează. Prețul de pe carduri și din catalog e prețul pentru 1 buc.

Calcul: prețurile rămân stocate separat cu/fără TVA (nu derivăm din cotă). TVA-ul comenzii = total cu TVA − total fără TVA, pe sumele rotunjite.

## 3. Praguri de cantitate
- Plăcile rămân la fel; prețul, placa activă, economia și totalul se actualizează la fiecare schimbare.
- Regula configurabilă `tierScope`: `"model"` (cantitatea se adună pe toate mărimile FW65) sau `"sku"` (pe fiecare mărime). Valoare demonstrativă: `"model"`, până confirmă SafetyOne.
- Pe pagina de produs, cu `"model"`, pragul ține cont și de perechile deja în coș (ex. „încă 2 buc. până la −5%”).
- Structura coșului (model + variantă + cantitate) permite ulterior adăugarea mai multor mărimi deodată (modulul B2B).

## 4. Disponibilitate și livrare
- Pe variantă: `in_stoc` (stoc propriu, cu cantitate disponibilă), `la_comanda`, `indisponibil`.
- Termen: dacă cantitatea cerută ≤ stocul propriu → termenul de stoc; altfel → termenul la comandă; indisponibil nu se poate adăuga.
- Termenele sunt în config. Pentru FW65 setez termenul de pe site (7 zile lucrătoare) ca valoare implicită; 1–2 zile rămâne regula pentru stoc propriu, de validat.
- Comanda are termenul celui mai lent rând, același pe produs, coș și checkout.

## 5. Transport și plată (config, valori de referință)
- Transport gratuit de la 2.000 lei fără TVA.
- Opțiuni: curier GLS, easybox, GLS Locker; fiecare cu tarif, termen și eligibilitate (locker doar sub o greutate/număr de colete configurabil).
- Taxa ramburs 5,50 lei, limita ramburs 1.000 lei (aplicată pe totalul de plată), reducere OP 2%, rate cu prag minim configurabil.
- La depășirea limitei, rambursul apare dezactivat, cu motivul scris și alternativa (card, OP pentru firme). La easybox/locker, rambursul rămâne indisponibil.
- Ce nu știm (tarif GLS Locker, regula de locker, baza reducerii OP, pragul ratelor) primește valori demonstrative în config, cu comentariu în cod; în pagină nu apare nicio notiță de lucru.

## 6. Checkout
Sumarul (restrâns sus și final) arată mereu, indiferent de comutator: Subtotal fără TVA · Reduceri · TVA · Livrare · Taxe (ramburs) · Total de plată cu TVA. Se recalculează la orice schimbare de produse, cantitate, livrare sau plată.

## 7. Teste
Teste unitare în `src/test/commerce.test.ts` pentru cele 10 scenarii (1 pereche; comutare TVA; 4→5 buc.; sub prag; mai multe mărimi pe ambele reguli; prag transport gratuit; limită ramburs; schimbare livrare; persistență după refresh; același total pe produs, coș, checkout). Apoi verificare în browser la 375 px pentru scenariile 2, 3, 5, 7, 8, 9, 10 și `npm run build:pages` → `pages-dist/index.html`.

## La final îți prezint
Componentele modificate, organizarea calculelor, ce e configurabil, ce trebuie validat de SafetyOne și problemele găsite. Regulile simulate nu vor fi prezentate ca validate.

## Detalii tehnice
- Fișiere atinse: `store.tsx` (fără audience; localStorage `so-proto-vat` și `so-proto-cart`, citite după hidratare), `SiteHeader.tsx` (scot dialogul), `ProductScreen.tsx`, `AddedSheet.tsx`, `CartScreen.tsx`, `CheckoutScreen.tsx`, `Cards.tsx`, `fw65.ts` (stoc cantitativ pe mărime, termene), `pricing.ts` rămâne doar re-export spre `commerce/`.
- AGENTS.md: regula „toate calculele comerciale trec prin src/lib/commerce” și „valorile comerciale stau în commerce/config.ts”.
