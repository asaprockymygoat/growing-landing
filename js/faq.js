export function initFAQ() {
  const buttons = [...document.querySelectorAll(".faq-question")];
  function set(button, open) {
    button.setAttribute("aria-expanded", String(open));
    document.getElementById(button.getAttribute("aria-controls")).hidden = !open;
    button.closest(".faq-item").classList.toggle("active", open);
    button.querySelector("span").textContent = open ? "−" : "+";
  }
  buttons.forEach(button => button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    buttons.forEach(item => set(item, item === button && open));
  }));
}
