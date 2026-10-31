/**
 * Redirecti za preklop magushop.si (WordPress) → nova Next stran.
 * Vir: data/live/*-sitemap.xml (svež Yoast sitemap).
 * Run: node scripts/generate-redirects.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const liveDir = path.join(root, "data", "live");

function norm(p) {
  if (!p || p === "/") return "/";
  const withSlash = p.endsWith("/") ? p : `${p}/`;
  return withSlash;
}

function pathnameOf(url) {
  const u = new URL(url);
  if (u.search) return null;
  return norm(decodeURIComponent(u.pathname));
}

function locs(file) {
  const xml = fs.readFileSync(path.join(liveDir, file), "utf8");
  const out = [];
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const raw = m[1].replace(/&amp;/g, "&");
    const p = pathnameOf(raw);
    if (p) out.push(p);
  }
  return out;
}

function quotedSlugs(file) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  return [...text.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

const NEW_SITE = new Set([
  "/",
  "/trgovina/",
  "/zapestnice/",
  "/programi/",
  "/nasveti/",
  "/mnenja/",
  "/o-nas/",
  "/kontakt/",
  "/kosarica/",
  "/checkout/",
  "/narocilo-uspesno/",
  "/splosni-pogoji-poslovanja/",
  "/reklamacije-in-vracila/",
  "/pravilnik-o-zasebnosti/",
  "/piskotki/",
  "/landing/zapestnice/",
  "/landing/terapevtska-zapestnica/",
  "/landing/bakrena-zapestnica/",
  "/landing/hematit-zapestnica/",
  "/landing/ametist-zapestnica/",
  "/landing/labradorit-zapestnica/",
  ...quotedSlugs("config/programs.ts").map((s) => `/programi/${s}/`),
  ...quotedSlugs("content/guides/articles.ts").map((s) => `/nasveti/${s}/`),
]);

/** Strani, ki ostanejo na istem URL-ju. */
const KEEP_PAGES = new Set([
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
]);

const PAGE_DEST = {
  "/sample-page-2/": "/",
  "/cart/": "/kosarica/",
  "/my-account/": "/",
  "/wishlist/": "/trgovina/",
  "/faqs/": "/",
  "/contact-v2/": "/kontakt/",
  "/frequently-asked-questions/": "/",
  "/test/": "/",
  "/dashboard/": "/",
  "/store-listing/": "/kontakt/",
  "/my-orders/": "/",
  "/sample-page/": "/",
  "/moj-racun/": "/",
  "/seznam-zelja/": "/trgovina/",
  "/elementor-1599/": "/",
  "/produkt-landingpage/": "/",
  "/about-v3/": "/o-nas/",
  "/find-a-store/": "/kontakt/",
  "/prejsnja-o-nas/": "/o-nas/",
  "/checkout-3/": "/checkout/",
  "/reklamacije-in-vracila-3/": "/reklamacije-in-vracila/",
  "/about-v2/": "/o-nas/",
  "/popusti/": "/trgovina/",
};

/** WC slug, ki ga nova stran prikazuje pod drugim URL-jem. */
const PRODUCT_ALIAS = {
  "/product/super-gel-kapa-za-migreno/": "/product/gel-kapa-za-migreno/",
};

/** Landing ostane na izdelku samo, če nova stran ta izdelek ima. */
const LANDING_DEST = {
  "/gel-kapa-za-migreno/": "/product/gel-kapa-za-migreno/",
};

/** Stare kategorije, ki jih Yoast ne lista več, Google pa jih lahko še ima. */
const LEGACY = {
  "/product-category/lajsanje-bolecin/": "/trgovina/",
  "/product-category/bolecine-vratu/": "/product/magnetni-pas-za-vrat/",
  "/product-category/bolecine-ramen/": "/product/magnetni-pas-za-vrat/",
  "/product-category/bolecine-hrbta/": "/trgovina/",
  "/product-category/bolecine-sklepov/": "/zapestnice/",
  "/product-category/glava-in-migrena/": "/product/gel-kapa-za-migreno/",
  "/product-category/vrat-in-hrbet/": "/product/magnetni-pas-za-vrat/",
  "/product-category/masaza-in-sprostitev/": "/trgovina/",
  "/product-category/zapestnice/": "/zapestnice/",
  "/product-category/prstani/": "/zapestnice/",
  "/shop/": "/trgovina/",
  "/feed/": "/nasveti/",
  "/comments/feed/": "/nasveti/",
  "/search/Blue/": "/trgovina/",
  "/search/Jacket/": "/trgovina/",
  "/search/T-Shirt/": "/trgovina/",
};

