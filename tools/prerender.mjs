// Prerenders the site to static HTML so search engines and link previews see real content.
// Run after any change to data.js or app.js:   node tools/prerender.mjs
// Writes: index.html, <pg-id>/index.html for each PG, sitemap.xml, robots.txt.
// No dependencies. Uses the same render functions as the browser (homeHTML / pgHTML in app.js).
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://gharhospitality.in";
const DEFAULT_IMAGE = "Images/Vistara/OutsideView.jpeg"; // until a logo / Vardan photo arrives

// Minimal browser stub: app.js only touches the DOM inside its bind* functions, which are not run here.
const noop = () => {};
const ctx = vm.createContext({
  __PRERENDER__: true,
  document: { documentElement: { classList: { add: noop } }, addEventListener: noop, body: { dataset: {} } },
  location: { hostname: "gharhospitality.in", search: "", href: SITE + "/" },
  URLSearchParams,
  console,
});
for (const f of ["data.js", "app.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
const get = (expr) => vm.runInContext(expr, ctx);
const FIRM = get("FIRM"), PGS = get("PGS"), FACILITIES = get("FACILITIES");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const abs = (p) => SITE + encodeURI(p.startsWith("/") ? p : "/" + p);
const tel = FIRM.phone.replace(/[^\d+]/g, "");
const ORG_ID = `${SITE}/#org`;
const sameAs = [FIRM.instagram, FIRM.facebook].filter(Boolean);

const pgTitle = (pg) => pg.seoTitle ||
  `${/\bPG\b/.test(pg.name) ? pg.name : pg.name + " PG"} ${pg.area === "Adajan" ? "in Adajan" : "near " + pg.area}, Surat | ${FIRM.name}`;
const pgDesc = (pg) => pg.seoDescription || `${pg.pitch} Call or WhatsApp ${FIRM.name} for room options.`;
const street = (pg) => (pg.address || pg.locality || pg.area).replace(/,?\s*Surat\b.*$/i, "");

function jsonLd(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj, null, 2).replace(/</g, "\\u003c")}</script>`;
}

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: FIRM.name,
  url: SITE + "/",
  description: FIRM.intro,
  telephone: tel,
  ...(FIRM.email && { email: FIRM.email }),
  ...(FIRM.logo && { logo: abs(FIRM.logo) }),
  image: abs(DEFAULT_IMAGE),
  address: { "@type": "PostalAddress", addressLocality: "Surat", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: { "@type": "City", name: "Surat" },
  ...(sameAs.length && { sameAs }),
  contactPoint: { "@type": "ContactPoint", telephone: tel, contactType: "customer service", areaServed: "IN", availableLanguage: ["en", "hi", "gu"] },
  subOrganization: PGS.map((p) => ({ "@id": `${SITE}/${p.id}/#place` })),
};
const website = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE}/#website`, name: FIRM.name, url: SITE + "/", publisher: { "@id": ORG_ID }, inLanguage: "en-IN" };

function lodging(pg) {
  const url = `${SITE}/${pg.id}/`;
  const images = pg.photos.map(abs);
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${url}#place`,
    name: pg.name,
    url,
    description: pg.pitch,
    ...(pg.photos.length && { image: images }),
    telephone: (pg.phone || FIRM.phone).replace(/[^\d+]/g, ""),
    address: { "@type": "PostalAddress", streetAddress: street(pg), addressLocality: "Surat", addressRegion: "Gujarat", addressCountry: "IN" },
    ...(pg.mapQuery && { hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pg.mapQuery)}` }),
    amenityFeature: pg.facilities.filter((k) => FACILITIES[k]).map((k) => ({ "@type": "LocationFeatureSpecification", name: FACILITIES[k].label, value: true })),
    parentOrganization: { "@id": ORG_ID },
    ...(pg.reviews && { sameAs: [pg.reviews] }),
  };
}
const crumbs = (pg) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: FIRM.name, item: SITE + "/" },
    { "@type": "ListItem", position: 2, name: pg.name, item: `${SITE}/${pg.id}/` },
  ],
});

function page({ urlPath, title, desc, image, imageAlt, ld, bodyAttrs, body }) {
  const url = SITE + urlPath;
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0E1013">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(FIRM.name)}">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs(image)}">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
${ld.map(jsonLd).join("\n")}
</head>
<!-- Generated by tools/prerender.mjs from data.js. Edit data.js, then run: node tools/prerender.mjs -->
<body ${bodyAttrs} data-prerendered>
${body.trim()}
<script src="/data.js"></script>
<script src="/app.js"></script>
</body>
</html>
`;
}

const write = (rel, text) => {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text);
  console.log("wrote", rel);
};

write("index.html", page({
  urlPath: "/",
  title: `PG in Surat for Students & Working Professionals | ${FIRM.name}`,
  desc: `${PGS.length} safe, comfortable PGs in Adajan, Surat for students and working professionals, including a girls-only PG. Call or WhatsApp ${FIRM.name} for room options.`,
  image: DEFAULT_IMAGE,
  imageAlt: `${FIRM.name} PG building in Surat`,
  ld: [org, website],
  bodyAttrs: 'data-page="index"',
  body: get("homeHTML()"),
}));

for (const pg of PGS) {
  write(`${pg.id}/index.html`, page({
    urlPath: `/${pg.id}/`,
    title: pgTitle(pg),
    desc: pgDesc(pg),
    image: pg.photos[0] || DEFAULT_IMAGE,
    imageAlt: pg.photos[0] ? `${pg.name} building` : `${FIRM.name} PG in Surat`,
    ld: [lodging(pg), crumbs(pg)],
    bodyAttrs: `data-page="pg" data-pg="${esc(pg.id)}"`,
    body: get(`pgHTML(PGS.find((p) => p.id === ${JSON.stringify(pg.id)}))`),
  }));
}

const today = new Date().toISOString().slice(0, 10);
const urls = ["/", ...PGS.map((p) => `/${p.id}/`)];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);

write("robots.txt", `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
