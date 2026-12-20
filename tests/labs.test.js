import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { requestJSON } from "../js/api.js";
import { sendForm } from "../js/form.js";
import { readJSON, writeJSON, remove, write, read } from "../js/storage.js";
const root = new URL("../", import.meta.url);
test("JSON content keeps IDs and local images", async () => {
  const projects = JSON.parse(await readFile(new URL("data/projects.json", root), "utf8"));
  assert.equal(projects.length, 12);
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  for (const p of projects) {
    assert.ok(p.title && p.description && Array.isArray(p.technologies));
    await access(new URL(p.image, root));
  }
  for (const file of ["services", "reviews"]) {
    const items = JSON.parse(await readFile(new URL("data/" + file + ".json", root), "utf8"));
    assert.ok(Array.isArray(items) && items.length > 0);
  }
});
test("module imports resolve to local files", async () => {
  for (const name of await readdir(new URL("js/", root))) {
    if (!name.endsWith(".js")) continue;
    const url = new URL("js/" + name, root);
    const source = await readFile(url, "utf8");
    for (const match of source.matchAll(/from\s+["'](\.\/[^"']+)["']/g)) {
      await access(new URL(match[1], url));
    }
  }
});
test("fetch checks HTTP errors and reads JSON", async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async () => ({ ok: false, status: 404 });
    await assert.rejects(requestJSON("missing"), /HTTP 404/);
    globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => [1] });
    assert.deepEqual(await requestJSON("valid"), [1]);
    globalThis.fetch = async () => ({ ok: true, status: 204 });
    assert.equal(await requestJSON("empty"), null);
  } finally { globalThis.fetch = original; }
});
test("storage handles JSON, missing and malformed values", () => {
  const map = new Map();
  globalThis.window = { localStorage: {
    getItem: k => map.get(k) ?? null, setItem: (k,v) => map.set(k,v), removeItem: k => map.delete(k)
  } };
  writeJSON("favorites", ["p01"]);
  assert.deepEqual(readJSON("favorites", []), ["p01"]);
  write("bad", "{");
  assert.deepEqual(readJSON("bad", []), []);
  remove("favorites");
  assert.equal(read("favorites"), null);
  delete globalThis.window;
});
test("simulated form resolves and rejects", async () => {
  const [success, failure] = await Promise.allSettled([sendForm(true), sendForm(false)]);
  assert.equal(success.status, "fulfilled");
  assert.equal(failure.status, "rejected");
});
