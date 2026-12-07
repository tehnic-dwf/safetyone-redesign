# Etapa 1: finalizare și verificare sistematică

Fără funcții noi. Închid doar ce a rămas din primul prompt și verific totul, apoi îți dau raportul.

## Ce a rămas neterminat (confirmat în cod)
- Homepage (cardurile din slider) și lista de încălțăminte (`ProductCard`) aleg singure prețul cu/fără TVA, fără să treacă prin modulul comun de calcul.
- Căutarea nu afișează prețuri, deci nu are ce unifica; verific doar că trimite corect la pagina produsului.
- Filtrul de preț din listă folosește prețul fără TVA la 1 buc.; rămâne așa, dar va citi prețul tot din modulul comun.
- Comutatorul din checkout are ordinea „fără TVA / cu TVA”; îl aliniez la headerul „Cu TVA / Fără TVA”.
- Scenariile 2 (comutare TVA) și 9 (refresh) sunt testate doar parțial; scenariul 8 nu e verificat în pagină.

## Pași
1. Cardurile de pe homepage și din listă trec prin aceeași funcție de preț pe bucată (1 buc. + prețul de la cantitate), din modulul comun.
2. Aliniez comutatorul TVA din checkout.
3. Test automat nou: prețul de pe card (homepage și listă), de pe pagina de produs, din panou, din coș și din checkout pentru același FW65 e identic, la cu TVA și la fără TVA.
4. Verificare în browser, la 375 px, pentru toate cele 10 scenarii, cu valorile de intrare, rezultatul așteptat și cel obținut, plus:
   - homepage: cardurile urmează comutatorul;
   - căutare: „FW65” duce la pagina produsului, termenul rămâne în câmp, la „fără rezultate” apar sugestiile;
   - listă: filtrele, numerele de lângă filtre și etichetele active merg ca înainte;
   - pagina produsului: mărimea indisponibilă e tăiată, bara fixă apare, „Alege mărimea” duce la selector;
   - coș: „Șterge” după schimbarea cantității, accesoriile „+ Adaugă”;
   - checkout: fără livrare preselectată, ramburs blocat la locker și peste limită, OP doar pentru firme, „Se procesează…”, confirmarea.
5. Caut în textul afișat cuvintele „DE COMPLETAT”, „reconfirmat”, „Prototip”, „date de test” (trebuie zero) și rulez `npm run build:pages`.
6. Raportul structurat, cu PASS / FAIL / NOT TESTED la fiecare scenariu, valori reale față de demonstrative, reguli de validat, regresii și ce a rămas neimplementat, cu motivul.

## Detalii tehnice
- `Cards.tsx` și `HomeScreen.tsx` folosesc o funcție `cardPrice(item, vat)` din `src/lib/commerce/price.ts`.
- `ui.tsx` VatToggle: ordinea `["cu", "fara"]`, etichetele „Cu TVA / Fără TVA”.
- Test nou în `src/test/commerce.test.ts`; scriptul Playwright în `/tmp/browser/etapa1/`.
