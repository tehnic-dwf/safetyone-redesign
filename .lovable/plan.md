# Corecturi prototip SafetyOne (4 puncte)

Doar aceste patru corecturi; restul prototipului rămâne neschimbat.

## 1. Publicarea pe GitHub Pages

Cauza: în sandbox-ul Lovable build-ul scrie în `dist/client`; în afara lui, același build (preset Nitro `cloudflare-module`) scrie site-ul static în `.output/public`. Scriptul `build:pages` și workflow-ul presupun `dist/client`, iar `cp`/`touch` nu există nici în Windows.

Soluție:
- Un script Node mic (`scripts/pages-dist.mjs`), rulat după `vite build` în `build:pages`, care caută `index.html` în ordine în `.output/public`, apoi `dist/client`, și copiază folderul găsit într-un folder fix, `pages-dist/`. Acolo adaugă `404.html` (copie a `index.html`) și `.nojekyll`. Dacă nu găsește `index.html` nicăieri, iese cu eroare și listează folderele verificate.
- Mai întâi încerc varianta „mai curată”: preset static Nitro doar când e setat `PAGES_BASE`. O păstrez numai dacă wrapper-ul de config Lovable o acceptă fără să afecteze build-ul normal; altfel rămâne scriptul de mai sus (care funcționează cu ambele foldere).
- Workflow: urcă `pages-dist`, cu un pas înainte de upload care oprește publicarea dacă `pages-dist/index.html` lipsește (și verifică și `404.html`). Folosește Node 24 + `npm ci`/`npm install` + `npm run build:pages`, ca pe calculatorul tău, nu bun.
- `pages-dist/` în `.gitignore`.
- Previzualizarea Lovable: neatinsă; fără `PAGES_BASE` configul și `build` rămân identice.

Verificare în afara mediului meu:
- Pe GitHub: workflow-ul rulează la push pe `main` (sau „Run workflow”); pasul de verificare afișează conținutul `pages-dist` în log, iar pagina publicată la `https://<user>.github.io/safetyone-redesign/` se deschide, inclusiv cu refresh pe `#/cos`.
- Local, pe Windows (PowerShell): `$env:PAGES_BASE="/safetyone-redesign/"; npm run build:pages`, apoi `npx serve pages-dist` — de notat că `serve` servește la rădăcină, deci verificarea completă cu base e cea de pe GitHub; local se verifică existența `pages-dist/index.html`, `404.html`, `.nojekyll` și că linkurile din `index.html` încep cu `/safetyone-redesign/`.
- În sandbox simulez și un build „ca în afara Lovable” (fără variabilele de mediu ale sandbox-ului), ca să văd că scriptul găsește `.output/public`; asta e doar o probă suplimentară, nu înlocuiește rularea pe GitHub.

## 2. Un singur total în coș

Bara fixă de jos și sumarul din coș arată aceeași sumă, cu aceeași etichetă, luată din aceeași valoare calculată (nu două calcule separate).

## 3. Transportul

Coș:
- Transportul nu se mai adaugă la total. Rândul de transport din sumar: „Transport de la 17 lei” (sau „Transport gratuit” peste prag).
- Totalul, în sumar și în bara de jos, are eticheta „Total produse cu TVA (fără transport)” / „Total produse fără TVA (fără transport)”, după comutator; sub el, „Costul transportului se stabilește la pasul de livrare.”
- Progresul spre transport gratuit rămâne neschimbat.

Checkout:
- Fără opțiune de livrare preselectată; opțiunile ordonate după preț: easybox (de la 17 lei), apoi curier GLS (de la 22 lei), fiecare cu termenul și prețul pe opțiune.
- Până la alegere, sumarul (restrâns sus și final) arată „Transport: se alege la livrare”, iar „Total de plată” fără transport, cu aceeași etichetă clară; după alegere, se adaugă costul opțiunii.
- „Continuă” din pasul Livrare e inactiv până la alegere (la easybox, și până la alegerea lockerului, ca acum).
- Restricția „Plata la livrare nu e disponibilă la easybox. [DE COMPLETAT DE CLIENT: plata cu cardul la locker]” rămâne.

Teste mici (lângă cele existente): totalul din coș nu include transport; opțiunile de livrare sunt ordonate crescător după preț; fără livrare aleasă, totalul nu include transport.

## 4. Textul despre prețuri

- `src/data/fw65.ts`: comentariile spun exact: prețurile FW65 (cu și fără TVA) sunt preluate de pe safetyone.ro pe 18.11; prețurile cu TVA ale accesoriilor sunt preluate de pe site pe 03.12, iar cele fără TVA sunt calculate din prețul cu TVA, cu 21%; toate sunt de reconfirmat cu clientul.
- `AGENTS.md`: regula devine „Prețurile stau în `src/data/fw65.ts` ca valori separate cu/fără TVA, preluate de pe site (accesoriile fără TVA calculate o dată cu 21%) și de reconfirmat; codul nu derivă un preț din cota de TVA.” Plus regula nouă pentru folderul de publicare `pages-dist`.

## Detalii tehnice

- `package.json`: `build:pages` = `vite build && node scripts/pages-dist.mjs`.
- `.github/workflows/pages.yml`: `actions/setup-node@v4` (Node 24), install, build cu `PAGES_BASE`, pas `test -f pages-dist/index.html || exit 1`, `upload-pages-artifact` cu `path: pages-dist`.
- `store.tsx`: `ship` devine opțional/nul în `useTotals`; în coș `shipping` nu intră în `grand`; o singură valoare `cartTotal` folosită de `Summary` și de bară.
- `CheckoutScreen.tsx`: `useState<ShipMethod | null>(null)`, opțiunile sortate după cost.
