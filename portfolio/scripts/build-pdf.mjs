// site/ 폴더를 로컬 서버로 띄운 뒤, Playwright(Chromium)로 인쇄용 스타일을 적용해
// site/portfolio.pdf 를 만듭니다.  실행: npm run pdf
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("../site/", import.meta.url));
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".pdf": "application/pdf", ".png": "image/png", ".svg": "image/svg+xml" };

const server = http.createServer(async (req, res) => {
  try {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([/\\])+/, "");
    const file = join(root, path || "index.html");
    if (!file.startsWith(root)) throw new Error("forbidden");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${server.address().port}/index.html`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForSelector("html[data-ready='true']");
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  const out = join(root, "portfolio.pdf");
  await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true });
  console.log("PDF 생성 완료:", out);
} finally {
  await browser.close();
  server.close();
}
