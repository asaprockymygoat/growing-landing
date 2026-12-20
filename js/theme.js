import { read, write } from "./storage.js";
export function initTheme() {
  const button = document.querySelector("#theme-toggle");
  function apply(dark) {
    document.body.classList.toggle("dark", dark);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    button.textContent = dark ? "☀" : "☾";
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute("aria-label", dark ? "Светлая тема" : "Тёмная тема");
  }
  apply(read("portfolio-theme") === "dark");
  button.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    apply(dark);
    write("portfolio-theme", dark ? "dark" : "light");
  });
}
