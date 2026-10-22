/**
 * Regenerates config/redirects.generated.ts from data/live-*-sitemap.xml
 * Run: node scripts/generate-redirects.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const dataDir = path.join(root, "data");

const files = [
  "live-product-sitemap.xml",
  "live-product-cat-sitemap.xml",
  "live-page-sitemap.xml",
  "live-post-sitemap.xml",
];

const KEPT = new Set([
  "/",
  "/trgovina/",
  "/o-nas/",
  "/kontakt/",
  "/kosarica/",
  "/checkout/",
  "/splosni-pogoji-poslovanja/",
  "/piskotki/",
  "/pravilnik-o-zasebnosti/",
  "/reklamacije-in-vracila/",
  "/product/gel-kapa-za-migreno/",
  "/product/terapevtska-zapestnica-z-energijo/",
  "/product/magnetni-pas-za-vrat/",
  "/product-category/lajsanje-bolecin/",
  "/product-category/bolecine-vratu/",
  "/product-category/bolecine-hrbta/",
  "/product-category/bolecine-sklepov/",
  "/product-category/bolecine-ramen/",
]);

/** Old URLs that map to another page instead of home */
const ALIASES = {
  "/product/super-gel-kapa-za-migreno/": "/product/gel-kapa-za-migreno/",
};

function norm(p) {
  return p.endsWith("/") ? p : `${p}/`;
}

const urls = new Set();
for (const file of files) {
  const xml = fs.readFileSync(path.join(dataDir, file), "utf8");
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    urls.add(m[1]);
  }
}

const pairs = new Map();
for (const url of urls) {
  const p = norm(new URL(url).pathname);
  if (p === "/" || KEPT.has(p)) continue;
  pairs.set(p, ALIASES[p] ?? "/");
}

const redirects = [];
for (const [source, destination] of [...pairs.entries()].sort((a, b) =>
  a[0].localeCompare(b[0]),
)) {
  redirects.push({ source, destination, permanent: true });
  const noSlash = source.replace(/\/$/, "");
  if (noSlash) {
    redirects.push({ source: noSlash, destination, permanent: true });
  }
}

const out = `// Auto-generated from live magushop.si sitemaps – do not edit by hand
// Regenerate: node scripts/generate-redirects.mjs
export const generatedRedirects = ${JSON.stringify(redirects, null, 2)} as const;
`;

fs.writeFileSync(path.join(root, "config", "redirects.generated.ts"), out);

fs.writeFileSync(
  path.join(dataDir, "sitemap-audit.json"),
  JSON.stringify(
    {
      totalLiveUrls: urls.size,
      keptCount: KEPT.size,
      redirectCount: pairs.size,
      kept: [...KEPT].sort(),
      aliases: ALIASES,
    },
    null,
    2,
  ),
);

console.log(
  `Done: ${urls.size} live URLs, ${pairs.size} redirects → home (or alias)`,
);
