import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
import Module from "node:module";

process.env.NODE_PATH = "C:/Users/Jacob Lowery/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/node_modules";
Module._initPaths();
const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Jacob Lowery/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");

const port = 3000;
const root = "C:/Users/Jacob Lowery/Documents/Codex/2026-06-06/create-a-web-application-called-adaptsw/work/adaptsw/preview";
const output = "C:/Users/Jacob Lowery/Documents/Codex/2026-06-06/create-a-web-application-called-adaptsw/outputs/adaptsw-preview.png";
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? "/", `http://127.0.0.1:${port}`);
    const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
    const filePath = join(root, decodeURIComponent(pathname));
    const body = await readFile(filePath);
    response.writeHead(200, { "Content-Type": mimeTypes[extname(filePath)] ?? "text/plain; charset=utf-8" });
    response.end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
});

await new Promise((resolve) => server.listen(port, "127.0.0.1", resolve));

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
await page.goto(`http://127.0.0.1:${port}`, { waitUntil: "networkidle" });
await page.screenshot({ path: output, fullPage: true });
await browser.close();

await new Promise((resolve) => server.close(resolve));
console.log(`Captured ${output}`);
