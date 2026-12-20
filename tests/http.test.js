import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
test("static site serves modules, JSON and images under a Pages-style subpath", async () => {
  const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json",
    ".css": "text/css", ".svg": "image/svg+xml" };
  const server = createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, "http://localhost").pathname;
      if (!pathname.startsWith("/growing-landing/")) throw new Error("outside");
      const file = resolve(root, pathname.slice("/growing-landing/".length) || "index.html");
      if (!file.startsWith(resolve(root) + sep)) throw new Error("outside");
      res.setHeader("Content-Type", types[extname(file)] || "application/octet-stream");
      res.end(await readFile(file));
    } catch { res.statusCode = 404; res.end("Not found"); }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port + "/growing-landing/";
  try {
    for (const [file, type] of [["", "text/html"], ["js/main.js", "text/javascript"],
      ["js/api.js", "text/javascript"], ["data/projects.json", "application/json"],
      ["images/projects/project-01.svg", "image/svg+xml"], ["css/styles.css", "text/css"]]) {
      const response = await fetch(new URL(file, base));
      assert.equal(response.status, 200, file);
      assert.equal(response.headers.get("content-type"), type, file);
    }
    assert.equal((await fetch(new URL("missing.json", base))).status, 404);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
