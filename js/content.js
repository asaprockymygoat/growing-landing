import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";
let loading = false;
function showState(type, message) {
  document.querySelectorAll("[data-content-status]").forEach(status => {
    status.hidden = !message;
    status.textContent = message;
    status.dataset.state = type;
  });
  document.querySelectorAll(".content-retry").forEach(button => {
    button.hidden = type !== "error";
    button.disabled = loading;
  });
}
export async function reloadContent() {
  if (loading) return;
  loading = true;
  showState("loading", "Загрузка…");
  document.querySelectorAll("[data-content-list]").forEach(list => { list.hidden = true; });
  try {
    const [projects, services, reviews] = await Promise.all([
      loadJSON("projects.json"), loadJSON("services.json"), loadJSON("reviews.json")
    ]);
    if (![projects, services, reviews].every(Array.isArray)) throw new Error("Некорректный формат JSON");
    setProjects(projects); setServices(services); setReviews(reviews);
    for (const [name, items] of Object.entries({ projects, services, reviews })) {
      const list = document.querySelector('[data-content-list="' + name + '"]');
      const status = document.querySelector('[data-content-status="' + name + '"]');
      list.hidden = items.length === 0;
      status.hidden = items.length !== 0;
      status.textContent = items.length ? "" : "Данных пока нет.";
      status.dataset.state = items.length ? "success" : "empty";
    }
    document.querySelectorAll(".content-retry").forEach(button => { button.hidden = true; });
  } catch (error) {
    showState("error", "Не удалось загрузить данные: " + error.message + ". Запустите сайт через HTTP и повторите.");
  } finally {
    loading = false;
    document.querySelectorAll(".content-retry").forEach(button => { button.disabled = false; });
  }
}
export function initContent() {
  document.querySelectorAll(".content-retry").forEach(button => button.addEventListener("click", reloadContent));
}
