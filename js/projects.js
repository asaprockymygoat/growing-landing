import { readJSON, writeJSON } from "./storage.js";
let projects = [];
const state = { query: "", category: "all", technology: "all", sortBy: "default", limit: 4, onlyFavorites: false };
let favorites = [];
const $ = selector => document.querySelector(selector);
const categories = { all: "Все", landing: "Лендинг", shop: "Магазин", app: "Приложение" };
function debounce(fn, delay = 300) {
  let timer;
  const delayed = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
  delayed.cancel = () => clearTimeout(timer);
  return delayed;
}
function saveFilters() {
  const { category, technology, sortBy } = state;
  writeJSON("filters", { category, technology, sortBy });
}
function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  writeJSON("favorites", favorites);
  updateProjects();
  [...document.querySelectorAll(".favorite-button")].find(button => button.dataset.id === id)?.focus();
}
function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card dynamic-project-card";
  const image = document.createElement("img");
  image.className = "project-image";
  image.src = project.image;
  image.alt = "Иллюстрация проекта «" + project.title + "»";
  image.loading = "lazy";
  const content = document.createElement("div");
  content.className = "project-content";
  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;
  const tags = document.createElement("div");
  tags.className = "project-tags";
  project.technologies.forEach(technology => {
    const tag = document.createElement("span");
    tag.textContent = technology;
    tags.appendChild(tag);
  });
  const details = document.createElement("div");
  details.className = "project-details";
  for (const value of ["★ " + project.rating + " / 5", project.year, categories[project.category]]) {
    const item = document.createElement("span");
    item.textContent = value;
    details.appendChild(item);
  }
  const heart = document.createElement("button");
  heart.type = "button";
  heart.className = "favorite-button";
  heart.dataset.id = project.id;
  const selected = favorites.includes(project.id);
  heart.textContent = selected ? "♥" : "♡";
  heart.setAttribute("aria-label", "Избранное: " + project.title);
  heart.setAttribute("aria-pressed", String(selected));
  heart.addEventListener("click", () => toggleFavorite(project.id));
  content.append(title, description, tags, details, heart);
  card.append(image, content);
  return card;
}
function updateProjects() {
  const query = state.query.trim().toLowerCase();
  const filtered = projects.filter(project =>
    (!query || [project.title, project.description, ...project.technologies].some(text => text.toLowerCase().includes(query))) &&
    (state.category === "all" || project.category === state.category) &&
    (state.technology === "all" || project.technologies.includes(state.technology)) &&
    (!state.onlyFavorites || favorites.includes(project.id))
  );
  if (state.sortBy === "title-asc") filtered.sort((a,b) => a.title.localeCompare(b.title));
  if (state.sortBy === "title-desc") filtered.sort((a,b) => b.title.localeCompare(a.title));
  if (state.sortBy === "rating") filtered.sort((a,b) => b.rating - a.rating);
  if (state.sortBy === "year") filtered.sort((a,b) => b.year - a.year);
  const list = $("#projects-list");
  list.replaceChildren(...filtered.slice(0, state.limit).map(createProjectCard));
  $("#count").textContent = "Найдено " + filtered.length + " из " + projects.length + " · показано " + Math.min(filtered.length, state.limit);
  $("#favorite-count").textContent = favorites.length;
  $("#empty-state").hidden = filtered.length !== 0;
  $("#empty-state").classList.remove("hidden");
  $("#show-more").hidden = state.limit >= filtered.length;
}
function selectCategory() {
  document.querySelectorAll(".category").forEach(button => {
    const active = button.dataset.category === state.category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
export function initProjects() {
  const saved = readJSON("filters", {});
  if (saved && Object.keys(categories).includes(saved.category)) state.category = saved.category;
  if ([...$("#tech").options].some(option => option.value === saved?.technology)) state.technology = saved.technology;
  if ([...$("#sort").options].some(option => option.value === saved?.sortBy)) state.sortBy = saved.sortBy;
  const stored = readJSON("favorites", []);
  favorites = Array.isArray(stored) ? [...new Set(stored.filter(id => typeof id === "string"))] : [];
  $("#tech").value = state.technology;
  $("#sort").value = state.sortBy;
  selectCategory();
  const delayedUpdate = debounce(updateProjects);
  function refresh() { delayedUpdate.cancel(); state.limit = 4; updateProjects(); }
  $("#project-search").addEventListener("input", event => {
    state.query = event.target.value;
    state.limit = 4;
    delayedUpdate();
  });
  $("#clear-search").addEventListener("click", () => {
    $("#project-search").value = "";
    state.query = "";
    refresh();
    $("#project-search").focus();
  });
  document.querySelectorAll(".category").forEach(button => button.addEventListener("click", () => {
    state.category = button.dataset.category;
    selectCategory(); saveFilters(); refresh();
  }));
  $("#tech").addEventListener("change", event => { state.technology = event.target.value; saveFilters(); refresh(); });
  $("#sort").addEventListener("change", event => { state.sortBy = event.target.value; saveFilters(); refresh(); });
  $("#favorites-toggle").addEventListener("click", event => {
    state.onlyFavorites = !state.onlyFavorites;
    event.currentTarget.setAttribute("aria-pressed", String(state.onlyFavorites));
    refresh();
  });
  $("#show-more").addEventListener("click", () => { delayedUpdate.cancel(); state.limit += 4; updateProjects(); });
}
export function setProjects(items) { projects = items; updateProjects(); }
