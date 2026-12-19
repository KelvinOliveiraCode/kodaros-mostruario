/* Validador do mostruário Kodaros (100 landing pages).
   Uso:
     node tools/validate.mjs                -> valida as 100 paginas e o hub
     node tools/validate.mjs slug1 slug2    -> valida apenas os slugs informados */

import { readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const sandbox = {};
new Function("window", readFileSync(join(root, "assets/data/sites.js"), "utf8"))(sandbox);
const SITES = sandbox.KODAROS_SITES;

const only = process.argv.slice(2);
const targets = only.length ? SITES.filter((s) => only.includes(s.slug)) : SITES;

if (only.length) {
  const missing = only.filter((s) => !SITES.some((x) => x.slug === s));
  if (missing.length) console.error("slug fora do manifesto: " + missing.join(", "));
}

const BANNED_PHRASES = [
  "solução completa", "soluções completas", "experiência única", "experiências únicas",
  "transforme sua", "transforme seu", "elevate", "revolucionário", "revolucionária",
  "inovador", "inovadora", "sonho de", "seu sonho", "nossa paixão", "paixão por",
  "dedicação total", "jornada", "sejam bem-vindos", "bem-vindo ao futuro",
  "líder de mercado", "estado da arte", "sinergia", "disruptivo", "game changer",
  "eleve seu", "leve seu negócio", "próximo nível", "unlock", "empower",
  "no mundo de hoje", "nos dias de hoje", "cada vez mais", "não é apenas"
];

const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;
const PURE_BW = /#(?:000000|000|ffffff|fff)\b/i;

const problems = [];
function fail(slug, rule, detail) {
  problems.push({ slug, rule, detail });
}

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function rootBlock(css) {
  const m = css.match(/:root\s*\{([\s\S]*?)\}/);
  return m ? m[1] : "";
}

function token(block, name) {
  const m = block.match(new RegExp("--" + name + "\\s*:\\s*([^;]+);"));
  return m ? m[1].trim() : null;
}

function normHex(v) {
  if (!v) return null;
  const m = v.trim().match(/^#([0-9a-f]{6})$/i);
  return m ? "#" + m[1].toLowerCase() : null;
}

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
}

if (!only.length) {
  if (SITES.length !== 100) {
    fail("manifesto", "contagem", `${SITES.length} sites (esperado 100)`);
  }

  const hubHtml = readFileSync(join(root, "index.html"), "utf8");
  const hubCss = stripComments(readFileSync(join(root, "assets/css/hub.css"), "utf8"));
  const kitCss = stripComments(readFileSync(join(root, "assets/css/kit.css"), "utf8"));
  const hubText = visibleText(hubHtml);

  if (hubHtml.includes('id="boot"') || hubCss.includes(".boot")) {
    fail("hub", "slop", "boot splash ainda presente");
  }
  if (/[\u2014\u2013]/.test(hubText) || /\s-\s/.test(hubText)) {
    fail("hub", "texto", "travessão ou hífen de pausa no HTML");
  }
  if (/font-style\s*:\s*italic/i.test(hubCss) || /font-style\s*:\s*italic/i.test(kitCss)) {
    fail("hub", "estilo", "font-style: italic no CSS compartilhado");
  }
  if (PURE_BW.test(hubCss) || PURE_BW.test(kitCss)) {
    fail("hub", "estilo", "#000/#fff puro no CSS compartilhado");
  }
  if (!hubHtml.includes('id="viewer-stage"') || !hubHtml.includes('data-mode="mobile"')) {
    fail("hub", "viewer", "sem alternância desktop/mobile no viewer");
  }
  if (!hubHtml.includes("IBM+Plex+Mono") || !hubHtml.includes("IBM+Plex+Sans")) {
    fail("hub", "fonte", "hub não carrega IBM Plex Mono/Sans");
  }
  if (!hubHtml.includes("topnav-bar")) {
    fail("hub", "header", "hub sem barra flutuante .topnav-bar");
  }
  if (/Instrument\s+Serif|#070709|#d4af6a/i.test(hubHtml + hubCss + kitCss)) {
    fail("hub", "identidade", "resquício da identidade antiga (Instrument Serif / #070709 / #d4af6a)");
  }
  if (!/#15161a/i.test(kitCss) || !/#202329/i.test(kitCss) || !/#f2f2f0/i.test(kitCss)) {
    fail("hub", "identidade", "kit.css sem tokens oficiais #15161a/#202329/#f2f2f0");
  }
  if (!hubHtml.includes("assets/img/editorial/hub-hero.jpg") || !existsSync(join(root, "assets/img/editorial/hub-hero.jpg"))) {
    fail("hub", "imagem", "hub sem imagem editorial hub-hero.jpg");
  }
  for (const p of BANNED_PHRASES) {
    if (hubText.toLowerCase().includes(p)) fail("hub", "texto", `frase banida: "${p}"`);
  }
}

const seenMarks = new Set();
const seenPalKeys = new Set();

for (const site of targets) {
  const dir = join(root, "sites", site.slug);
  const htmlPath = join(dir, "index.html");
  const cssPath = join(dir, "style.css");
  const markPath = join(dir, "mark.svg");
  const heroPath = join(dir, "hero.jpg");

  if (!existsSync(htmlPath)) { fail(site.slug, "arquivo", "falta index.html"); continue; }
  if (!existsSync(cssPath)) { fail(site.slug, "arquivo", "falta style.css"); continue; }
  if (!existsSync(markPath)) fail(site.slug, "svg", "falta mark.svg exclusivo");
  else {
    const svg = readFileSync(markPath, "utf8");
    if (seenMarks.has(svg)) fail(site.slug, "svg", "mark.svg duplicado com outro subsite");
    seenMarks.add(svg);
  }
  if (!existsSync(heroPath)) fail(site.slug, "imagem", "falta hero.jpg exclusivo");

  const coverRel = site.cover || `assets/covers/${site.slug}.jpg`;
  if (!existsSync(join(root, coverRel))) fail(site.slug, "capa", `falta screenshot de prévia: ${coverRel}`);

  const palKey = `${site.pal.bg}|${site.pal.acc}|${site.pal.acc2}`;
  if (seenPalKeys.has(palKey)) fail(site.slug, "paleta", "paleta idêntica a outro subsite");
  seenPalKeys.add(palKey);

  const html = readFileSync(htmlPath, "utf8");
  const css = stripComments(readFileSync(cssPath, "utf8"));
  const text = visibleText(html);

  if (!html.includes("demo-chip")) fail(site.slug, "aviso", "sem .demo-chip");
  if (!html.includes("demo-notice")) fail(site.slug, "aviso", "sem .demo-notice");
  if (!/href="\.\.\/\.\.\/index\.html"/.test(html)) fail(site.slug, "aviso", "demo-chip não aponta para ../../index.html");
  if (!css.includes(".demo-notice")) fail(site.slug, "aviso", ".demo-notice sem estilo");

  if (!/lang="pt-BR"/.test(html)) fail(site.slug, "html", "sem lang=pt-BR");
  if (!/data-mode="(light|dark)"/.test(html)) fail(site.slug, "tema", "sem data-mode light/dark");
  if (!/data-style="[a-z]+"/.test(html)) fail(site.slug, "estilo", "sem data-style único");
  if (!/<meta name="viewport"/.test(html)) fail(site.slug, "mobile", "sem meta viewport");
  if (!/<meta name="description"/.test(html)) fail(site.slug, "html", "sem meta description");
  if (!/skip-link/.test(html)) fail(site.slug, "a11y", "sem skip-link");
  if (!/kit\.css/.test(html)) fail(site.slug, "html", "não linka kit.css");
  if (!/site\.js/.test(html)) fail(site.slug, "js", "não linka site.js");
  if (!/nav-toggle/.test(html) || !/mobile-drawer/.test(html)) fail(site.slug, "mobile", "sem menu mobile");
  if (!/site-header__bar/.test(html)) fail(site.slug, "header", "sem barra .site-header__bar");
  if (!/fonts\.googleapis\.com\/css2\?/.test(html)) fail(site.slug, "fonte", "sem link do Google Fonts");
  if (!/<form[^>]+demo-form/.test(html)) fail(site.slug, "ux", "sem formulário funcional");

  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(site.slug, "html", `${h1} h1 (esperado 1)`);

  const cssBody = css.replace(/:root\s*\{[\s\S]*?\}/g, "");
  if (/font-style\s*:\s*italic/i.test(css)) fail(site.slug, "estilo", "font-style: italic");
  if (/<i[\s>]/i.test(html)) fail(site.slug, "estilo", "tag <i>");
  if (EMOJI.test(html)) fail(site.slug, "estilo", "emoji no HTML");
  if (PURE_BW.test(cssBody)) fail(site.slug, "estilo", "#000/#fff puro fora do :root");
  if (/linear-gradient\([^)]*(purple|#7c3aed|#8b5cf6|#6366f1)/i.test(cssBody)) fail(site.slug, "estilo", "gradiente roxo");
  if (/hero\.svg|work-\d+\.svg/.test(html)) fail(site.slug, "slop", "SVG antigo referenciado");

  if (/[\u2014\u2013]/.test(text)) fail(site.slug, "texto", "travessão detectado");
  if (/\s-\s/.test(text)) fail(site.slug, "texto", "hífen solto detectado");
  if (/\/\//.test(text)) fail(site.slug, "texto", "prefixo // detectado");

  const lowText = text.toLowerCase();
  for (const p of BANNED_PHRASES) {
    if (lowText.includes(p)) fail(site.slug, "texto", `frase banida: "${p}"`);
  }

  const block = rootBlock(css);
  if (!block) fail(site.slug, "token", "sem bloco :root");

  const palMap = { bg: "bg", sfc: "surface", ink: "fg", acc: "accent", acc2: "accent-2" };
  for (const [key, name] of Object.entries(palMap)) {
    const want = normHex(site.pal[key]);
    const got = normHex(token(block, "k-" + name));
    if (!got) fail(site.slug, "token", `--k-${name} ausente ou inválido`);
    else if (want && got !== want) fail(site.slug, "token", `--k-${name}=${got} (manifesto: ${want})`);
  }
  if (!normHex(token(block, "k-ink"))) {
    fail(site.slug, "token", "--k-ink (cor de texto dos botões) ausente ou inválido");
  }
  for (const fam of ["display", "body", "mono"]) {
    const got = token(block, "k-font-" + fam);
    const want = site.fonts[fam];
    if (!got) fail(site.slug, "token", `--k-font-${fam} ausente`);
    else if (!got.toLowerCase().includes(want.toLowerCase())) {
      fail(site.slug, "token", `--k-font-${fam} não usa "${want}"`);
    }
  }

  const refs = [
    ...html.matchAll(/(?:src|href)="([^"#:]+\.(?:svg|css|js|png|jpg|webp))"/g)
  ].map((m) => m[1]);

  for (const ref of refs) {
    if (ref.startsWith("http") || ref.startsWith("data:") || ref.startsWith("mailto:") || ref.startsWith("tel:")) continue;
    const target = ref.startsWith("/") ? join(root, ref) : resolve(dir, ref);
    if (!existsSync(target)) fail(site.slug, "referência", `não existe: ${ref}`);
  }

  if (/<iframe/i.test(html)) fail(site.slug, "html", "iframe na página");
}

if (!problems.length) {
  console.log(`${targets.length} página(s) OK`);
  process.exit(0);
}

for (const p of problems) console.log(`${p.slug}  [${p.rule}]  ${p.detail}`);
console.log(`\n${problems.length} problema(s) em ${new Set(problems.map((p) => p.slug)).size} página(s)`);
process.exit(1);
