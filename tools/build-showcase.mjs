// Gerador deterministico do mostruario Kodaros (100 paginas).
// Cada subsite recebe identidade visual propria:
//  - paleta exclusiva (clara ou escura, zero duplicatas)
//  - par tipografico proprio (Google Fonts)
//  - estilo de interface proprio (8 linguagens visuais)
//  - ordem de secoes e textos adaptados ao nicho real
//  - marca vetorial unica sites/<slug>/mark.svg
//  - fotografia propria sites/<slug>/hero.jpg

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SITES_PART_1 } from "./data/sites-part1.mjs";
import { SITES_PART_2 } from "./data/sites-part2.mjs";
import { buildSiteTheme, googleFontsUrl } from "./themes.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ALL_SITES = [...SITES_PART_1, ...SITES_PART_2];

console.log(`Total carregado: ${ALL_SITES.length} (parte 1: ${SITES_PART_1.length}, parte 2: ${SITES_PART_2.length})`);

const slugs = new Set();
const dupes = [];
for (const s of ALL_SITES) {
  if (slugs.has(s.slug)) dupes.push(s.slug);
  slugs.add(s.slug);
}
if (dupes.length) {
  console.error("Slugs duplicados:", dupes);
  process.exit(1);
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initials(name) {
  const parts = String(name)
    .replace(/^(Dr\.|Dra\.|Prof\.|Eng\.|Cont\.|Fga\.|Psic\.|Chef|Cap\.|Mestre)\s+/i, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return "KD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function uniqueGroups(items) {
  const seen = [];
  for (const it of items) {
    if (!seen.includes(it.group)) seen.push(it.group);
  }
  return seen;
}

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Gera uma marca vetorial geometrica unica e minimalista para cada subsite
function buildMarkSvg(site, theme, index) {
  const h = hashStr(site.slug);
  const { bg, fg, acc, acc2, ink } = theme.pal;
  const rx = [2, 6, 10, 18][index % 4];
  const variant = index % 10;
  const cx = 18;
  const cy = 18;
  const rot = [0, 45, 90, 180, 270][(h >> 3) % 5];
  const dotX = 11 + ((h >> 5) % 15);
  const dotY = 11 + ((h >> 7) % 15);
  const barW = 10 + ((h >> 9) % 9);

  let glyph = "";
  switch (variant) {
    case 0: // Duas barras arquitetonicas + ponto de acento
      glyph = `<rect x="9" y="10" width="${barW}" height="4" rx="1" fill="${ink}"/>` +
              `<rect x="9" y="17" width="18" height="4" rx="1" fill="${ink}" opacity="0.72"/>` +
              `<circle cx="${Math.min(26, 12 + barW)}" cy="25" r="2.6" fill="${acc2}"/>`;
      break;
    case 1: // Arco / portal minimalista
      glyph = `<path d="M10 26V17a8 8 0 0 1 16 0v9" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>` +
              `<circle cx="${cx}" cy="${16 + (h % 4)}" r="2.6" fill="${ink}"/>`;
      break;
    case 2: // Losango partido em camadas
      glyph = `<g transform="rotate(${rot} 18 18)">` +
              `<polygon points="18,7 28,18 18,29 8,18" fill="none" stroke="${ink}" stroke-width="2.2"/>` +
              `<polygon points="18,12 23,18 18,24 13,18" fill="${ink}"/></g>`;
      break;
    case 3: // Aneis concentricos deslocados
      glyph = `<circle cx="${16 + (h % 5)}" cy="${16 + ((h >> 2) % 5)}" r="8.5" fill="none" stroke="${ink}" stroke-width="2.2"/>` +
              `<circle cx="${15 + ((h >> 4) % 7)}" cy="${15 + ((h >> 6) % 7)}" r="3.4" fill="${ink}"/>`;
      break;
    case 4: // Quadrado dividido / grade suica
      glyph = `<rect x="9" y="9" width="8" height="8" rx="${h % 3}" fill="${ink}"/>` +
              `<rect x="19" y="9" width="8" height="8" rx="${h % 3}" fill="${ink}" opacity="0.45"/>` +
              `<rect x="9" y="19" width="8" height="8" rx="${h % 3}" fill="${ink}" opacity="0.45"/>` +
              `<circle cx="23" cy="23" r="4" fill="${ink}"/>`;
      break;
    case 5: // Diagonal geometrica
      glyph = `<path d="M9 27L27 9" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>` +
              `<circle cx="${dotX}" cy="${dotY}" r="3.2" fill="${ink}"/>` +
              `<rect x="21" y="21" width="6" height="6" rx="1" fill="${ink}" opacity="0.7"/>`;
      break;
    case 6: // Moldura dupla editorial
      glyph = `<rect x="8" y="8" width="20" height="20" rx="${h % 5}" fill="none" stroke="${ink}" stroke-width="2"/>` +
              `<path d="M13 23L18 13L23 23" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      break;
    case 7: // Curva / onda de movimento
      glyph = `<path d="M8 21C12 11 16 11 18 18C20 25 24 25 28 15" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>` +
              `<circle cx="${10 + (h % 16)}" cy="${11 + ((h >> 3) % 5)}" r="2" fill="${ink}"/>`;
      break;
    case 8: // Colunas escalonadas
      glyph = `<rect x="9" y="${18 + (h % 4)}" width="4.5" height="${10 - (h % 4)}" rx="1" fill="${ink}" opacity="0.65"/>` +
              `<rect x="15.8" y="${12 + ((h >> 2) % 4)}" width="4.5" height="${16 - ((h >> 2) % 4)}" rx="1" fill="${ink}"/>` +
              `<rect x="22.5" y="${9 + ((h >> 4) % 5)}" width="4.5" height="${19 - ((h >> 4) % 5)}" rx="1" fill="${ink}" opacity="0.82"/>`;
      break;
    default: // Quadrante solar
      glyph = `<path d="M18 8a10 10 0 1 1-10 10h10z" fill="${ink}"/>` +
              `<circle cx="${11 + (h % 4)}" cy="${11 + ((h >> 2) % 4)}" r="2.6" fill="${ink}" opacity="0.65"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" role="img" aria-label="${esc(site.brand)}">
  <title>${esc(site.brand)} (${esc(site.slug)})</title>
  <rect width="36" height="36" rx="${rx}" fill="${acc}"/>
  ${glyph}
</svg>
`;
}

function renderSpecimen(site) {
  const topThree = site.items.slice(0, 3);
  const media = `
        <div class="specimen__media">
          <img src="hero.jpg" alt="${esc(site.brand)}, ${esc(site.niche)}" width="960" height="540" referrerpolicy="no-referrer">
        </div>`;

  if (site.arch === "H") {
    return `
      <aside class="specimen" aria-label="Resumo da casa">
        ${media}
        <div class="specimen__top">
          <span>${esc(site.cat)}</span>
          <strong>${esc(site.price)}</strong>
        </div>
        <div class="specimen__monogram">
          <div>
            <img src="mark.svg" alt="" width="56" height="56" style="margin:0 auto 10px">
            <div class="specimen__caption">${esc(site.brand)}</div>
          </div>
        </div>
        <div class="specimen__list">
          <div class="specimen__row">
            <div><span class="specimen__row-title">Localização</span><span class="specimen__row-sub">${esc(site.address)}</span></div>
            <span class="specimen__row-val">${esc(site.city.split(",")[0])}</span>
          </div>
          <div class="specimen__row">
            <div><span class="specimen__row-title">Atendimento</span><span class="specimen__row-sub">${esc(site.hours)}</span></div>
            <span class="specimen__row-val">${esc(site.phone)}</span>
          </div>
        </div>
      </aside>`;
  }

  if (site.arch === "E") {
    return `
      <aside class="specimen" aria-label="Agenda e horários">
        ${media}
        <div class="specimen__top">
          <span>Horários e fluxo</span>
          <strong>${esc(site.niche)}</strong>
        </div>
        <div class="specimen__list">
          ${site.schedule.map(([col1, col2, col3]) => `
            <div class="specimen__row">
              <div><span class="specimen__row-title">${esc(col1)}</span><span class="specimen__row-sub">${esc(col3)}</span></div>
              <span class="specimen__row-val">${esc(col2)}</span>
            </div>`).join("")}
        </div>
      </aside>`;
  }

  if (site.arch === "G") {
    return `
      <aside class="specimen" aria-label="Resumo técnico">
        ${media}
        <div class="specimen__top">
          <span>Visão direta</span>
          <strong>${esc(site.price)}</strong>
        </div>
        <div class="specimen__list">
          ${site.facts.map(([k, v]) => `
            <div class="specimen__row">
              <div><span class="specimen__row-title">${esc(k)}</span></div>
              <span class="specimen__row-val">${esc(v)}</span>
            </div>`).join("")}
          <div class="specimen__row">
            <div><span class="specimen__row-title">Atendimento</span><span class="specimen__row-sub">${esc(site.hours)}</span></div>
            <span class="specimen__row-val">${esc(site.city.split(",")[0])}</span>
          </div>
        </div>
      </aside>`;
  }

  return `
    <aside class="specimen" aria-label="Destaques principais">
      ${media}
      <div class="specimen__top">
        <span>Seleção</span>
        <strong>${esc(site.price)}</strong>
      </div>
      <div class="specimen__list">
        ${topThree.map((it) => `
          <div class="specimen__row">
            <div><span class="specimen__row-title">${esc(it.title)}</span><span class="specimen__row-sub">${esc(it.detail)}</span></div>
            <span class="specimen__row-val">${esc(it.price)}</span>
          </div>`).join("")}
      </div>
    </aside>`;
}

function renderHero(site, bp) {
  const factsHtml = `
    <dl class="hero__facts">
      ${site.facts.map(([k, v]) => `
        <div class="fact-item">
          <dt>${esc(k)}</dt>
          <dd>${esc(v)}</dd>
        </div>`).join("")}
    </dl>`;

  const metaLine = `
    <div class="meta-line">
      <span class="meta-accent">${esc(site.cat)}</span>
      <span class="meta-sep" aria-hidden="true">·</span>
      <span>${esc(site.niche)}</span>
      <span class="meta-sep" aria-hidden="true">·</span>
      <span>${esc(site.city)}</span>
    </div>`;

  const actions = `
    <div class="hero__actions">
      <a class="btn btn--primary" href="#contato">${esc(site.cta)}</a>
      <a class="btn btn--outline" href="#catalogo">${esc(bp.nav.catalog)}</a>
    </div>`;

  const heroMedia = `
    <figure class="hero__media">
      <img src="hero.jpg" alt="${esc(site.brand)}, ${esc(site.niche)}" width="960" height="540" referrerpolicy="no-referrer">
    </figure>`;

  if (site.arch === "B") {
    return `
      <section class="hero">
        <div class="wrap">
          <div class="hero__grid hero__grid--center">
            ${metaLine}
            <h1 class="hero__title hero__title--center">${esc(site.tagline)}</h1>
            <p class="hero__lede">${esc(site.blurb)}</p>
            ${actions}
          </div>
          ${heroMedia}
          ${factsHtml}
        </div>
      </section>`;
  }

  if (site.arch === "C") {
    return `
      <section class="hero">
        <div class="wrap">
          <div class="hero__grid hero__grid--aside">
            <div>
              <p class="eyebrow">${esc(site.cat)} · ${esc(site.city)}</p>
              <nav class="aside-index" aria-label="Navegação rápida">
                <a href="#catalogo"><span>01</span> ${esc(bp.nav.catalog)}</a>
                <a href="#agenda"><span>02</span> ${esc(bp.nav.schedule)}</a>
                <a href="#equipe"><span>03</span> ${esc(bp.nav.team)}</a>
                <a href="#duvidas"><span>04</span> ${esc(bp.nav.faq)}</a>
                <a href="#contato"><span>05</span> ${esc(site.cta)}</a>
              </nav>
            </div>
            <div>
              ${metaLine}
              <h1 class="hero__title">${esc(site.tagline)}</h1>
              <p class="hero__lede">${esc(site.blurb)}</p>
              ${actions}
              ${heroMedia}
            </div>
          </div>
          ${factsHtml}
        </div>
      </section>`;
  }

  const gridClass = site.arch === "F" || site.arch === "D" ? "hero__grid hero__grid--wide" : "hero__grid";
  return `
    <section class="hero">
      <div class="wrap">
        <div class="${gridClass}">
          <div>
            ${metaLine}
            <h1 class="hero__title">${esc(site.tagline)}</h1>
            <p class="hero__lede">${esc(site.blurb)}</p>
            ${actions}
          </div>
          ${renderSpecimen(site)}
        </div>
        ${factsHtml}
      </div>
    </section>`;
}

function renderCatalogSection(site, bp, alt) {
  const groups = uniqueGroups(site.items);
  const gridId = `grid-${site.slug}`;
  return `
    <section class="section${alt ? " section--alt" : ""}" id="catalogo">
      <div class="wrap">
        <div class="section__head">
          <div>
            <span class="eyebrow">${esc(bp.catalog.eye)}</span>
            <h2>${esc(bp.catalog.title)}</h2>
          </div>
          <p class="section__lead">${esc(site.price)}. Filtre por categoria para consultar o que entra em cada opção.</p>
        </div>

        <div class="tab-bar" role="tablist" aria-label="Filtrar opções" data-filter-bar="${esc(gridId)}">
          <button class="tab-btn" type="button" role="tab" aria-selected="true" data-filter="todos">Todos</button>
          ${groups.map((g) => `<button class="tab-btn" type="button" role="tab" aria-selected="false" data-filter="${esc(g)}">${esc(g)}</button>`).join("")}
        </div>

        <div class="cards-grid" id="${esc(gridId)}">
          ${site.items.map((it) => `
            <article class="item-card" data-group="${esc(it.group)}">
              <div class="item-card__meta">
                <span>${esc(it.group)}</span>
                <span>${esc(it.detail)}</span>
              </div>
              <h3>${esc(it.title)}</h3>
              <p>${esc(it.desc)}</p>
              <div class="item-card__foot">
                <span class="item-card__price price-val">${esc(it.price)}</span>
                <span class="item-card__detail">${esc(site.brand)}</span>
              </div>
            </article>`).join("")}
        </div>
      </div>
    </section>`;
}

function renderScheduleSection(site, bp, alt) {
  return `
    <section class="section${alt ? " section--alt" : ""}" id="agenda">
      <div class="wrap">
        <div class="section__head">
          <div>
            <span class="eyebrow">${esc(bp.schedule.eye)}</span>
            <h2>${esc(bp.schedule.title)}</h2>
          </div>
          <p class="section__lead">${esc(site.hours)}. Atendimento em ${esc(site.city)}.</p>
        </div>
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Etapa ou dia</th>
                <th>Janela</th>
                <th>Observação</th>
              </tr>
            </thead>
            <tbody>
              ${site.schedule.map(([a, b, c]) => `
                <tr>
                  <td><strong>${esc(a)}</strong></td>
                  <td class="is-gold">${esc(b)}</td>
                  <td>${esc(c)}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`;
}

function renderTeamSection(site, bp, alt) {
  const cols = site.team.length === 2 ? "cards-grid--2" : "";
  return `
    <section class="section${alt ? " section--alt" : ""}" id="equipe">
      <div class="wrap">
        <div class="section__head">
          <div>
            <span class="eyebrow">${esc(bp.team.eye)}</span>
            <h2>${esc(bp.team.title)}</h2>
          </div>
          <p class="section__lead">Equipe identificada com atuação direta no dia a dia de ${esc(site.brand)}.</p>
        </div>
        <div class="team-grid ${cols}">
          ${site.team.map(([name, role, bio]) => `
            <article class="team-card">
              <div class="team-card__init" aria-hidden="true">${esc(initials(name))}</div>
              <h3>${esc(name)}</h3>
              <p class="team-card__role">${esc(role)}</p>
              <p>${esc(bio)}</p>
            </article>`).join("")}
        </div>
      </div>
    </section>`;
}

function renderQuotesSection(site, bp, alt) {
  return `
    <section class="section${alt ? " section--alt" : ""}" id="depoimentos">
      <div class="wrap">
        <div class="section__head">
          <div>
            <span class="eyebrow">${esc(bp.quotes.eye)}</span>
            <h2>${esc(bp.quotes.title)}</h2>
          </div>
        </div>
        <div class="quotes-grid">
          ${site.quotes.map(([text, author, ctx]) => `
            <figure class="quote-card">
              <blockquote>${esc(text)}</blockquote>
              <figcaption>
                <strong>${esc(author)}</strong>
                <span>${esc(ctx)}</span>
              </figcaption>
            </figure>`).join("")}
        </div>
      </div>
    </section>`;
}

function renderFaqSection(site, bp, alt) {
  return `
    <section class="section${alt ? " section--alt" : ""}" id="duvidas">
      <div class="wrap">
        <div class="section__head">
          <div>
            <span class="eyebrow">${esc(bp.faq.eye)}</span>
            <h2>${esc(bp.faq.title)}</h2>
          </div>
        </div>
        <div class="faq-list">
          ${site.faq.map(([q, a]) => `
            <details class="faq-item">
              <summary>${esc(q)}</summary>
              <div class="faq-item__body">${esc(a)}</div>
            </details>`).join("")}
        </div>
      </div>
    </section>`;
}

function renderContactSection(site, alt) {
  return `
    <section class="section${alt ? " section--alt" : ""}" id="contato">
      <div class="wrap">
        <div class="contact-grid">
          <div>
            <span class="eyebrow">Contato e atendimento</span>
            <h2 class="contact-heading">${esc(site.cta)}</h2>
            <p class="section__lead contact-lead">Envie sua mensagem pelo formulário de demonstração ou confira endereço e horário abaixo.</p>
            <dl class="contact-info">
              <div class="info-block"><dt>Endereço</dt><dd>${esc(site.address)}, ${esc(site.city)}</dd></div>
              <div class="info-block"><dt>Horário</dt><dd>${esc(site.hours)}</dd></div>
              <div class="info-block"><dt>Contato direto</dt><dd class="num">${esc(site.phone)}</dd></div>
              <div class="info-block"><dt>Responsável</dt><dd>${esc(site.lead)}, ${esc(site.role)}</dd></div>
            </dl>
          </div>
          <form class="demo-form" novalidate>
            <div class="form-row">
              <div class="field">
                <label for="nome-${esc(site.slug)}">Seu nome</label>
                <input id="nome-${esc(site.slug)}" name="nome" type="text" placeholder="Como podemos te chamar" autocomplete="name" required>
              </div>
              <div class="field">
                <label for="contato-${esc(site.slug)}">Telefone ou email</label>
                <input id="contato-${esc(site.slug)}" name="contato" type="text" placeholder="(11) 90000 0000" required>
              </div>
            </div>
            <div class="field">
              <label for="opcao-${esc(site.slug)}">Interesse principal</label>
              <select id="opcao-${esc(site.slug)}" name="opcao">
                ${site.items.map((it) => `<option value="${esc(it.title)}">${esc(it.title)} (${esc(it.price)})</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="mensagem-${esc(site.slug)}">Mensagem ou preferência de horário</label>
              <textarea id="mensagem-${esc(site.slug)}" name="mensagem" placeholder="Conte brevemente o que procura ou o melhor período para retorno."></textarea>
            </div>
            <button class="btn btn--primary" type="submit">${esc(site.cta)}</button>
            <div class="form-feedback" hidden role="status" aria-live="polite"></div>
            <p class="form-note">Formulário ilustrativo do mostruário Kodaros. Nenhum dado é transmitido ou armazenado.</p>
          </form>
        </div>
      </div>
    </section>`;
}

function buildHtml(site, theme) {
  const bp = theme.blueprint;
  const description = `${site.brand}: ${site.tagline}. ${site.niche} em ${site.city}. ${site.price}.`;
  const renderers = {
    catalog: (alt) => renderCatalogSection(site, bp, alt),
    schedule: (alt) => renderScheduleSection(site, bp, alt),
    team: (alt) => renderTeamSection(site, bp, alt),
    quotes: (alt) => renderQuotesSection(site, bp, alt),
    faq: (alt) => renderFaqSection(site, bp, alt),
    contact: (alt) => renderContactSection(site, alt)
  };
  const bodySections = bp.order.map((key, idx) => renderers[key](idx % 2 === 0)).join("\n");

  return `<!doctype html>
<html lang="pt-BR" data-mode="${esc(theme.mode)}" data-style="${esc(theme.style)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(site.brand)}, ${esc(site.niche)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="${esc(theme.pal.bg)}">
<link rel="icon" href="mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${esc(googleFontsUrl(theme.fonts))}" rel="stylesheet">
<link rel="stylesheet" href="../../assets/css/kit.css">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

<header class="site-header">
  <div class="site-header__bar">
    <a class="brand" href="#conteudo" aria-label="${esc(site.brand)}, início">
      <img class="brand__mark" src="mark.svg" alt="" width="28" height="28">
      <span class="brand__name">${esc(site.brand)}</span>
    </a>
    <nav class="site-nav" aria-label="Seções">
      <a href="#catalogo">${esc(bp.nav.catalog)}</a>
      <a href="#agenda">${esc(bp.nav.schedule)}</a>
      <a href="#equipe">${esc(bp.nav.team)}</a>
      <a href="#duvidas">${esc(bp.nav.faq)}</a>
    </nav>
    <div class="header-actions">
      <a class="nav-cta" href="#contato">${esc(site.cta)}</a>
      <button class="nav-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="drawer-${esc(site.slug)}">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<div class="mobile-drawer" id="drawer-${esc(site.slug)}">
  <nav aria-label="Menu mobile">
    <a href="#catalogo">${esc(bp.nav.catalog)}</a>
    <a href="#agenda">${esc(bp.nav.schedule)}</a>
    <a href="#equipe">${esc(bp.nav.team)}</a>
    <a href="#depoimentos">${esc(bp.quotes.eye)}</a>
    <a href="#duvidas">${esc(bp.nav.faq)}</a>
  </nav>
  <div class="mobile-drawer__foot">
    <a class="btn btn--primary" href="#contato">${esc(site.cta)}</a>
    <a class="btn btn--outline" href="../../index.html">Voltar ao mostruário</a>
  </div>
</div>

<main id="conteudo" tabindex="-1">
  ${renderHero(site, bp)}
  ${bodySections}
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="site-footer__top">
      <div class="brand">
        <img class="brand__mark" src="mark.svg" alt="" width="28" height="28">
        <span class="brand__name">${esc(site.brand)}</span>
      </div>
      <div class="site-footer__links">
        <a href="#catalogo">${esc(bp.nav.catalog)}</a>
        <a href="#agenda">${esc(bp.nav.schedule)}</a>
        <a href="#equipe">${esc(bp.nav.team)}</a>
        <a href="#duvidas">${esc(bp.nav.faq)}</a>
        <a href="#contato">Contato</a>
      </div>
    </div>
    <p class="demo-notice">
      Página de demonstração do mostruário Kodaros. ${esc(site.brand)} é um negócio fictício criado para exibir identidade visual, tipografia, estrutura por nicho e redação. Endereço, telefone, preços, nomes e relatos são ilustrativos.
    </p>
    <div class="site-footer__bottom">
      <span>${esc(site.niche)} · ${esc(site.city)}</span>
      <a class="demo-chip" href="../../index.html">Voltar ao mostruário</a>
    </div>
  </div>
</footer>

<script src="../../assets/js/site.js"></script>
</body>
</html>
`;
}

function buildCss(site, theme) {
  const { pal, fonts, mode, style } = theme;
  return `/* ${site.brand}: tema ${mode}, estilo ${style}. */
:root {
  --k-bg: ${pal.bg};
  --k-surface: ${pal.sfc};
  --k-surface-strong: ${pal.sfc2};
  --k-fg: ${pal.fg};
  --k-muted: ${pal.muted};
  --k-line: ${pal.line};
  --k-accent: ${pal.acc};
  --k-accent-2: ${pal.acc2};
  --k-accent-neutral: ${pal.muted};
  --k-ink: ${pal.ink};
  --k-hdr: ${pal.hdr};
  --k-status: ${pal.acc2};
  --k-font-display: "${fonts.display}", Georgia, system-ui, sans-serif;
  --k-font-body: "${fonts.body}", ui-sans-serif, system-ui, sans-serif;
  --k-font-mono: "${fonts.mono}", ui-monospace, SFMono-Regular, Menlo, monospace;
}

.site-page {
  background: var(--k-bg);
}

.demo-notice {
  color: var(--k-muted);
}
`;
}

const manifestData = [];
for (let i = 0; i < ALL_SITES.length; i++) {
  const site = ALL_SITES[i];
  const theme = buildSiteTheme(site, i);
  const dir = join(root, "sites", site.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "mark.svg"), buildMarkSvg(site, theme, i), "utf8");
  writeFileSync(join(dir, "index.html"), buildHtml(site, theme), "utf8");
  writeFileSync(join(dir, "style.css"), buildCss(site, theme), "utf8");

  manifestData.push({
    slug: site.slug,
    brand: site.brand,
    mono: site.mono,
    niche: site.niche,
    cat: site.cat,
    tagline: site.tagline,
    blurb: site.blurb,
    price: site.price,
    city: site.city,
    hours: site.hours,
    arch: site.arch,
    mode: theme.mode,
    style: theme.style,
    facts: site.facts,
    img: `sites/${site.slug}/hero.jpg`,
    mark: `sites/${site.slug}/mark.svg`,
    cover: `assets/covers/${site.slug}.jpg`,
    pal: {
      bg: theme.pal.bg,
      sfc: theme.pal.sfc,
      ink: theme.pal.fg,
      acc: theme.pal.acc,
      acc2: theme.pal.acc2,
      art: theme.pal.sfc2
    },
    fonts: {
      display: theme.fonts.display,
      body: theme.fonts.body,
      mono: theme.fonts.mono
    }
  });
}

const manifestText = `/* Kodaros, manifesto unico das ${ALL_SITES.length} paginas do mostruario.
   Gerado por tools/build-showcase.mjs. Cada subsite possui paleta, tipografia,
   estilo de layout, marca vetorial (mark.svg) e fotografia (hero.jpg) proprios. */

window.KODAROS_SITES = ${JSON.stringify(manifestData, null, 2)};
`;

writeFileSync(join(root, "assets/data/sites.js"), manifestText, "utf8");
console.log(`Gerados ${ALL_SITES.length} sites unicos (HTML, CSS, mark.svg) e assets/data/sites.js.`);
