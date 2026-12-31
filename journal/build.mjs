// Makes /words/ and a page per week from the text files in journal/posts (see README.txt).
// Usage: node journal/build.mjs [posts folder] [site folder]
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const posts = process.argv[2] || join(here, "posts");
const root = process.argv[3] || join(here, "..");
const SITE = "https://www.steve2day.com";
const css = readFileSync(join(root, "index.html"), "utf8").match(/styles\.css\?v=\w+/)[0];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paras = (s, br) => s.trim().split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/\n/g, br)}</p>`).join("");

const entries = readdirSync(posts).filter((f) => f.endsWith(".txt")).sort().reverse().map((f, i, all) => {
  const m = f.match(/^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.txt$/);
  if (!m || isNaN(new Date(m[1]))) throw new Error("File name should look like 2027-01-03-short-name.txt: " + f);
  const [head, ...rest] = readFileSync(join(posts, f), "utf8").replace(/\r/g, "").trim().split(/\n\s*\n/);
  const get = (k) => head.match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1].trim();
  const [poem, story] = rest.join("\n\n").split(/^---$/m);
  if (!get("title") || !poem?.trim()) throw new Error("Title or poem is missing in " + f);
  const d = new Date(m[1]);
  const lines = poem.trim().split("\n").filter((l) => l.trim());
  const home = [get("home1")?.split(" / ") || lines.slice(0, 2), get("home2")?.split(" / ") || lines.slice(2).slice(-2)];
  return { home, slug: m[2], iso: m[1], title: get("title"), lang: get("lang") || "en", poem, story,
    first: poem.trim().split("\n")[0], week: `Week ${all.length - i}`,
    date: d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) };
});
if (new Set(entries.map((e) => e.slug)).size < entries.length) throw new Error("Two files have the same short name");

const page = (path, title, desc, body) => {
  const url = `${SITE}${path}`;
  mkdirSync(join(root, path), { recursive: true });
  writeFileSync(join(root, path, "index.html"), `<!DOCTYPE html>
<!-- Made by journal/build.mjs. Don't edit: change the text files in journal/posts -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | Steve 2day</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${esc(title)} | Steve 2day">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}/Media/site/steve2day-hero.jpg">
  <link rel="icon" href="/Media/site/Logo-S2D-Dark-Blue-150x150.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;900&family=Roboto+Mono:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/${css}">
</head>
<body class="words-page">
  <header class="site-header is-scrolled">
    <div class="header-inner">
      <a class="logo" href="/" aria-label="Steve 2day, home"><img src="/Media/site/Logo-S2D-Dark-Blue-120.webp" alt="" width="60" height="60"></a>
      ${path === "/words/" ? '<a class="back" href="/"><span aria-hidden="true">←</span> Back to the site</a>' : '<a class="back" href="/words/"><span aria-hidden="true">←</span> All words</a>'}
    </div>
  </header>

  <main class="writing">
${body}
  </main>

  <footer class="site-footer"><p class="footer-copy">&copy; Beats &amp; Stories ${new Date().getFullYear()}</p></footer>
</body>
</html>
`);
};

const meta = (e) => `<p class="entry-meta">${e.week} · <time datetime="${e.iso}">${e.date}</time></p>`;
const text = (e) => `<div lang="${e.lang}"><div class="entry-text verse">${paras(e.poem, "<br>")}</div>${e.story?.trim() ? `<div class="entry-text">${paras(e.story, " ")}</div>` : ""}</div>`;

const [latest, ...older] = entries;
page("/words/", "Words", "Steve 2day's weekly journal: raw verses, and the journey behind them.", `    <h1>Words</h1>
    <p class="writing-intro">My weekly journal. Raw verses, and the journey behind them.${latest ? "" : " The first one is coming soon."}</p>
${latest ? `    <article class="entry">
      ${meta(latest)}
      <h2><a href="/words/${latest.slug}/" lang="${latest.lang}">${esc(latest.title)}</a></h2>
      ${text(latest)}
    </article>` : ""}
${older.length ? `    <section class="earlier" aria-labelledby="earlier">
      <h2 id="earlier">Earlier weeks</h2>
      <ul>
${older.map((e) => `        <li><a href="/words/${e.slug}/">${meta(e)}<h3 lang="${e.lang}">${esc(e.title)}</h3><p class="earlier-line" lang="${e.lang}">${esc(e.first)}</p></a></li>`).join("\n")}
      </ul>
    </section>` : ""}`);

entries.forEach((e, i) => {
  const next = entries[i - 1], prev = entries[i + 1];
  page(`/words/${e.slug}/`, e.title, e.first, `    <article class="entry-page">
      ${meta(e)}
      <h1 lang="${e.lang}">${esc(e.title)}</h1>
      ${text(e)}
    </article>
    <nav class="weeks" aria-label="Other weeks">
      ${prev ? `<a href="/words/${prev.slug}/"><span aria-hidden="true">←</span> Week before</a>` : "<span></span>"}
      ${next ? `<a href="/words/${next.slug}/">Week after <span aria-hidden="true">→</span></a>` : ""}
    </nav>`);
});
// The homepage: two parts of the newest poem, or the two fixed lines while there is no poem (or it is very short).
const red = (l) => esc(l.trim()).replace(/\*([^*]+)\*/g, '<span class="quote-key">$1</span>');
const fixed = ['I <span class="quote-key">create</span> to find out.', 'Still making. Still <span class="quote-key">learning</span>.'];
let home = readFileSync(join(root, "index.html"), "utf8"), spot = 0;
home = home.replace(/<a class="quote-link"[\s\S]*?<\/a>/g, () => {
  const n = spot++, part = latest?.home[n];
  const own = part?.length;
  return `<a class="quote-link" href="/words/${own ? latest.slug + "/" : ""}">
          ${own ? `<p class="quote-text" data-poem lang="${latest.lang}">${part.map(red).join("<br>")}</p>` : `<p class="quote-text">${fixed[n]}</p>`}
          <span class="quote-more">${own ? "Read it all" : "Read my words"} <span aria-hidden="true">→</span></span>
        </a>`;
});
if (spot !== 2) throw new Error("Expected 2 quote spots in index.html, found " + spot);
writeFileSync(join(root, "index.html"), home);
console.log(`Made the journal with ${entries.length} week(s).`);