function storySlugs() {
  const text = fs.readFileSync(
    path.join(root, "config", "magu-story", "catalog.ts"),
    "utf8",
  );
  const block = text.slice(text.indexOf("export const maguStories"));
  return [...block.matchAll(/^\s*"([^"]+)":/gm)].map((m) => m[1]);
}

function braceletSlugs() {
  const text = fs.readFileSync(path.join(root, "config", "bracelets.ts"), "utf8");
  const start = text.indexOf("BRACELET_SLUG_ORDER");
  const slice = text.slice(start, start + 600);
  return [...slice.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

/** Izdelki, za katere nova stran ima svojo stran. Ostali live izdelki gredo na /trgovina/. */
const NEW_PRODUCT_SLUGS = new Set([...storySlugs(), ...braceletSlugs()]);

function productSlugOf(pathname) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] !== "product" || parts.length !== 2) return null;
  return parts[1];
}

function isNewProductPath(pathname) {
  const slug = productSlugOf(pathname);
  return Boolean(slug && NEW_PRODUCT_SLUGS.has(slug));
}

const productPaths = new Set(
  locs("product-sitemap.xml").filter((p) => p.startsWith("/product/")),
);
const categoryPaths = locs("product_cat-sitemap.xml");

/**
 * Nove kategorije iz config/featured-categories.ts.
 * Stari live kategoriji darila in znizano nimata svoje nove strani.
 */
const NEW_CATEGORY_SLUGS = new Set(
  quotedSlugs("config/featured-categories.ts").filter(
    (slug) => slug !== "darila" && slug !== "znizano",
  ),
);
const keptCategories = new Set(
  [...NEW_CATEGORY_SLUGS].map((slug) => `/product-category/${slug}/`),
);

const pairs = new Map();
const reasons = new Map();

function add(source, destination, reason) {
  const from = norm(source);
  const to = norm(destination.split("?")[0]);
  const query = destination.includes("?")
    ? destination.slice(destination.indexOf("?"))
    : "";
  const dest = `${to}${query}`;
  if (from === to) return;
  if (KEEP_PAGES.has(from)) return;
  if (isNewProductPath(from) && !PRODUCT_ALIAS[from]) return;
  if (keptCategories.has(from)) return;
  if (NEW_SITE.has(from)) return;
  pairs.set(from, dest);
  reasons.set(from, reason);
}

for (const p of locs("page-sitemap.xml")) {
  if (KEEP_PAGES.has(p)) continue;
  add(p, PAGE_DEST[p] ?? "/", PAGE_DEST[p] ? "stara stran" : "neznana stran");
}

for (const p of locs("post-sitemap.xml")) {
  add(p, "/nasveti/", p === "/blog/" ? "blog" : "stara objava");
}

for (const p of locs("e-landing-page-sitemap.xml")) {
  add(p, LANDING_DEST[p] ?? "/trgovina/", "landing");
}

for (const [from, to] of Object.entries(PRODUCT_ALIAS)) {
  add(from, to, "kanonični izdelek");
}

for (const p of productPaths) {
  if (isNewProductPath(p)) continue;
  add(p, "/trgovina/", "stari izdelek");
}

for (const p of categoryPaths) {
  const parts = p.split("/").filter(Boolean);
  const leaf = parts[parts.length - 1];
  const leafPath = `/product-category/${leaf}/`;
  if (NEW_CATEGORY_SLUGS.has(leaf) && p === leafPath) continue;
  if (NEW_CATEGORY_SLUGS.has(leaf)) {
    add(p, leafPath, "ugnezdena kategorija");
  } else {
    add(p, "/trgovina/", "stara kategorija");
  }
}

