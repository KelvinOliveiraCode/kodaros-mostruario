// Baixa 88 fotografias reais, unicas, especificas de cada negocio e em alta resolucao
// da Wikimedia Commons (licencas abertas) diretamente para sites/<slug>/hero.jpg.
// Os 12 subsites ja gerados via generate_image permanecem intactos.

import { writeFileSync, readFileSync, existsSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";

const execFileAsync = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const UA = "KodarosMostruario/1.0 (https://kodaroslanding.vercel.app; contact: kodaros01@gmail.com)";

// 12 subsites com fotografia exclusiva criada via generate_image (NAO sobrescrever!)
const GENERATED_KEEP = new Set([
  "forno-lento",
  "brasa-livre",
  "gelato-rua",
  "bouquet",
  "brilho-joias",
  "dente-novo",
  "cacau-bravo",
  "mar-aberto",
  "som-de-vinil",
  "barba-de-ferro",
  "vela-solta",
  "casa-do-gato"
]);

// Consulta especifica em ingles para cada um dos 88 negocios restantes
const QUERIES = {
  "atelie-lumina": ["hair salon interior styling", "hairdresser salon mirror"],
  "spa-betel": ["luxury spa massage room", "wellness spa interior candles"],
  "nail-theory": ["manicure nail salon polish", "nail art hands salon"],
  "studio-vivo": ["pilates studio reformer", "pilates class studio"],
  "box-forte": ["crossfit gym barbell", "strength training gym kettlebell"],
  "personal-rafael": ["personal trainer gym dumbbell", "fitness coaching gym"],
  "nova-luz-yoga": ["yoga studio wooden floor", "yoga meditation room daylight"],
  "casa-boa": ["brazilian restaurant dining table", "modern restaurant interior wood"],
  "ponto-tres": ["specialty coffee pour over", "espresso latte art ceramic cup"],
  "massa-fina": ["artisan sourdough bread bakery", "bakery fresh bread loaves"],
  "aperitivo-nove": ["craft cocktail bar glass", "cocktail bartender dark bar"],
  "boa-mesa": ["fine dining banquet table", "catering table setting plates"],
  "cantinho-do-vinho": ["wine cellar bottles rack", "wine tasting glasses table"],
  "vitalis-clinica": ["modern medical clinic reception", "doctor consultation room modern"],
  "serena-psicologia": ["psychotherapy office armchair calm", "therapy room sofa daylight"],
  "movimento-fisio": ["physiotherapy clinic rehabilitation", "physical therapy stretching"],
  "plenitude-nutricao": ["healthy fresh meal bowl vegetables", "nutritionist fresh ingredients table"],
  "clinica-pata": ["veterinarian examining dog clinic", "happy dog modern veterinary"],
  "tamandua": ["dog grooming bath towel", "groomed dog salon"],
  "escola-cedro": ["preschool classroom wooden toys", "kindergarten bright room children"],
  "prisma-curso": ["graphic designer tablet workspace", "ui design desk laptop monitor"],
  "alvorada": ["university library study desks", "modern lecture classroom books"],
  "escola-fala": ["language class books notebook desk", "study table coffee dictionary"],
  "notas-escola": ["acoustic guitar piano music studio", "grand piano music room"],
  "linha-certa": ["executive meeting room glass table", "business boardroom modern interior"],
  "atelie-sombra": ["watercolor painting brushes palette", "artist studio easel watercolor"],
  "ana-veras": ["photographer camera lens studio", "camera tripod photography studio"],
  "bruno-lima": ["typography books poster design desk", "print design studio paper swatches"],
  "camila-rezende": ["software developer coding laptop desk", "modern coding workstation monitor"],
  "estudio-norte": ["wedding bouquet rings couple hands", "outdoor wedding ceremony aisle"],
  "marina-tavares": ["architectural drawings desk blueprint", "architect model studio daylight"],
  "teo-martins": ["music recording studio mixing console", "audio studio headphones microphone"],
  "impulso-agencia": ["creative agency meeting studio table", "marketing team whiteboard office"],
  "nuvem-erp": ["modern laptop analytics desk office", "dashboard screen minimal desk"],
  "blindar": ["server room data center rack", "fiber optic network rack dark"],
  "raiz-financeiro": ["modern home desk notebook coffee", "minimal desk laptop budgeting"],
  "viva-moda": ["clothing boutique rack minimalist", "fashion store interior hangers"],
  "linha-cinco": ["running shoes athletic sneakers", "trail running shoes close up"],
  "serena-cosmeticos": ["botanical skincare glass dropper bottles", "natural cosmetics essential oil"],
  "madeira-viva": ["woodworking carpenter workshop bench", "custom oak cabinetry joinery"],
  "estudio-pedra": ["minimalist living room concrete wood", "contemporary architecture interior stone"],
  "alto-reformas": ["modern renovated kitchen marble island", "apartment interior renovation wood"],
  "saraiva-prado": ["law office bookshelf leather desk", "corporate law library interior"],
  "casa-vento": ["boutique coastal hotel terrace sea", "beachfront guesthouse pool deck"],
  "sabor-do-norte": ["traditional brazilian stew clay pot", "acai bowl tropical fruit table"],
  "olhar-claro": ["optometrist eye exam clinic", "eyeglasses optical boutique display"],
  "pele-calma": ["minimalist skincare spa treatment room", "facial serum bottle travertine"],
  "ouvir-bem": ["modern acoustic studio consultation room", "hearing clinic calm room"],
  "corpo-ativo-orto": ["ergonomic stretching gym mat clinic", "orthopedic rehabilitation studio"],
  "sono-sereno": ["minimalist calm bedroom linen daylight", "serene hotel bedroom warm light"],
  "fio-de-seda": ["beauty studio cosmetic brushes mirror", "eyebrow salon makeup table"],
  "studio-cacho": ["curly hair salon styling chair", "hair care studio natural light"],
  "pele-livre-estetica": ["facial spa room white bed towels", "aesthetics clinic treatment room"],
  "botanica-cabelo": ["herbal apothecary bottles botanical", "essential oils glass jars herbs"],
  "foco-natacao": ["indoor swimming pool lanes", "lap pool blue water architecture"],
  "pulso-corrida": ["runners outdoor track morning", "running group park sunrise"],
  "arte-suave-bjj": ["martial arts dojo tatami mats", "brazilian jiu jitsu mat gym"],
  "passo-firme-adestra": ["happy dog training grass park", "golden retriever outdoor sit park"],
  "codigo-pratico": ["coding classroom laptops students", "programming monitor keyboard desk"],
  "oficina-texto": ["fountain pen open notebook wooden desk", "typewriter vintage paper desk"],
  "lucas-farias-video": ["cinema camera rig film set", "video production camera lens"],
  "clara-mendes-ilustra": ["sketchbook ink pens drawing desk", "illustration studio colored pencils"],
  "helena-costa-ux": ["ux designer wireframes sticky notes", "product designer desk sketchbook"],
  "vereda-contabil": ["accounting desk laptop documents coffee", "minimalist financial office desk"],
  "claro-seguros": ["modern glass office building facade", "bright consulting office interior"],
  "norte-rh": ["office interview lounge modern chairs", "coworking meeting space daylight"],
  "texto-exato": ["library books stacked fountain pen", "legal documents folder desk"],
  "muda-facil": ["cardboard moving boxes apartment room", "moving boxes clean living room"],
  "limpa-brilho": ["clean bright minimalist living room", "spotless modern kitchen sunlight"],
  "fluxo-pdv": ["cafe counter register tablet payment", "modern retail store checkout desk"],
  "agenda-clinica-pro": ["medical reception tablet desk modern", "clean white office laptop plant"],
  "rota-log": ["modern delivery van logistics warehouse", "freight warehouse shelves clean"],
  "medida-analytics": ["dual monitor modern office desk", "business laptop conference table"],
  "papel-do-bairro": ["stationery shop notebooks pens display", "bookbinding handmade paper studio"],
  "vidro-fino": ["glass facade modern house windows", "sliding glass doors patio house"],
  "jardim-plano": ["urban courtyard garden greenery stone", "landscape architecture modern garden"],
  "trilha-serra": ["misty green mountain hiking trail", "atlantic forest mountains brazil"],
  "rota-vinho-sul": ["vineyard rows hills sunset", "winery barrel room rows"],
  "garagem-oitenta": ["classic sports car garage workshop", "mechanic tools workbench car engine"],
  "brilho-auto": ["car detailing polishing paint shine", "clean glossy dark car studio"],
  "eixo-certo": ["alloy wheel tire automotive workshop", "modern auto repair lift garage"],
  "chave-mestra-auto": ["car dashboard steering wheel interior", "automotive diagnostic engine bay"],
  "casa-das-flores-ev": ["outdoor wedding garden reception lights", "event pavilion string lights dinner"],
  "som-no-salao": ["concert stage lighting truss venue", "sound mixer audio console live"],
  "mesa-posta-loc": ["ceramic dinnerware linen wedding table", "table setting glassware candles"],
  "chave-bela": ["luxury modern house living room", "contemporary residence pool facade"],
  "morada-curta": ["cozy sunlit vacation apartment balcony", "scandinavian living room balcony"],
  "lote-norte": ["green residential hillside neighborhood aerial", "tree lined residential street modern"]
};

const BAD_TITLE = /\b(logo|icon|map|chart|graph|diagram|flag|coat of arms|emblem|seal|stamp|poster|flyer|document|pdf|scan|patent|book cover|page|newspaper|sign|plaque|grave|cemetery|ruin|museum artifact|coin|portrait of|headshot|painting of|engraving|drawing of|cartoon|meme|screenshot|wikimedia|wikipedia)\b/i;

const sandbox = {};
new Function("window", readFileSync(join(root, "assets/data/sites.js"), "utf8"))(sandbox);
const ALL_SITES = sandbox.KODAROS_SITES;

const usedPageIds = new Set();
const credits = {};
const failures = [];

async function searchWikimedia(query) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrnamespace=6&gsrlimit=18&gsrsearch=" +
    encodeURIComponent(`${query} filetype:bitmap`) +
    "&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1280";

  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const pages = Object.values((data.query && data.query.pages) || {});
  return pages
    .map((p) => {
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
    })
    .filter((c) => {
      if (!c || usedPageIds.has(c.pageid)) return false;
      if (c.mime !== "image/jpeg") return false;
      if (c.width < 900 || c.height < 550) return false;
      const ratio = c.width / c.height;
      if (ratio < 1.2 || ratio > 2.2) return false;
      if (BAD_TITLE.test(c.title)) return false;
      return true;
    })
    .sort((a, b) => {
      const score = (x) => Math.abs(x.width / x.height - 1.65);
      return score(a) - score(b);
    });
}

