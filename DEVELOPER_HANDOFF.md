# Developer handoff: product discovery (stage 2)

The prototype shows how the optimised shop should look and behave. Everything below that the prototype shows is simulated in the browser. The SafetyOne developers must implement it in the real shop. Prices and commercial rules come from `src/lib/commerce`, and their status is listed in `COMMERCE_RULES.md`.

## 1. Header and navigation
- **Audit problem:** on mobile it is hard to reach subcategories and support. Overlays do not respond to the phone's Back button.
- **Prototype:**
  - The header holds the menu, logo, a small VAT selector, account and cart, plus a search field that is always visible.
  - The menu has levels: Încălțăminte opens its subcategories, and „Înapoi la meniu” returns to the first level.
  - Support (free phone line and the quote request) sits at the bottom of the menu.
  - Back closes the menu, search, filters or VAT sheet before it leaves the page. See `useOverlayBack`.
- **Real shop:** build the same structure from the real category tree, with subcategories for every category.
- **Acceptance criteria:**
  - Back closes the overlay and keeps the page and its scroll position.
  - Focus stays inside the open overlay.
  - The page does not jump when an overlay opens or closes.

## 2. Autocomplete
- **Audit problem:** few mobile visitors use search. The old autocomplete showed only codes and names. The live site used to show images and prices.
- **Prototype:** `SearchPanel.tsx` follows the logic in `src/lib/discovery.ts`.
  - **Empty field:** recent searches (stored in the browser, with „Șterge istoricul”), popular searches and categories.
  - **With a term:** search suggestions with the typed part highlighted, relevant categories, help topics and up to 4 products. Each product shows image, name, code, the 1-piece price for the chosen VAT setting and the quantity price.
  - „Vezi toate rezultatele” stays fixed at the bottom.
  - Keyboard: arrows and Enter move through and open the options; Escape closes the panel.
  - A short simulated wait shows the loading state.
- **Simulated:** popular searches are a fixed list, not traffic data. Suggestions are a fixed list, filtered to those that return products.
- **Developer:** connect a real search service (catalog index, suggestions from real queries, popularity data).
- **Acceptance criteria:**
  - Prices are identical to the PLP and PDP.
  - The VAT choice is respected.
  - Products never fill the whole screen.
  - There is a zero-results state inside the panel.

## 3. Search logic (demo)
- **Audit problem:** visitors search by code, product class or standard, without diacritics, with typos, and for help topics.
- **Prototype:** `search()` handles these representative cases. Tests are in `src/test/discovery.test.ts`.
  - An exact code (FW65) goes straight to the product.
  - A product type (bocanci) lists the main products before accessories; laces, insoles and socks never come first.
  - Synonyms: ghete = bocanci; tunica = tunică; manusi = mănuși.
  - Typos: one edit on words of 5 or more letters, applied only when the correction is unique („bocnaci” → „bocanci”).
  - A safety class is matched exactly: S3 never returns S3S, S3L or S1P.
  - A size (35–49) is matched on footwear.
  - Domains: bucătar, medical.
  - Help topics (retur, livrare, factură, personalizare) link to the real pages.
  - Two complex searches are shown on the results page as recognised criteria, each with ×: „bocanci S3 42” and „tunică bucătar albă”.
- **Not available in the demo data:** product colours. „albă” is recognised, and the visitor is told that colours are chosen on the product page. Products are not filtered by colour.
- **Developer:** real synonym and stemming dictionaries, typo tolerance in the search engine, attribute extraction from structured product data, and the rule that standards and classes are never treated as interchangeable.
- **Acceptance criteria:** every case above returns the same kind of result on the real catalog.

## 4. Results page and zero results
- **Prototype:** the page is `#/cautare?q=…`.
  - **Results:**
    - Title „Rezultate pentru «…»”, with the term kept in the field and the number of products.
    - Recognised criteria shown as removable chips.
    - Footwear results get the same quick filters, filter sheet and sorting as the PLP.
    - Other products are shown as simple cards.
  - **Zero results:**
    - The message.
    - An editable field.
    - Reformulations and categories.
    - Consultant contact: free phone line and quote request.
- **Acceptance criteria:**
  - Alternatives are always labelled as alternatives.
  - A product with a different protection class is never offered as an equivalent.

## 5. PLP and product cards
- **Prototype:** `CategoryScreen.tsx` (`Listing`, `useListing`) and `Cards.tsx` (`ProductCard`).
  - **Card order:**
    1. image;
    2. name;
    3. code · brand;
    4. at most 2 attributes (class, ESD, winter);
    5. 1-piece price;
    6. quantity price;
    7. availability. „În stoc” appears only where stock data exists (FW65); otherwise „Vezi disponibilitatea”.
  - There is no add-to-cart button on the card, because a size must be chosen first.
- **Data limits:**
  - Brand comes from the product code: SJ… is Safety Jogger, the rest is Portwest.
  - ESD, Sezon („Iarnă”) and Material (Piele, Textil) are read only from words in the product name on the site.
  - Stock exists only for FW65.
  - Footwear has no colour data.
  - Only footwear has full with/without-VAT prices. Clothing and PPE show „Vezi prețul și disponibilitatea”.
