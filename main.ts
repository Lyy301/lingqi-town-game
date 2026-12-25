// Lingqi Town: Spirit Pet Adventure — entry server (Node.js 22+, no dependencies)
// Serves the single-file offline game in index.html.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = await readFile(join(here, "index.html"), "utf8");
const port = Number(process.env.PORT ?? 3000);

createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("ok");
    return;
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(html);
}).listen(port, () => {
  console.log(`Lingqi Town running at http://localhost:${port}`);
});
