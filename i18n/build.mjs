// Makes /nl/ /de/ /es/ /fr/ /it/ (ACTIVE in translations.mjs) from the English index.html.
// Run after every change to index.html:  node i18n/build.mjs
// Text without a translation stays English and is listed, so nothing breaks.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { ORDER, ACTIVE, TEXT, HTML, SCRIPT, MONTHS, HOUR, SAME } from "./translations.mjs";

const root = new URL("../", import.meta.url);
const source = readFileSync(new URL("index.html", root), "utf8");
const SITE = "https://www.steve2day.com/";
const HTML_LANG = { pt: "pt-PT" };
const OG = { nl: "nl_NL", de: "de_DE", es: "es_ES", pt: "pt_PT", it: "it_IT", fr: "fr_FR", pl: "pl_PL" };
const EN_MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const missing = new Set();
const swap = (s, from, to) => {
  if (!s.includes(from)) throw new Error("Not found in index.html: " + from);
  return s.replaceAll(from, () => to);
};

for (const [n, lang] of ORDER.entries()) {
  if (!ACTIVE.includes(lang)) continue;
  const has = (o, k) => Object.hasOwn(o, k);
  const translate = (s) => {
    if (has(TEXT, s)) return TEXT[s][n];
    if (has(SCRIPT, s)) return SCRIPT[s][n];
    if (SAME.test(s)) return s;
    let m;
    if ((m = s.match(/^(\d+) ([A-Z][a-z]{2}) (\d{4})$/)) && EN_MONTHS.includes(m[2]))
      return `${m[1]}${lang === "de" ? "." : ""} ${MONTHS[lang].split(" ")[EN_MONTHS.indexOf(m[2])]} ${m[3]}`;
    if ((m = s.match(/^(\d+) hr (\d+) min$/))) return `${m[1]} ${HOUR[lang]} ${m[2]} min`;
    for (const p of ["Play ", "Pause ", "Cover of "]) if (s.startsWith(p)) return SCRIPT[p][n] + translate(s.slice(p.length));
    if (s.includes(" · ")) return s.split(" · ").map(translate).join(" · ");
    if ((m = s.match(/^(Give Me Some Claps|Ocean Breath|City Skyline), (.+)$/))) return m[1] + ", " + translate(m[2]);
    missing.add(s);
    return s;
  };
  const keepSpace = (s) => s.replace(/^(\s*)([\s\S]*?)(\s*)$/, (_, a, t, b) => a + (t ? translate(t) : "") + b);

  let page = source;
  // lines from the newest poem (journal/build.mjs) stay in the language they were written in
  page = page.replace(/<p class="quote-text" data-poem[\s\S]*?<\/p>/g, (p) => `<!--keep-->${p}<!--/keep-->`);
  for (const [en, tr] of Object.entries(HTML)) if (page.includes(en) || !(en.includes("quote-key") && page.includes("data-poem"))) page = swap(page, en, `<!--keep-->${tr[n]}<!--/keep-->`);

  // comments, scripts and kept pieces pass through; text and readable attributes are translated
  page = page.replace(/<!--keep-->([\s\S]*?)<!--\/keep-->|<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<[^>]+>|[^<]+/g, (tok, kept) => {
    if (kept !== undefined) return kept;
    if (tok.startsWith("<!--")) return "";
    if (tok.startsWith("<script")) return tok;
    if (!tok.startsWith("<")) return tok.trim() ? keepSpace(tok) : tok;
    if (tok.startsWith("<meta")) {
      return /(name|property)="(description|og:title|og:description|og:image:alt|twitter:title|twitter:description)"/.test(tok)
        ? tok.replace(/content="([^"]*)"/, (_, v) => `content="${translate(v)}"`) : tok;
    }
    return tok.replace(/ (aria-label|alt|placeholder|data-embed-title)="([^"]+)"/g, (_, a, v) => ` ${a}="${translate(v)}"`);
  });

  const url = `${SITE}${lang}/`;
  const desc = Object.keys(TEXT).find((k) => k.startsWith("Steve 2day is where") && k.includes("Groove that moves"));
  page = swap(page, '<html lang="en">', `<html lang="${HTML_LANG[lang] || lang}">`);
  page = swap(page, `<link rel="canonical" href="${SITE}">`, `<link rel="canonical" href="${url}">`);
  page = swap(page, `property="og:url" content="${SITE}"`, `property="og:url" content="${url}"`);
  page = swap(page, 'property="og:locale" content="en_US"', `property="og:locale" content="${OG[lang]}"`);
  page = swap(page, `"description": "${desc}"`, `"description": "${TEXT[desc][n]}"`);
  page = page.replace(/flag-en(\.svg"[^>]*><span data-lang-now>)EN/, `flag-${lang}$1${lang.toUpperCase()}`);
  page = swap(page, ' aria-current="page"', "");
  page = swap(page, `<a href="/${lang}/"`, `<a href="/${lang}/" aria-current="page"`);
  // the page sits one folder deeper, so files are fetched from the top of the site
  page = page.replace(/(["'])(Media\/|styles\.css|main\.js)/g, "$1/$2");
  const words = Object.fromEntries(Object.entries(SCRIPT).map(([k, v]) => [k, v[n]]));
  page = swap(page, '  <script src="/main.js', `  <script>window.S2D_TEXT = ${JSON.stringify(words)};</script>\n  <script src="/main.js`);
  page = page.replace(/\n(\s*\n)+/g, "\n\n")
    .replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- Made by i18n/build.mjs. Don't edit: change index.html or i18n/translations.mjs -->");

  mkdirSync(new URL(`${lang}/`, root), { recursive: true });
  writeFileSync(new URL(`${lang}/index.html`, root), page);
}

const langs = ["en", ...ACTIVE];
const loc = (l) => (l === "en" ? SITE : `${SITE}${l}/`);
const today = new Date().toISOString().slice(0, 10);
writeFileSync(new URL("sitemap.xml", root), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${langs.map((l) => `  <url>
    <loc>${loc(l)}</loc>
    <lastmod>${today}</lastmod>
${langs.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${loc(a)}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}"/>
  </url>`).join("\n")}
${["", ...readdirSync(new URL("journal/posts/", root)).filter((f) => f.endsWith(".txt")).map((f) => f.slice(11, -4) + "/")].map((p) => `  <url>
    <loc>${SITE}words/${p}</loc>
    <lastmod>${today}</lastmod>
  </url>`).join("\n")}
</urlset>
`);

console.log(`Made ${ACTIVE.length} pages.`);
if (missing.size) console.log("Still English (add to i18n/translations.mjs):\n- " + [...missing].join("\n- "));
