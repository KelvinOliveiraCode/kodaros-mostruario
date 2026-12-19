// Substitui fotografias desalinhadas da Wikimedia Commons por fotos reais,
// modernas, unicas e estritamente validadas por palavras-chave no titulo.
// Mantem intactas as 12 fotos generate_image e as 21 fotos ja conferidas.

import { writeFileSync, readFileSync, existsSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";

const execFileAsync = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const UA = "KodarosMostruario/1.0 (https://kodaroslanding.vercel.app; contact: kodaros01@gmail.com)";

// Cada entrada define consultas em ingles + regex obrigatoria no nome do arquivo
const TARGETS = {
  "atelie-lumina": {
    queries: ["hair salon", "hairdresser cutting hair", "hair styling salon"],
    must: /hair|salon|hairdresser|coiffeur|stylist/i
  },
  "box-forte": {
    queries: ["crossfit", "barbell gym", "kettlebell workout", "weightlifting gym"],
    must: /crossfit|barbell|kettlebell|weightlift|deadlift|squat|gym/i
  },
  "personal-rafael": {
    queries: ["dumbbell gym", "weight training", "fitness training gym", "personal trainer"],
    must: /dumbbell|weight|trainer|fitness|workout|gym|exercise/i
  },
  "nova-luz-yoga": {
    queries: ["yoga studio", "yoga class", "yoga mat", "meditation yoga"],
    must: /yoga|meditat/i
  },
  "aperitivo-nove": {
    queries: ["cocktail glass bar", "craft cocktail", "bartender cocktail", "negroni cocktail"],
    must: /cocktail|bartend|negroni|martini|drink|mixolog/i
  },
  "boa-mesa": {
    queries: ["banquet table", "catering buffet", "wedding banquet table", "fine dining table"],
    must: /banquet|buffet|cater|dining|table/i
  },
  "cantinho-do-vinho": {
    queries: ["wine cellar barrels", "wine bottles rack", "wine tasting glasses"],
    must: /wine|winery|cellar|barrel|vine|sommelier/i
  },
  "serena-psicologia": {
    queries: ["living room armchair", "cozy sofa interior", "psychotherapy office", "calm waiting room"],
    must: /armchair|sofa|chair|couch|therapy|counsel|lounge|room|interior/i
  },
  "movimento-fisio": {
    queries: ["physiotherapy", "physical therapy", "rehabilitation exercise"],
    must: /physio|therapy|rehab|massage|stretch/i
  },
  "plenitude-nutricao": {
    queries: ["salad bowl healthy", "fresh vegetables bowl", "buddha bowl", "healthy breakfast bowl"],
    must: /salad|bowl|vegetable|healthy|avocado|fruit|nutrition/i
  },
  "clinica-pata": {
    queries: ["veterinarian dog", "veterinary clinic", "vet examining dog", "puppy vet"],
    must: /vet|veterinar|clinic|puppy|dog/i
  },
  "tamandua": {
    queries: ["dog bath", "dog grooming", "poodle grooming", "puppy bathing"],
    must: /groom|bath|dog|puppy|poodle|wash/i
  },
  "escola-cedro": {
    queries: ["kindergarten classroom", "preschool classroom", "montessori classroom", "wooden toys kids"],
    must: /kindergarten|preschool|montessori|classroom|children|kids|toy/i
  },
  "notas-escola": {
    queries: ["acoustic guitar closeup", "grand piano keys", "music school piano", "piano lesson"],
    must: /guitar|piano|violin|cello|music/i
  },
  "linha-certa": {
    queries: ["boardroom table", "conference room modern", "meeting room office"],
    must: /boardroom|conference|meeting|office|table/i
  },
  "atelie-sombra": {
    queries: ["watercolor palette", "paint brushes palette", "artist easel painting"],
    must: /watercolor|watercolour|palette|brush|easel|paint/i
  },
  "ana-veras": {
    queries: ["dslr camera lens", "photography studio lighting", "photographer camera"],
    must: /camera|lens|dslr|photo|studio/i
  },
  "bruno-lima": {
    queries: ["graphic design studio", "pantone color swatches", "typography poster print", "color swatches"],
    must: /pantone|swatch|typography|design|print|graphic|poster/i
  },
  "camila-rezende": {
    queries: ["laptop code screen", "programmer coding laptop", "software developer desk", "code editor monitor"],
    must: /code|coding|laptop|developer|program|computer|screen|monitor/i
  },
  "estudio-norte": {
    queries: ["wedding bouquet rings", "wedding couple outdoor", "bride groom bouquet", "wedding ceremony"],
    must: /wedding|bride|groom|bouquet|marriage/i
  },
  "marina-tavares": {
    queries: ["architectural model", "architect blueprint desk", "architecture drawing plan"],
    must: /architect|blueprint|model|plan|drawing/i
  },
  "impulso-agencia": {
    queries: ["creative agency team", "office brainstorming whiteboard", "startup team meeting"],
    must: /team|meeting|office|brainstorm|whiteboard|agency|workshop|cowork/i
  },
  "raiz-financeiro": {
    queries: ["laptop coffee desk minimal", "home office desk minimal", "notebook pen laptop desk"],
    must: /laptop|desk|notebook|coffee|office|workspace/i
  },
  "viva-moda": {
    queries: ["clothing store rack", "fashion boutique interior", "clothes hangers boutique"],
    must: /clothing|clothes|fashion|boutique|rack|hanger|apparel|shop|store/i
  },
  "linha-cinco": {
    queries: ["running shoes", "athletic sneakers", "sneakers closeup", "running shoe track"],
    must: /shoe|sneaker|runner|running|footwear/i
  },
  "serena-cosmeticos": {
    queries: ["essential oil bottle", "skincare dropper bottle", "cosmetic bottles minimal", "lavender oil bottle"],
    must: /oil|serum|bottle|cosmetic|skincare|soap|lavender|cream/i
  },
  "madeira-viva": {
    queries: ["carpenter workshop", "woodworking bench", "woodworker plane", "cabinetmaker workshop"],
    must: /carpenter|woodwork|wood|cabinet|joiner|workshop|saw/i
  },
  "estudio-pedra": {
    queries: ["minimalist living room", "modern interior concrete", "contemporary living room wood"],
    must: /living|room|interior|minimal|modern|architecture|house/i
  },
  "alto-reformas": {
    queries: ["modern kitchen island", "renovated kitchen marble", "contemporary kitchen interior"],
    must: /kitchen|island|marble|renovat|interior|cabinets/i
  },
  "saraiva-prado": {
    queries: ["law library books", "courthouse library", "legal books shelf", "leather books library"],
    must: /law|library|books|shelf|legal|gavel|judge/i
  },
  "casa-vento": {
    queries: ["coastal hotel pool", "beachfront resort pool", "boutique hotel terrace sea", "ocean view terrace"],
    must: /hotel|resort|pool|terrace|beach|coast|villa|sea|ocean/i
  },
  "olhar-claro": {
    queries: ["eyeglasses display store", "optical shop glasses", "optometrist eye exam", "glasses spectacles"],
    must: /glass|eyeglass|optic|optometr|spectacle|lens|eye/i
  },
  "pele-calma": {
    queries: ["facial treatment spa", "skincare serum", "dermatology clinic", "spa towels candle"],
    must: /facial|skincare|skin|spa|dermat|cream|towel|candle/i
  },
  "ouvir-bem": {
    queries: ["hearing aid ear", "audiology", "acoustic panel studio", "soundproofing room"],
    must: /hearing|audio|ear|acoustic|sound|clinic/i
  },
  "corpo-ativo-orto": {
    queries: ["stretching mat gym", "foam roller exercise", "orthopedic clinic", "physical therapy mat"],
    must: /stretch|mat|foam|ortho|therapy|exercise|gym|pilates|spine/i
  },
  "sono-sereno": {
    queries: ["minimalist bedroom linen", "cozy white bedroom", "hotel bedroom sunlight"],
    must: /bedroom|bed|linen|pillow|hotel|room|sleep/i
  },
  "studio-cacho": {
    queries: ["curly hair portrait", "natural curls hair", "afro hair salon", "hair stylist curling"],
    must: /curl|hair|afro|salon|braid/i
  },
  "pele-livre-estetica": {
    queries: ["spa treatment room bed", "massage bed towels", "beauty salon room", "facial spa bed"],
    must: /spa|massage|treatment|facial|beauty|bed|towel|salon/i
  },
  "botanica-cabelo": {
    queries: ["apothecary glass bottles", "herbal medicine jars", "dried herbs bottles", "rosemary essential oil"],
    must: /apothecary|herb|botanic|oil|jar|bottle|rosemary|plant/i
  },
  "pulso-corrida": {
    queries: ["marathon runners", "jogging park morning", "running track athletes", "runners race"],
    must: /run|runner|marathon|jog|track|sprint|race/i
  },
  "arte-suave-bjj": {
    queries: ["brazilian jiu jitsu", "jiu jitsu", "dojo tatami", "martial arts mat", "judo mat"],
    must: /jiu|bjj|judo|dojo|tatami|martial|karate|grappling/i
  },
  "codigo-pratico": {
    queries: ["programming laptop desk", "coding bootcamp", "computer science students laptop", "hackathon laptops"],
    must: /code|coding|program|laptop|student|hackathon|computer|desk/i
  },
  "oficina-texto": {
    queries: ["fountain pen notebook", "vintage typewriter paper", "writing notebook pen", "handwriting notebook"],
    must: /pen|notebook|typewriter|write|writing|paper|journal|book/i
  },
  "lucas-farias-video": {
    queries: ["cinema camera rig", "film production set", "movie camera lens", "video camera tripod"],
    must: /camera|cinema|film|movie|video|shoot|rig/i
  },
  "clara-mendes-ilustra": {
    queries: ["colored pencils sketchbook", "drawing desk pencils", "sketchbook ink pen", "illustration drawing"],
    must: /pencil|sketch|draw|ink|art|pen|notebook|illustrat/i
  },
  "helena-costa-ux": {
    queries: ["sticky notes whiteboard", "wireframe sketch", "design thinking workshop", "ux design notes"],
    must: /sticky|post-it|wireframe|whiteboard|design|sketch|note|workshop/i
  },
  "vereda-contabil": {
    queries: ["calculator documents desk", "accounting laptop desk", "financial spreadsheet laptop", "business desk pen"],
    must: /calculat|account|laptop|desk|document|financ|office|pen/i
  },
  "claro-seguros": {
    queries: ["modern glass office building", "corporate office lobby", "business tower architecture"],
    must: /office|building|glass|tower|lobby|corporate|architect/i
  },
  "norte-rh": {
    queries: ["coworking space", "office lounge chairs", "modern meeting space", "business interview office"],
    must: /cowork|lounge|office|meeting|chair|interview|team/i
  },
  "texto-exato": {
    queries: ["open book desk pen", "stacked hardcover books", "classic books library", "documents folder pen"],
    must: /book|library|document|pen|paper|folder|desk/i
  },
  "muda-facil": {
    queries: ["cardboard moving boxes", "packing boxes home", "moving house boxes"],
    must: /box|boxes|moving|cardboard|pack/i
  },
  "limpa-brilho": {
    queries: ["clean white kitchen", "bright living room clean", "minimalist white interior"],
    must: /kitchen|living|clean|bright|white|room|interior/i
  },
  "fluxo-pdv": {
    queries: ["cafe counter espresso", "coffee shop counter", "cash register shop", "bakery counter display"],
    must: /counter|cafe|coffee|shop|register|bakery|checkout|store|bar/i
  },
  "agenda-clinica-pro": {
    queries: ["tablet desk office", "ipad desk coffee", "stethoscope laptop", "medical desk tablet"],
    must: /tablet|ipad|stethoscope|laptop|desk|medical|clinic/i
  },
  "rota-log": {
    queries: ["logistics warehouse shelves", "distribution warehouse", "delivery van", "warehouse forklift"],
    must: /warehouse|logistic|shelf|shelves|van|delivery|freight|cargo|forklift/i
  },
  "medida-analytics": {
    queries: ["dual monitor desk", "office monitors workspace", "workstation laptop monitor"],
    must: /monitor|dual|desk|workstation|laptop|screen|office/i
  },
  "papel-do-bairro": {
    queries: ["stationery shop", "notebooks display store", "leather notebook", "bookbinding workshop"],
    must: /stationery|notebook|bookbind|journal|paper|pen|shop/i
  },
  "jardim-plano": {
    queries: ["modern garden courtyard", "japanese garden stone", "landscape garden path", "botanical courtyard"],
    must: /garden|courtyard|landscape|stone|path|plant|greenery/i
  },
  "trilha-serra": {
    queries: ["mountain hiking trail forest", "misty forest mountains", "rainforest trail", "hiking path trees"],
    must: /trail|hik|mountain|forest|mist|tree|path|serra/i
  },
  "rota-vinho-sul": {
    queries: ["vineyard hills sunset", "vineyard rows grapes", "winery landscape"],
    must: /vineyard|grape|winery|wine|vine|hill/i
  },
  "garagem-oitenta": {
    queries: ["auto repair garage", "classic car garage", "car mechanic workshop", "vintage car workshop"],
    must: /garage|mechanic|repair|workshop|car|auto|engine/i
  },
  "brilho-auto": {
    queries: ["car detailing polish", "car wash foam", "polished sports car", "black luxury car clean"],
    must: /car|detail|polish|wash|auto|porsche|ferrari|bmw|audi|mercedes/i
  },
  "eixo-certo": {
    queries: ["car wheel tire", "alloy wheel brake", "tire shop workshop", "car tire close up"],
    must: /wheel|tire|tyre|rim|alloy|brake|auto/i
  },
  "casa-das-flores-ev": {
    queries: ["outdoor wedding reception", "wedding reception lights", "string lights garden dinner", "banquet wedding flowers"],
    must: /wedding|reception|flower|light|garden|dinner|event|pavilion/i
  },
  "mesa-posta-loc": {
    queries: ["wedding table setting plates", "dinnerware table setting", "table setting glassware", "ceramic plates linen"],
    must: /table|setting|plate|dinnerware|glassware|linen|ceramic|cutlery/i
  },
  "chave-bela": {
    queries: ["luxury modern house pool", "contemporary house exterior", "modern villa architecture"],
    must: /house|villa|home|residence|modern|pool|architect/i
  },
  "lote-norte": {
    queries: ["residential neighborhood aerial", "suburban houses trees", "green neighborhood street"],
    must: /neighborhood|neighbourhood|aerial|suburb|residential|street|house/i
  }
};

const BAD_TITLE = /\b(logo|icon|map|chart|graph|diagram|flag|bandeira|coat of arms|emblem|seal|stamp|poster|flyer|document|pdf|scan|patent|book cover|page|newspaper|sign|plaque|grave|cemetery|ruin|museum|museu|artifact|coin|portrait of|headshot|painting of|engraving|drawing of|cartoon|meme|screenshot|wikimedia|wikipedia|microform|SLU|FEMA|MET DP|estação|estaçao|metro|fachada|façade|facade|skulptur|sculpture|statue|monument|bugatti|atari|18\d\d|19[0-5]\d|196\d)\b/i;

const creditsPath = join(root, "assets/data/photo-credits.json");
const credits = JSON.parse(readFileSync(creditsPath, "utf8"));
const usedTitles = new Set();
for (const [slug, c] of Object.entries(credits)) {
  if (!TARGETS[slug] && c.title) usedTitles.add(c.title);
}

async function searchWikimedia(query) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=30&gsrsearch=" +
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
      pageid: p.pageid,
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

const slugs = Object.keys(TARGETS);
console.log(`Substituindo ${slugs.length} fotos desalinhadas com validacao estrita de palavras-chave...`);

let idx = 0;
let okCount = 0;
const failures = [];

async function worker() {
  while (idx < slugs.length) {
    const i = idx++;
    const slug = slugs[i];
    const { queries, must } = TARGETS[slug];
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
            const pref = (x) => (/\bunsplash\b/i.test(x.title) ? -0.35 : 0) + Math.abs(x.width / x.height - 1.65);
            return pref(a) - pref(b);
          });

        for (const c of candidates.slice(0, 8)) {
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
        // tenta proxima query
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

await Promise.all(Array.from({ length: 4 }, () => worker()));

writeFileSync(creditsPath, JSON.stringify(credits, null, 2), "utf8");

// Verifica unicidade por SHA-256 em todos os 100 subsites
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
