// Captura screenshots reais (desktop 1280x800 -> 768x480 JPEG) de todos os 100 subsites
// e salva em assets/covers/<slug>.jpg para exibicao direta nos cards do hub.

import { readFileSync, mkdirSync, unlinkSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { chromium } from "/usr/local/share/bun-global/node_modules/playwright-core/index.mjs";

const execFileAsync = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const coversDir = join(root, "assets/covers");
mkdirSync(coversDir, { recursive: true });

const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:3000";
const EXEC_PATH = "/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell";
const CONCURRENCY = 6;

const sandbox = {};
new Function("window", readFileSync(join(root, "assets/data/sites.js"), "utf8"))(sandbox);
const sites = sandbox.KODAROS_SITES;

console.log(`Capturando ${sites.length} screenshots reais de ${BASE_URL}...`);

const browser = await chromium.launch({
  executablePath: EXEC_PATH,
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--font-render-hinting=none"
  ]
});

let done = 0;
const failures = [];
let idx = 0;

async function worker() {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce"
  });
  const page = await context.newPage();

  while (idx < sites.length) {
    const i = idx++;
    const site = sites[i];
    const tmpPath = join(coversDir, `._tmp_${site.slug}.jpg`);
    const outPath = join(coversDir, `${site.slug}.jpg`);
    try {
      await page.goto(`${BASE_URL}/sites/${site.slug}/index.html`, {
        waitUntil: "networkidle",
        timeout: 25000
      });
      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) {
          await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
        }
        const imgs = Array.from(document.querySelectorAll("img"));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((res) => {
                  img.addEventListener("load", res, { once: true });
                  img.addEventListener("error", res, { once: true });
                  setTimeout(res, 2500);
                })
          )
        );
      });
      await page.screenshot({
        path: tmpPath,
        type: "jpeg",
        quality: 90,
        fullPage: false
      });
      await execFileAsync("convert", [
        tmpPath,
        "-resize", "768x480^",
        "-gravity", "north",
        "-extent", "768x480",
        "-quality", "80",
        "-strip",
        outPath
      ]);
      if (existsSync(tmpPath)) unlinkSync(tmpPath);
      done++;
      if (done % 10 === 0 || done === sites.length) {
        console.log(`Progresso: ${done}/${sites.length}`);
      }
    } catch (err) {
      if (existsSync(tmpPath)) unlinkSync(tmpPath);
      failures.push({ slug: site.slug, err: String(err.message || err) });
      console.error(`Falhou ${site.slug}: ${err.message || err}`);
    }
  }

  await context.close();
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
await browser.close();

if (failures.length) {
  console.error(`Finalizado com ${failures.length} falha(s):`, failures);
  process.exit(1);
}
console.log(`Sucesso: ${done} screenshots salvos em assets/covers/`);
