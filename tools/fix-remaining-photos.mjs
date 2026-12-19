// Corrige os 5 que falharam e os 17 titulos improprios/arquivisticos restantes,
// usando selecao cuidadosa por palavras-chave e bloqueio de arquivos historicos/inadequados.

import { writeFileSync, readFileSync, existsSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";

const execFileAsync = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const UA = "KodarosMostruario/1.0 (https://kodaroslanding.vercel.app; contact: kodaros01@gmail.com)";

// 22 subsites para substituir por fotografias modernas, bonitas e 100% fieis ao nicho
const FIXES = {
  // 5 que falharam antes
  "cantinho-do-vinho": {
    queries: ["wine cellar", "wine barrels", "wine bottles", "red wine glass"],
    must: /wine|cellar|barrel|winery/i
  },
  "marina-tavares": {
    queries: ["architect desk", "architecture studio", "architectural plan", "modern house architecture"],
    must: /architect|building|house|studio|desk|interior/i
  },
  "raiz-financeiro": {
    queries: ["home office desk unsplash", "laptop desk coffee", "minimalist desk laptop"],
    must: /desk|laptop|office|workspace/i
  },
  "botanica-cabelo": {
    queries: ["essential oil", "dried lavender", "herbal tea herbs", "rosemary plant"],
    must: /oil|lavender|herb|rosemary|chamomile|botanic/i
  },
  "clara-mendes-ilustra": {
    queries: ["colored pencils", "sketchbook", "drawing pencils", "watercolor brush"],
    must: /pencil|sketch|watercolor|brush|draw|art/i
  },
  // 17 titulos que merecem foto melhor/mais fiel
  "movimento-fisio": {
    queries: ["physical therapy", "physiotherapy", "sports massage", "stretching exercise"],
    must: /massage|stretch|physio|therapy|rehab|clinic/i
  },
  "escola-cedro": {
    queries: ["preschool", "kindergarten", "montessori", "playroom wooden toys"],
    must: /preschool|kindergarten|montessori|playroom|classroom/i
  },
  "atelie-sombra": {
    queries: ["watercolor painting unsplash", "paint brushes", "watercolour palette", "acrylic paint palette"],
    must: /watercolor|watercolour|palette|brush|paint/i
  },
  "impulso-agencia": {
    queries: ["startup office meeting", "team laptop office", "coworking meeting", "office discussion unsplash"],
    must: /office|meeting|cowork|laptop|team|desk/i
  },
  "alto-reformas": {
    queries: ["kitchen unsplash", "modern kitchen", "kitchen interior", "kitchen island"],
    must: /kitchen/i
  },
  "estudio-pedra": {
    queries: ["living room unsplash", "modern living room", "minimalist living room", "scandinavian interior"],
    must: /living|interior|room|scandinavian|minimal/i
  },
  "sono-sereno": {
    queries: ["bedroom unsplash", "hotel bedroom", "modern bedroom", "cozy bed white"],
    must: /bedroom|hotel room|bed|linen/i
  },
  "ouvir-bem": {
    queries: ["acoustic panels", "recording booth", "sound studio", "headphones microphone"],
    must: /acoustic|studio|headphone|microphone|sound|ear/i
  },
  "pele-calma": {
    queries: ["skincare unsplash", "spa towels", "cosmetic cream jar", "facial mask spa"],
    must: /skincare|spa|towel|cream|cosmetic|serum|facial/i
  },
  "pele-livre-estetica": {
    queries: ["beauty salon interior", "spa room", "massage room", "wellness spa"],
    must: /spa|salon|massage|wellness|beauty/i
  },
  "vereda-contabil": {
    queries: ["accounting desk", "laptop notebook desk", "calculator desk", "office desk laptop unsplash"],
    must: /laptop|notebook|calculat|account|desk|office/i
  },
  "muda-facil": {
    queries: ["moving boxes", "cardboard boxes", "packing box"],
    must: /box|cardboard|pack|moving/i
  },
  "limpa-brilho": {
    queries: ["clean living room", "bright kitchen interior", "white modern kitchen", "minimalist apartment"],
    must: /kitchen|living|room|apartment|interior/i
  },
  "agenda-clinica-pro": {
    queries: ["stethoscope", "doctor tablet", "medical clinic interior", "doctor desk"],
    must: /stethoscope|doctor|medical|clinic|hospital|tablet/i
  },
  "eixo-certo": {
    queries: ["alloy wheel", "car tire", "sports car wheel", "wheel rim"],
    must: /wheel|rim|alloy|tire|tyre|brake/i
  },
  "chave-bela": {
    queries: ["modern house pool", "luxury villa", "contemporary house", "house architecture unsplash"],
    must: /house|villa|home|residence|architect/i
  },
  "lote-norte": {
    queries: ["suburban aerial", "houses aerial", "residential street trees", "town aerial houses"],
    must: /aerial|suburb|street|houses|residential|neighborhood|neighbourhood/i
  },
  "studio-cacho": {
    queries: ["hairdresser salon", "curly hair woman", "hair styling", "beauty salon hair"],
    must: /hair|salon|curl|styl/i
  },
  "saraiva-prado": {
    queries: ["library books unsplash", "law books", "bookshelf wood library", "modern library interior"],
    must: /library|book|shelf/i
  },
  "tamandua": {
    queries: ["golden retriever bath", "wet dog bath", "dog grooming", "dog shampoo"],
    must: /dog|puppy|groom|bath|retriever/i
  },
  "mesa-posta-loc": {
    queries: ["table setting unsplash", "dinner table plates", "wedding table flowers", "restaurant table setting"],
    must: /table|plate|dinner|setting|glass/i
  }
};

const BAD_TITLE = /EFTA\d|NARA|Wellcome|DFC |GX-|DSC |SLU|FEMA|MET DP|AM \d|orphanage|fire agency|military|air force|army|navy|red cross|hospital no\.|heilanstalt|flechtenkranke|parliament|kiasma|guitar|booth|vendor|stall|umbrella|cookbook|manual|sketches|picturesque|washington|congress|tracks|logo|icon|map|chart|graph|diagram|flag|bandeira|coat of arms|emblem|seal|stamp|poster|flyer|document|pdf|scan|patent|book cover|newspaper|sign|plaque|grave|cemetery|ruin|museum|artifact|coin|engraving|cartoon|meme|screenshot|wikimedia|wikipedia|18\d\d|19[0-7]\d|200[0-5]/i;

const creditsPath = join(root, "assets/data/photo-credits.json");
const credits = JSON.parse(readFileSync(creditsPath, "utf8"));
const usedTitles = new Set();
for (const [slug, c] of Object.entries(credits)) {
  if (!FIXES[slug] && c.title) usedTitles.add(c.title);
}

async function searchWikimedia(query) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=40&gsrsearch=" +
    encodeURIComponent(`${query} filetype:bitmap`) +
    "&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1280";

  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const pages = Object.values((data.query && data.query.pages) || {});
  return pages.map((p) => {
    const info = p.imageinfo && p.imageinfo[0];
    if (!info) return null;
    return {
      title: p.title || "",
      mime: info.mime || "",
      width: info.width || 0,
      height: info.height || 0,
      thumbUrl: info.thumburl || info.url,
      descUrl: info.descriptionurl || "",
      license: info.extmetadata?.LicenseShortName?.value || "CC"
    };
  });
}

