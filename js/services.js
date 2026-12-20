export function setServices(services) {
  const list = document.querySelector("#services-list");
  list.replaceChildren();
  services.forEach((service, index) => {
    const card = document.createElement("article");
    card.className = "card service-card";
    const icon = document.createElement("span");
    icon.className = "service-icon";
    icon.textContent = service.icon;
    const number = document.createElement("span");
    number.className = "card-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = service.title;
    const description = document.createElement("p");
    description.textContent = service.description;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button button-outline service-action";
    button.textContent = "Заказать ↗";
    button.addEventListener("click", () => {
      document.querySelector("#contact-service").value = service.value;
      document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
      document.querySelector("#contact-name").focus({ preventScroll: true });
    });
    card.append(icon, number, title, description, button);
    list.appendChild(card);
  });
}