async function downloadAndResize(url, outPath) {
  const tmpPath = outPath + ".tmp.jpg";
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`DL HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 15000) throw new Error("Arquivo muito pequeno");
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

const targets = ALL_SITES.filter((s) => !GENERATED_KEEP.has(s.slug));
console.log(`Mantendo ${GENERATED_KEEP.size} fotos generate_image. Buscando ${targets.length} fotos reais unicas...`);

let idx = 0;
let okCount = 0;

async function worker() {
  while (idx < targets.length) {
    const i = idx++;
    const site = targets[i];
    const queryList = QUERIES[site.slug] || [site.niche, site.cat];
    const outPath = join(root, "sites", site.slug, "hero.jpg");
    let chosen = null;

    for (const q of [...queryList, site.cat]) {
      try {
        const candidates = await searchWikimedia(q);
        for (const c of candidates.slice(0, 6)) {
          if (usedPageIds.has(c.pageid)) continue;
          try {
            usedPageIds.add(c.pageid);
            await downloadAndResize(c.thumbUrl, outPath);
            chosen = c;
            break;
          } catch {
            usedPageIds.delete(c.pageid);
          }
        }
        if (chosen) break;
      } catch (e) {
        // tenta proxima query
      }
    }

    if (chosen) {
      okCount++;
      credits[site.slug] = {
        source: "Wikimedia Commons",
        title: chosen.title,
        url: chosen.descUrl,
        license: chosen.license
      };
      if (okCount % 10 === 0 || okCount === targets.length) {
        console.log(`Progresso downloads: ${okCount}/${targets.length}`);
      }
    } else {
      failures.push(site.slug);
      console.error(`FALHOU: ${site.slug}`);
    }
  }
}

await Promise.all(Array.from({ length: 4 }, () => worker()));

for (const slug of GENERATED_KEEP) {
  credits[slug] = { source: "Generated (Nano Banana Pro 2)" };
}

writeFileSync(join(root, "assets/data/photo-credits.json"), JSON.stringify(credits, null, 2), "utf8");

// Conferencia de unicidade por hash SHA-256
const hashes = new Map();
const dupes = [];
for (const s of ALL_SITES) {
  const buf = readFileSync(join(root, "sites", s.slug, "hero.jpg"));
  const hash = createHash("sha256").update(buf).digest("hex");
  if (hashes.has(hash)) dupes.push([hashes.get(hash), s.slug]);
  else hashes.set(hash, s.slug);
}

console.log({ okCount, failuresCount: failures.length, uniqueHashes: hashes.size, dupes });
if (failures.length || dupes.length) process.exit(1);
