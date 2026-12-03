// Collects the prerendered static site for GitHub Pages into pages-dist/.
// Outside Lovable the build writes .output/public; in the Lovable sandbox it writes dist/client.
import { cpSync, existsSync, copyFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates = [".output/public", "dist/client"];
const src = candidates.find((d) => existsSync(join(d, "index.html")));
if (!src) {
  console.error(`index.html not found in: ${candidates.join(", ")}`);
  process.exit(1);
}
const out = "pages-dist";
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });
copyFileSync(join(out, "index.html"), join(out, "404.html"));
writeFileSync(join(out, ".nojekyll"), "");
console.log(`pages-dist ready (from ${src})`);