- **Developer:** take these attributes from structured product data (ERP or PIM), not from names.

## 6. Filters and sorting
- **Prototype:**
  - Quick filters: S3, ESD, Iarnă, În stoc, plus Mărime and Preț, which open the filter sheet at that group.
  - Filter groups, as accordions: Clasă, Mărime, Tip, Preț / buc. fără TVA, Antistatic (ESD), Sezon, Material, Brand, Disponibilitate.
  - The number of products is shown next to every value.
  - Active filters appear as chips with ×, plus „Șterge toate filtrele”.
  - The sheet has a fixed „Vezi X produse” button.
  - A filter combination with no products shows an explanation, keeps the filters and offers „Elimină ultimul filtru”. Filters are never reset automatically.
  - Sorting: Recomandate, Preț crescător, Preț descrescător, always by the 1-piece price.
  - Filters, sorting and scroll position survive a visit to a product page and back (browser session storage).
- **Developer:**
  - Server-side facets for each category.
  - Colour, season, material and ESD from product data.
  - Filter state kept in the URL for sharing.
  - A „Cele mai vândute” sort only with real sales data.

## 7. Homepage
- **Prototype:**
  - Specific CTAs: „Vezi încălțămintea de protecție”, „Solicită ofertă”, „Personalizează cu logo”, „Descoperă echipamentele pentru firme”.
  - The B2B block is „Echipezi o întreagă echipă?”.
  - „Ai vizualizat recent” appears only when the visitor opened a product.
  - „Ai N produse în coș” appears only when the cart has products, with no pop-up.
- **Developer:**
  - Recently viewed products for the whole catalog.
  - The multi-size B2B order module is stage 3 and is not shown.

## Verification
- **Automated:** tests in `src/test`.
- **Browser:** the 22 acceptance scenarios were checked at 375 px, and horizontal overflow was checked at 320, 375, 390 and 430 px.

## Etapa finală — Purchase Experience (prototip)

- **Comandă pentru echipă** (`TeamSheet.tsx`): bottom sheet pe PDP FW65, cantitate pe fiecare mărime, prețul calculat prin `computeOrder` (aceeași regulă ca în coș/checkout). Selecția demonstrativă la prima deschidere: 41×3, 42×4, 43×5. Stocurile pe mărime sunt ilustrative. Cumularea cantităților între mărimi urmează `COMMERCE.tierScope` și rămâne de confirmat cu SafetyOne; mesajul „Combină mărimile” apare doar în modul `MODEL_AGGREGATED`.
- **Coș**: liniile aceluiași model sunt grupate (mărime × cantitate, total bucăți, economie). Codul promoțional e doar interfață: orice cod primește „nu este valid”; validarea reală trebuie construită.
- **Confirmare**: produse și variante, cantitate, livrare, plată, total; „Urmărește comanda” arată un istoric de stări ca referință UX (fără AWB real).
- **Accesorii cu variantă**: datele pentru SK18 nu conțin mărimi, deci nu am demonstrat alegerea variantei; în magazinul real accesoriile cu mărimi trebuie să ceară varianta înainte de „Adaugă”.
- **Neimplementate (de construit de programatori)**: liste de echipamente salvate, repetarea comenzilor, gestiune reală de stoc, cerere de ofertă din coș (linkul duce la formularul de ofertă al site-ului), urmărire AWB, imaginea variantei albe la „tunică bucătar albă” (catalogul nu are imagini pe culori), intervalele de preț din filtre afișate după preferința TVA.

## Rămase de construit / validat (ultima rundă a prototipului)

- **Adresă de livrare diferită de facturare.** Checkout-ul are acum o singură adresă. În producție e nevoie de opțiunea „Livrez la altă adresă”, mai ales pentru B2B (factura pe sediul firmei, livrarea pe șantier sau la punct de lucru), cu persoană de contact și telefon proprii pentru livrare.
- **Reguli comerciale de validat cu SafetyOne** (detalii și statusuri în `COMMERCE_RULES.md`): cumularea pragurilor între mărimi (`tierScope`), plafonul și taxa rambursului, pragul de transport gratuit (și echivalentul cu TVA folosit în mesaj), costurile de transport, capacitatea lockerului, plata cu cardul la locker, reducerea OP 2%, eligibilitatea ratelor, termenele de livrare în stoc / la comandă, stocul pe mărime, tabelul de mărimi.
- **Integrări simulate în prototip:** căutare și filtre (motorul real SafetyOne), ANAF (preluare date după CUI), lista de lockere easybox, procesatorul de plăți cu cardul și ratele, codurile promoționale, numărul și urmărirea comenzii, emailul de confirmare, stocul live.
- **Căutare după culoare:** catalogul demo nu are imagini pe variante de culoare; la „tunică bucătar albă” se arată produsul existent ca alternativă. Producția trebuie să indexeze variantele de culoare cu imaginea lor.
