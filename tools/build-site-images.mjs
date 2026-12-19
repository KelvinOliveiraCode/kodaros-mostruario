// Gera 100 imagens hero.jpg unicas (sites/<slug>/hero.jpg) a partir das 17 fotografias
// editoriais de alta resolucao, respeitando o nicho real, luminosidade e enquadramento unico de cada site.

import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { SITES_PART_1 } from "./data/sites-part1.mjs";
import { SITES_PART_2 } from "./data/sites-part2.mjs";
import { buildSiteTheme } from "./themes.mjs";

const execFileAsync = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "assets/img/editorial");
const ALL_SITES = [...SITES_PART_1, ...SITES_PART_2];

console.log(`Gerando ${ALL_SITES.length} imagens hero.jpg unicas...`);

const CONCURRENCY = 8;
let idx = 0;
let done = 0;

async function worker() {
  while (idx < ALL_SITES.length) {
    const i = idx++;
    const site = ALL_SITES[i];
    const theme = buildSiteTheme(site, i);
    const outDir = join(root, "sites", site.slug);
    mkdirSync(outDir, { recursive: true });
    const srcPath = join(srcDir, theme.photo.src);
    const outPath = join(outDir, "hero.jpg");

    // Enquadramento levemente unico + microajuste sutil de exposicao/saturacao/calor
    const zoomW = 1040 + ((i * 17) % 140);
    const zoomH = Math.round((zoomW * 9) / 16);
    const args = [
      srcPath,
      "-resize", `${zoomW}x${zoomH}^`,
      "-gravity", theme.photo.cropBias,
      "-crop", "960x540+0+0",
      "+repage"
    ];
    if (theme.photo.flip) args.push("-flop");
    args.push(
      "-modulate", `${theme.photo.brightness},${theme.photo.saturation},${theme.photo.hueShift}`,
      "-quality", "80",
      "-strip",
      outPath
    );

    await execFileAsync("convert", args);
    done++;
    if (done % 25 === 0 || done === ALL_SITES.length) {
      console.log(`Progresso imagens: ${done}/${ALL_SITES.length}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
console.log(`Sucesso: ${done} imagens hero.jpg unicas criadas.`);
