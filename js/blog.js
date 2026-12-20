import { API, requestJSON } from "./api.js";
let posts = [], users = [], limit = 6, loading = false;
const comments = new Map();
const $ = selector => document.querySelector(selector);
function state(status, retry, type, text) {
  status.hidden = !text;
  status.textContent = text;
  status.dataset.state = type;
  retry.hidden = type !== "error";
  retry.disabled = type === "loading";
}
function element(tag, text, className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}
function renderComments(area, postId) {
  const entry = comments.get(postId);
  area.replaceChildren();
  if (!entry) return;
  if (entry.type === "loading") { area.append(element("p", "Загрузка комментариев…")); return; }
  if (entry.type === "error") {
    const retry = element("button", "Повторить", "button button-outline");
    retry.type = "button";
    retry.addEventListener("click", () => loadComments(postId, area));
    area.append(element("p", "Не удалось загрузить комментарии."), retry);
    return;
  }
  if (!entry.items.length) area.append(element("p", "Комментариев пока нет."));
  entry.items.forEach(comment => {
    const item = element("div", "", "blog-comment");
    item.append(element("strong", comment.name), element("p", comment.body));
    area.append(item);
  });
}
async function loadComments(postId, area) {
  const existing = comments.get(postId);
  if (existing?.type === "loading" || existing?.type === "success") { renderComments(area, postId); return; }
  comments.set(postId, { type: "loading" });
  renderComments(area, postId);
  try {
    const items = await requestJSON(API + "/posts/" + postId + "/comments");
    if (!Array.isArray(items)) throw new Error("Invalid comments");
    comments.set(postId, { type: "success", items });
  } catch {
    comments.set(postId, { type: "error" });
  }
  // Карточка могла быть перерисована во время запроса.
  const current = document.querySelector('[data-comments="' + postId + '"]');
  if (current) renderComments(current, postId);
}
function cardFor(post) {
  const card = element("article", "", "blog-card");
  const author = users.find(user => user.id === post.userId);
  const button = element("button", "Читать подробнее", "button button-outline");
  button.type = "button";
  const area = element("div", "", "blog-comments");
  area.dataset.comments = String(post.id);
  area.hidden = true;
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    area.hidden = !area.hidden;
    button.setAttribute("aria-expanded", String(!area.hidden));
    button.textContent = area.hidden ? "Читать подробнее" : "Скрыть комментарии";
    if (!area.hidden) loadComments(post.id, area);
  });
  card.append(element("h3", post.title), element("p", post.body),
    element("small", author?.name ?? "Неизвестный автор"), button, area);
  return card;
}
function render() {
  const query = $("#blog-search").value.trim().toLowerCase();
  const author = $("#blog-author").value;
  const filtered = posts.filter(post => post.title.toLowerCase().includes(query) && (author === "all" || post.userId === Number(author)));
  $("#blog-list").replaceChildren(...filtered.slice(0, limit).map(cardFor));
  $("#blog-more").hidden = limit >= filtered.length;
  const status = $("#blog-status");
  status.hidden = filtered.length > 0;
  status.textContent = filtered.length ? "" : "Публикаций не найдено.";
  status.dataset.state = "empty";
}
export async function loadBlog() {
  if (loading) return;
  loading = true;
  const status = $("#blog-status"), retry = $("#blog-retry");
  state(status, retry, "loading", "Загрузка Blog…");
  $("#blog-list").hidden = true;
  $("#blog-more").hidden = true;
  try {
    const data = await Promise.all([requestJSON(API + "/posts"), requestJSON(API + "/users")]);
    if (!data.every(Array.isArray)) throw new Error("Некорректный ответ API");
    [posts, users] = data;
    const select = $("#blog-author");
    select.replaceChildren(new Option("Все авторы", "all"), ...users.map(user => new Option(user.name, String(user.id))));
    limit = 6;
    state(status, retry, "success", "");
    $("#blog-list").hidden = false;
    render();
  } catch (error) {
    state(status, retry, "error", "Blog недоступен: " + error.message);
  } finally {
    loading = false;
    retry.disabled = false;
  }
}
export function initBlog() {
  $("#blog-retry").addEventListener("click", loadBlog);
  for (const selector of ["#blog-search", "#blog-author"]) {
    $(selector).addEventListener(selector === "#blog-search" ? "input" : "change", () => { limit = 6; if (!loading && !$("#blog-list").hidden) render(); });
  }
  $("#blog-more").addEventListener("click", () => { limit += 6; render(); });
}
