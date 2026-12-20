import { countVisit } from "./storage.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initProjects } from "./projects.js";
import { initSlider } from "./reviews.js";
import { initContent, reloadContent } from "./content.js";
import { initBlog, loadBlog } from "./blog.js";
import { initProfile } from "./profile.js";
countVisit();
initProfile();
initTheme();
initFAQ();
initForm();
initProjects();
initSlider();
initContent();
initBlog();
document.querySelector("#greet-button").addEventListener("click", () => {
  const name = document.querySelector("#visitor-name").value.trim() || "будущий разработчик";
  document.querySelector("#greeting-message").textContent = "Привет, " + name + "! Рада знакомству. 👋";
});
document.querySelector("#visitor-name").addEventListener("keydown", event => {
  if (event.key === "Enter") document.querySelector("#greet-button").click();
});
Promise.allSettled([reloadContent(), loadBlog()]);
