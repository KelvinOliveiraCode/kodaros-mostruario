import express from "express";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 3000;
const host = "0.0.0.0";

const app = express();
app.disable("x-powered-by");

// Do not expose server, config, or local CLI tooling files over HTTP
const BLOCKED_PREFIXES = ["/tools/"];
const BLOCKED_PATHS = new Set([
  "/server.js",
  "/package.json",
  "/package-lock.json",
  "/metadata.json",
  "/tools"
]);

app.use((req, res, next) => {
  let reqPath;
  try {
    reqPath = decodeURIComponent(req.path);
  } catch {
    return res.status(400).type("text/plain; charset=utf-8").send("400");
  }
  const normalized = reqPath.replace(/\/+$/, "") || "/";
  if (
    BLOCKED_PATHS.has(normalized) ||
    BLOCKED_PREFIXES.some((prefix) => reqPath.startsWith(prefix))
  ) {
    return res.status(404).type("text/plain; charset=utf-8").send("404: " + reqPath);
  }
  next();
});

app.use(
  express.static(__dirname, {
    index: "index.html",
    dotfiles: "ignore",
    cacheControl: true,
    maxAge: 0
  })
);

app.use((req, res) => {
  res.status(404).type("text/plain; charset=utf-8").send("404: " + req.path);
});

app.listen(port, host, () => {
  console.log(`Kodaros Mostruário listening on http://${host}:${port}/`);
});