async function downloadAndResize(url, outPath) {
  const tmpPath = outPath + ".tmp.jpg";
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`DL HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 18000) throw new Error("Arquivo muito pequeno");
  writeFileSync(tmpPath, buf);
  try {
    await execFileAsync("convert", [
      tmpPath,
      "-resize", "960x540^",
      "-gravity", "center",
      "-extent", "960x540",
      "-quality", "82",
      "-strip",
      outPath
    ]);
  } finally {
    if (existsSync(tmpPath)) unlinkSync(tmpPath);
  }
}

const slugs = Object.keys(FIXES);
let idx = 0;
let okCount = 0;
const failures = [];

async function worker() {
  while (idx < slugs.length) {
    const slug = slugs[idx++];
    const { queries, must } = FIXES[slug];
    const outPath = join(root, "sites", slug, "hero.jpg");
    let chosen = null;

    for (const q of queries) {
      try {
        const all = await searchWikimedia(q);
        const candidates = all
          .filter((c) => {
            if (!c || usedTitles.has(c.title)) return false;
            if (c.mime !== "image/jpeg") return false;
            if (c.width < 900 || c.height < 550) return false;
            const ratio = c.width / c.height;
            if (ratio < 1.2 || ratio > 2.2) return false;
            if (BAD_TITLE.test(c.title)) return false;
            if (!must.test(c.title)) return false;
            return true;
          })
          .sort((a, b) => {
            const score = (x) => (/\bunsplash\b/i.test(x.title) ? -0.5 : 0) + Math.abs(x.width / x.height - 1.65);
            return score(a) - score(b);
          });

        for (const c of candidates.slice(0, 10)) {
          if (usedTitles.has(c.title)) continue;
          try {
            usedTitles.add(c.title);
            await downloadAndResize(c.thumbUrl, outPath);
            chosen = c;
            break;
          } catch {
            usedTitles.delete(c.title);
          }
        }
        if (chosen) break;
      } catch {
        // proxima query
      }
    }

    if (chosen) {
      okCount++;
      credits[slug] = {
        source: "Wikimedia Commons",
        title: chosen.title,
        url: chosen.descUrl,
        license: chosen.license
      };
      console.log(`OK [${okCount}/${slugs.length}] ${slug} -> ${chosen.title}`);
    } else {
      failures.push(slug);
      console.error(`FALHOU: ${slug}`);
    }
  }
}

await Promise.all(Array.from({ length: 3 }, () => worker()));
writeFileSync(creditsPath, JSON.stringify(credits, null, 2), "utf8");

// Checa hashes SHA-256 nos 100 subsites
const sandbox = {};
new Function("window", readFileSync(join(root, "assets/data/sites.js"), "utf8"))(sandbox);
const hashes = new Map();
const dupes = [];
for (const s of sandbox.KODAROS_SITES) {
  const buf = readFileSync(join(root, "sites", s.slug, "hero.jpg"));
  const hash = createHash("sha256").update(buf).digest("hex");
  if (hashes.has(hash)) dupes.push([hashes.get(hash), s.slug]);
  else hashes.set(hash, s.slug);
}

console.log({ okCount, totalTargets: slugs.length, failures, uniqueHashes: hashes.size, dupes });
if (failures.length || dupes.length) process.exit(1);