for (const p of locs("product_tag-sitemap.xml")) {
  add(p, "/trgovina/", "oznaka izdelka");
}

for (const p of locs("category-sitemap.xml")) add(p, "/nasveti/", "kategorija bloga");
for (const p of locs("post_tag-sitemap.xml")) add(p, "/nasveti/", "oznaka bloga");
for (const p of locs("author-sitemap.xml")) add(p, "/o-nas/", "avtor");

for (const [from, to] of Object.entries(LEGACY)) {
  add(from, to, "stari naslov");
}

const patterns = [
  { source: "/search/:query", destination: "/trgovina/", permanent: true },
  { source: "/search/:query/", destination: "/trgovina/", permanent: true },
  { source: "/my-account/:path*", destination: "/", permanent: true },
  { source: "/moj-racun/:path*", destination: "/", permanent: true },
  {
    source: "/checkout/order-received/:orderId",
    destination: "/narocilo-uspesno/?order=:orderId",
    permanent: true,
  },
  {
    source: "/checkout/order-received/:orderId/",
    destination: "/narocilo-uspesno/?order=:orderId",
    permanent: true,
  },
  { source: "/trgovina/page/:page", destination: "/trgovina/", permanent: true },
  { source: "/trgovina/page/:page/", destination: "/trgovina/", permanent: true },
  { source: "/blog/page/:page", destination: "/nasveti/", permanent: true },
  { source: "/blog/page/:page/", destination: "/nasveti/", permanent: true },
  {
    source: "/product-category/:slug/page/:page",
    destination: "/product-category/:slug/",
    permanent: true,
  },
  {
    source: "/product-category/:slug/page/:page/",
    destination: "/product-category/:slug/",
    permanent: true,
  },
  {
    source: "/product-category/:parent/:child/page/:page",
    destination: "/trgovina/",
    permanent: true,
  },
  {
    source: "/product-category/:parent/:child/page/:page/",
    destination: "/trgovina/",
    permanent: true,
  },
  { source: "/page/:page", destination: "/", permanent: true },
  { source: "/page/:page/", destination: "/", permanent: true },
];

const keptProductPaths = [...productPaths].filter(isNewProductPath);
const keptDestinations = new Set([
  ...NEW_SITE,
  ...keptProductPaths,
  ...keptCategories,
]);

const redirects = [];
for (const [source, destination] of [...pairs.entries()].sort((a, b) =>
  a[0].localeCompare(b[0], "sl"),
)) {
  const pathOnly = destination.split("?")[0];
  if (!keptDestinations.has(pathOnly)) {
    throw new Error(`Cilj ni stran nove trgovine: ${source} → ${destination}`);
  }
  if (pairs.has(pathOnly)) {
    throw new Error(`Veriga redirectov: ${source} → ${destination}`);
  }
  redirects.push({ source, destination, permanent: true });
  const noSlash = source.replace(/\/$/, "");
  if (noSlash && noSlash !== source) {
    redirects.push({ source: noSlash, destination, permanent: true });
  }
}

const expect = new Map([
  ["/cart/", "/kosarica/"],
  ["/blog/", "/nasveti/"],
  ["/shop/", "/trgovina/"],
  ["/gel-kapa-za-migreno/", "/product/gel-kapa-za-migreno/"],
  ["/product/super-gel-kapa-za-migreno/", "/product/gel-kapa-za-migreno/"],
  ["/product/otroski-digitalni-fotoaparat/", "/trgovina/"],
  ["/product/zacasni-tattoo-za-moske-in-zenske/", "/trgovina/"],
  ["/product/nano-zobna-scetka/", "/trgovina/"],
  ["/product/super-cistilec-kozarcev/", "/trgovina/"],
  ["/product/silikonska-stampiljka-za-nohte/", "/trgovina/"],
  ["/product/vaza-spira/", "/trgovina/"],
  ["/product/vaza-eclipse/", "/trgovina/"],
  ["/product/vaza-aria/", "/trgovina/"],
  ["/product/vaza-linea/", "/trgovina/"],
  ["/product-category/znizano/", "/trgovina/"],
  ["/product-category/darila/", "/trgovina/"],
  ["/product-category/vse-za-dom/vaza/", "/trgovina/"],
  ["/product-category/bolecine-vratu/", "/product/magnetni-pas-za-vrat/"],
]);
for (const [source, destination] of expect) {
  if (pairs.get(source) !== destination) {
    throw new Error(`Pričakovan redirect ${source} → ${destination}, dobil ${pairs.get(source)}`);
  }
}
for (const kept of [
  "/product/gel-kapa-za-migreno/",
  "/product/terapevtska-zapestnica-z-energijo/",
  "/product/magnetni-pas-za-vrat/",
  "/trgovina/",
  "/kosarica/",
]) {
  if (pairs.has(kept)) throw new Error(`Ta naslov mora ostati: ${kept}`);
}

