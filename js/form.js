import { read, write, remove } from "./storage.js";
const $ = selector => document.querySelector(selector);
export function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => success ? resolve("Заявка принята в деморежиме.") : reject(new Error("Ошибка отправки. Данные сохранены, попробуйте ещё раз.")), 1500);
  });
}
export function initForm() {
  const form = $("#contact-form");
  const name = $("#contact-name"), email = $("#contact-email"), phone = $("#contact-phone");
  const service = $("#contact-service"), message = $("#contact-message"), agreement = $("#contact-agreement");
  const button = $("#send-btn"), status = $("#form-feedback"), spinner = $("#form-spinner");
  let sending = false;
  const fields = [[name, "#name-error"], [email, "#email-error"], [phone, "#phone-error"],
    [service, "#service-error"], [message, "#message-error"], [agreement, "#agreement-error"]];
  function result(input, error, valid, text) {
    $(error).textContent = valid ? "" : text;
    input.classList.toggle("invalid", !valid);
    input.classList.toggle("valid", valid);
    input.setAttribute("aria-invalid", String(!valid));
    return valid;
  }
  function validate() {
    const digits = phone.value.replace(/[\s()-]/g, "");
    return [
      result(name, "#name-error", /^[\p{L}][\p{L} -]{1,49}$/u.test(name.value.trim()), "Введите имя от 2 до 50 букв."),
      result(email, "#email-error", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), "Введите корректный email."),
      result(phone, "#phone-error", /^\+996\d{9}$/.test(digits), "Введите +996 и ещё 9 цифр."),
      result(service, "#service-error", !!service.value, "Выберите услугу."),
      result(message, "#message-error", message.value.trim().length >= 10 && message.value.length <= 500, "Введите от 10 до 500 символов."),
      result(agreement, "#agreement-error", agreement.checked, "Подтвердите согласие.")
    ].every(Boolean);
  }
  function count() { $("#message-count").textContent = message.value.length + " / 500"; }
  function setState(type, text) {
    status.classList.remove("loading", "success", "error");
    status.classList.add(type);
    status.hidden = false;
    spinner.hidden = type !== "loading";
    $("#status-text").textContent = text;
    button.disabled = type === "loading";
  }
  message.value = read("draft", "");
  count();
  message.addEventListener("input", () => { write("draft", message.value); count(); });
  phone.addEventListener("input", () => {
    const raw = phone.value.trim();
    // Позволяем набрать код страны целиком, сохраняя промежуточный ввод.
    if (raw.startsWith("+") && "+996".startsWith(raw)) return;
    let digits = raw.replace(/\D/g, "");
    if (raw.startsWith("+996") || (digits.length > 9 && digits.startsWith("996"))) digits = digits.slice(3);
    digits = digits.slice(0, 9);
    phone.value = digits ? "+996 (" + digits.slice(0, 3) + (digits.length > 3 ? ") " + digits.slice(3, 6) : "") + (digits.length > 6 ? "-" + digits.slice(6) : "") : "";
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;
    if (!validate()) {
      setState("error", "Проверьте отмеченные поля.");
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const success = $("#demo-result").value === "success";
    const controls = [...form.elements].filter(control => !control.disabled);
    sending = true;
    setState("loading", "Отправляем…");
    controls.forEach(control => { control.disabled = true; });
    try {
      const confirmation = await sendForm(success);
      // Данные формы остаются локальными и никуда не отправляются.
      void data;
      form.reset();
      fields.forEach(([input, error]) => {
        input.classList.remove("valid", "invalid");
        input.removeAttribute("aria-invalid");
        $(error).textContent = "";
      });
      remove("draft");
      count();
      setState("success", confirmation);
    } catch (error) {
      setState("error", error.message);
    } finally {
      sending = false;
      controls.forEach(control => { control.disabled = false; });
    }
  });
}
