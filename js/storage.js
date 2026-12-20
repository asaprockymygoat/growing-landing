// Хранилища могут быть недоступны в приватном режиме браузера.
const memory = new Map();
function getStore(kind) {
  try { return window[kind]; } catch { return null; }
}
export function read(key, fallback = null, kind = "localStorage") {
  try { return getStore(kind)?.getItem(key) ?? memory.get(kind + key) ?? fallback; }
  catch { return memory.get(kind + key) ?? fallback; }
}
export function write(key, value, kind = "localStorage") {
  memory.set(kind + key, String(value));
  try { getStore(kind)?.setItem(key, String(value)); } catch {}
}
export function remove(key, kind = "localStorage") {
  memory.delete(kind + key);
  try { getStore(kind)?.removeItem(key); } catch {}
}
export function readJSON(key, fallback) {
  try { return JSON.parse(read(key, "null")) ?? fallback; } catch { return fallback; }
}
export function writeJSON(key, value) { write(key, JSON.stringify(value)); }
export function countVisit() {
  const previous = Number(read("visits", "0", "sessionStorage"));
  const visits = (Number.isFinite(previous) && previous >= 0 ? previous : 0) + 1;
  write("visits", visits, "sessionStorage");
  document.querySelector("#visit-count").textContent = visits;
}
