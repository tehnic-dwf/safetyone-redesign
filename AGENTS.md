<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## SafetyOne
- Brand images live as lovable-assets pointers in src/assets (brand/, partners/, products/); why: keep binaries out of the repo.
- Product catalog seed is src/data/products.json scraped from safetyone.ro; why: static data until a real catalog is decided.
- The mobile prototype is one route (/) whose screens switch by URL hash (#/ home, #/produs/fw65, #/incaltaminte, #/cos, #/checkout, #/confirmare), mapped in src/lib/catalog.ts; why: GitHub Pages serves static files, so refresh and direct links must never need a server route.
- Footwear list data is src/data/catalog.ts, read from live product pages (1-piece with/without VAT, largest tier with VAT only); why: products.json holds only the lowest list price.
- Public repo: reviews show buyers' names shortened (first name + initial); why: no personal data in public files.
- `PAGES_BASE=/<repo>/ npm run build:pages` prerenders / with that base, then scripts/pages-dist.mjs copies whichever output holds index.html (.output/public outside Lovable, dist/client in the sandbox) into pages-dist/ with 404.html and .nojekyll; the workflow uploads pages-dist and fails if index.html is missing. Unset, the normal Lovable build is untouched. Why: the output folder differs between environments.
- Prototype images are real files in public/prototype/, referenced via import.meta.env.BASE_URL; why: the GitHub Pages copy must not depend on Lovable-hosted assets.
- Prices live in src/data/fw65.ts as separate with/without-VAT values taken from safetyone.ro (FW65 on 18.11, accessories on 03.12; accessory without-VAT values calculated once at 21%), all to be reconfirmed with the client; code never derives a price from a VAT rate. Why: displayed prices must match the site exactly.
- Cart totals exclude shipping until a delivery option is chosen in checkout (no preselection, options sorted by price); one label/value feeds both summary and bottom bar. Why: no shipping cost is shown before it is known.
- The prototype shows no working notes (placeholders, "de reconfirmat", "Prototip", "date de test"); values the site lacks use plausible values agreed with the client, and source notes stay in code comments only. Why: it must look like a real shop.
- Card quantity prices have a stored without-VAT value (with-VAT / 1.21, computed once in src/data/catalog.ts); why: cards follow the VAT toggle without deriving prices at runtime.
- Client logos on the homepage use dark copies in public/prototype/partners-dark/ (#A6A6A6 → #1F2937, white stroke removed); category card photos in public/prototype/cat-products/; why: the site originals are too light to read on phones.
- All commercial calculations (tiers, VAT, shipping, COD, OP, delivery terms) go through src/lib/commerce (computeOrder); screens never compute prices themselves. Why: one total on every screen.
- Every commercial value or rule lives in src/lib/commerce/config.ts, commented as reference (read on the site) or demo (unconfirmed). Why: SafetyOne changes them in one place.
- VAT display preference (localStorage so-proto-vat, default with VAT) is separate from the buyer type chosen in checkout. Why: display must never change invoicing.
- Tier scope is COMMERCE.tierScope: MODEL_AGGREGATED or SKU_INDIVIDUAL; why: SafetyOne has not chosen the rule.
- COMMERCE_RULES.md documents every commercial value with source and status; update it with config.ts. Why: one readable reference for the client.
- Products without stock data show a neutral availability text, never a lead time; why: no invented commercial data.
- Prototype search is a demo in src/lib/discovery.ts (scenario rules, no engine), items from src/data/discovery.ts; why: the real engine is SafetyOne's; DEVELOPER_HANDOFF.md says what to build.
- Overlays use useOverlayBack so Back closes them; in-overlay links change the hash first and the overlay closes on the hash change. Why: avoids history races.
- List filters/sort/scroll persist in sessionStorage per list (useListing); why: return from PDP keeps context.