const sources = new Set(redirects.map((r) => r.source));
for (const pattern of patterns) {
  if (sources.has(pattern.source)) {
    throw new Error(`Podvojen vzorec: ${pattern.source}`);
  }
  redirects.push(pattern);
}

const out = `// Auto-generated from live magushop.si sitemaps – do not edit by hand
// Regenerate: node scripts/generate-redirects.mjs
export const generatedRedirects = ${JSON.stringify(redirects, null, 2)} as const;
`;
fs.writeFileSync(path.join(root, "config", "redirects.generated.ts"), out);

function loadJson(name) {
  const file = path.join(liveDir, name);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function destFor(pathname) {
  const p = norm(pathname);
  return pairs.get(p) ?? (keptDestinations.has(p) ? p : null);
}

let idMap = {};
const pages = loadJson("wp-pages.json");
const posts = loadJson("wp-posts.json");
const products = loadJson("store-products.json");
if (pages && posts && products) {
  for (const row of [...pages, ...posts]) {
    const dest = destFor(new URL(row.link).pathname);
    if (dest) idMap[String(row.id)] = dest.split("?")[0];
  }
  for (const row of products) {
    const dest = destFor(new URL(row.permalink).pathname);
    if (dest) idMap[String(row.id)] = dest.split("?")[0];
  }
} else if (fs.existsSync(path.join(liveDir, "wp-ids.json"))) {
  const previous = JSON.parse(
    fs.readFileSync(path.join(liveDir, "wp-ids.json"), "utf8"),
  );
  for (const [id, dest] of Object.entries(previous)) {
    const current = destFor(dest);
    idMap[id] = (current ?? "/trgovina/").split("?")[0];
  }
}

fs.writeFileSync(
  path.join(liveDir, "wp-ids.json"),
  JSON.stringify(idMap, null, 2),
);

const idFile = `// Auto-generated from live magushop.si – do not edit by hand
// Regenerate: node scripts/generate-redirects.mjs
export const legacyWpIds: Record<string, string> = ${JSON.stringify(idMap, null, 2)};
`;
fs.writeFileSync(path.join(root, "config", "legacy-wp-ids.ts"), idFile);

const exact = [...pairs.entries()].sort((a, b) => a[0].localeCompare(b[0], "sl"));
const csv = [
  "source,destination,reason",
  ...exact.map(([source, destination]) => {
    const reason = (reasons.get(source) ?? "").replaceAll(",", " ");
    return `${source},${destination},${reason}`;
  }),
].join("\n");
fs.writeFileSync(path.join(root, "data", "seo-redirects.csv"), `${csv}\n`);

const byReason = {};
for (const reason of reasons.values()) {
  byReason[reason] = (byReason[reason] ?? 0) + 1;
}

fs.writeFileSync(
  path.join(root, "data", "sitemap-audit.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      keptPages: [...KEEP_PAGES].sort(),
      keptProducts: [...productPaths].filter(isNewProductPath).sort(),
      keptCategories: [...keptCategories].sort(),
      redirectCount: pairs.size,
      patternCount: patterns.length,
      legacyIdCount: Object.keys(idMap).length,
      byReason,
    },
    null,
    2,
  ),
);

console.log(
  `Redirecti: ${pairs.size} poti + ${patterns.length} vzorcev, ${Object.keys(idMap).length} WP id. Nove kategorije: ${keptCategories.size}, izdelki z lastno stranjo: ${keptProductPaths.length}.`,
);
