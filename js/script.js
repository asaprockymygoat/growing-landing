// ЛР №8 (Задания 2, 4) и ЛР №9 (Задания 2, 11). Объект developer
const developer = {
  name: "Aiana",
  position: "Frontend-разработчик",
  age: 17,
  projectCount: 2,
  monthsLearning: 5,
  isAvailable: true,
  contacts: {
    email: "sigmaiana.demo@example.com",
    phone: "+996 555 000-000",
    city: "Бишкек"
  },
  // ЛР №9 (Задание 2): массив навыков
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  // ЛР №9 (Задание 11): массив объектов услуг
  services: [
    { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
  ]
};

console.log("--- ЛАБОРАТОРНАЯ РАБОТА №8 ---");
console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);

// ЛР №8 (Задание 3). Проверка типов данных через typeof
console.log("typeof name:", typeof developer.name);
console.log("typeof age:", typeof developer.age);
console.log("typeof projectCount:", typeof developer.projectCount);
console.log("typeof isAvailable:", typeof developer.isAvailable);

// ЛР №8 (Задание 4). Доступ через точку
console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

// ЛР №8 (Задание 5). Доступ через квадратные скобки
console.log("Через скобки name:", developer["name"]);
console.log("Через скобки city:", developer["contacts"]["city"]);

// ЛР №8 (Задание 6). Изменение свойств существующего объекта
console.log("Была профессия:", developer.position);
developer.position = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;

console.log("Новая профессия:", developer.position);
console.log("Новое количество проектов:", developer.projectCount);
console.log("Новое количество месяцев:", developer.monthsLearning);

// ЛР №8 (Задание 7). Добавление новых свойств
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

// ЛР №8 (Задание 8). Проверка наличия ключей через оператор in
console.log('"name" in developer:', "name" in developer);
console.log('"portfolioUrl" in developer:', "portfolioUrl" in developer);
console.log('"contacts" in developer:', "contacts" in developer);
console.log('"email" in developer.contacts:', "email" in developer.contacts);

// ЛР №8 (Задание 9). Сравнение undefined и null
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log('"middleName" in developer:', "middleName" in developer);
console.log('"telegram" in developer.contacts:', "telegram" in developer.contacts);
console.log("middleName === undefined:", developer.middleName === undefined);
console.log("telegram === null:", developer.contacts.telegram === null);

// ЛР №8 (Задание 10). Удаление временного свойства через delete
developer.tempNote = "временная заметка";
delete developer.tempNote;
console.log('"tempNote" in developer:', "tempNote" in developer);
console.log("developer.tempNote:", developer.tempNote);

// ЛР №8 (Задания 11–15). Вывод данных в DOM
document.querySelector("#developer-name").textContent = developer.name;
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = developer.contacts.city;
document.querySelector("#developer-email").textContent = developer.contacts.email;
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

const availabilityElement = document.querySelector("#availability-label");
if (developer.isAvailable === true) {
  availabilityElement.textContent = "Открыта к новым проектам";
} else {
  availabilityElement.textContent = "Сейчас не принимаю проекты";
}

// =========================================================
// ЛАБОРАТОРНАЯ РАБОТА №9
// Массивы и циклы в JavaScript
// =========================================================

console.log("--- ЛАБОРАТОРНАЯ РАБОТА №9 ---");

// ЛР №9 (Задание 1). Анализ Growing Landing:
// Уже выводятся через JS (из ЛР №8): #developer-name, #developer-position,
// #developer-city, #developer-email, #developer-availability, #stat-projects, #stat-experience.
// Динамически формируются в ЛР №9: счётчик #skills-count, бейджи #skills-list и карточки #services-list.
// Вопрос с подвохом: Да, можно, так как const защищает ссылку на сам объект, но не запрещает менять или добавлять его свойства.

// ЛР №9 (Задание 2). Проверка массива developer.skills
console.log("Массив навыков:", developer.skills);
// Вопрос с подвохом: Да, массив в JS — это особый вид объекта, поэтому typeof [] вернёт "object".

// ЛР №9 (Задание 3). Индексы массива
console.log("Первый навык [0]:", developer.skills[0]);
console.log("Третий навык [2]:", developer.skills[2]);
console.log("Последний навык [length - 1]:", developer.skills[developer.skills.length - 1]);
// Вопрос с подвохом: Нумерация элементов начинается с 0, поэтому 5 элементов имеют индексы 0–4, а skills[5] вернёт undefined.

// ЛР №9 (Задание 4). Изменение элемента массива
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill, "| Стало:", developer.skills[2]);
developer.skills[2] = "JavaScript"; // возвращаем исходное значение
// Вопрос с подвохом: Да, элементы массива внутри const-объекта можно свободно изменять.

// ЛР №9 (Задание 5). length и статистика
const skillsCountEl = document.querySelector("#stat-skills");
const statSkillsEl = document.querySelector("#stat-skills");
skillsCountEl.textContent = developer.skills.length;
statSkillsEl.textContent = developer.skills.length;
// Вопрос с подвохом: Потому что первый индекс равен 0, значит последний всегда на единицу меньше количества элементов.

// ЛР №9 (Задание 6). Метод push()
const newSkillsLength = developer.skills.push("React");
console.log("После push новая длина:", newSkillsLength, "| Добавлен:", developer.skills[newSkillsLength - 1]);
// Вопрос с подвохом: Метод push() всегда возвращает новую длину (length) массива.

// ЛР №9 (Задание 7). Метод pop()
const removedSkill = developer.skills.pop();
console.log("Удалён через pop():", removedSkill);
skillsCountEl.textContent = developer.skills.length;
statSkillsEl.textContent = developer.skills.length;
// Вопрос с подвохом: Для пустого массива pop() вернёт undefined.

// ЛР №9 (Задание 8). Цикл for
console.log("Перебор навыков через for:");
for (let i = 0; i < developer.skills.length; i++) {
  console.log(i, developer.skills[i]);
}
// Вопрос с подвохом: При i <= length на последней итерации мы выйдем за границу массива и получим undefined.

// ЛР №9 (Задание 9). Циклы while и for...of
console.log("Перебор навыков через while:");
let j = 0;
while (j < developer.skills.length) {
  console.log(developer.skills[j]);
  j++;
}
// Вопрос с подвохом: Без j++ условие всегда будет истинным и возникнет бесконечный цикл (вкладка зависнет).

console.log("Перебор навыков через for...of:");
for (const skill of developer.skills) {
  console.log(skill);
}

// ЛАБОРАТОРНАЯ РАБОТА №10 — ФУНКЦИИ В JAVASCRIPT
console.log("--- ЛАБОРАТОРНАЯ РАБОТА №10 ---");

// 01. Function Declaration без параметров.
function sayHello() {
  console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 02. name — параметр, строки в вызовах — аргументы.
function greet(name) {
  console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

// 03. Параметры price и quantity получают аргументы при вызове.
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(500, 3);
console.log("Сумма:", total); // 1500

// 04. Возвращаем цену после скидки.
function calculateDiscount(price, percent) {
  return price - price * percent / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log("Цена со скидкой:", finalPrice); // 850

// 05. console.log выводит значение, return возвращает его вызывающему коду.
function printNumber() {
  console.log(10);
}
function returnNumber() {
  return 10;
}
const a = printNumber();
const b = returnNumber();
console.log("Результат printNumber():", a); // undefined
console.log("Результат returnNumber():", b); // 10

// 06. info локальна для функции; developer доступен из внешней области видимости.
function getDeveloperInfo() {
  const info = "Разработчик: " + developer.name;
  return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info доступна только внутри функции.

// 07. Function Expression.
const getProjectCount = function() {
  return developer.projectCount;
};
console.log("Проектов:", getProjectCount());

// 08. Arrow Function с неявным return.
const getExperience = () => developer.monthsLearning;
console.log("Месяцев обучения:", getExperience());

// 09. Три формы объявления функции возвращают одинаковую строку.
function first() {
  return "JavaScript";
}
const second = function() {
  return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());
console.log("Function Declaration доступна до строки объявления благодаря поднятию объявления; const-функции вызывают после инициализации.");

// 10. Передаём developer.skills в функцию и перебираем обычным циклом for.
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log("Навык:", skills[i]);
  }
}
showSkills(developer.skills);

// В этой версии проекта контейнер навыков уже есть как .pill-row.
// Назначаем ему требуемый id и сохраняем существующий класс оформления.
const skillsContainer = document.querySelector(".pill-row");
skillsContainer.id = "skills-list";

// 11. Создаём один бейдж навыка и возвращаем DOM-элемент.
function createSkillTag(skill) {
  const badge = document.createElement("span");
  badge.classList.add("skill");
  badge.textContent = skill;
  return badge;
}

// 12. Очищаем и заполняем список навыков.
function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  container.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    container.appendChild(createSkillTag(skills[i]));
  }
  document.querySelector("#stat-skills").textContent = skills.length;
}

// 13. Создаём карточку услуги из пяти дочерних элементов.
function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("card");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.classList.add("card-text");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);
  return card;
}

// 14. Повторно создаём список карточек по массиву услуг.
function renderServices(services) {
  const container = document.querySelector("#services-list");
  container.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    container.appendChild(createServiceCard(services[i], i));
  }
}

// 15. Четвёртая услуга была добавлена выше в задании 14 лабораторной №9.
// Рендерим массивы, меняем название для проверки обновления и возвращаем исходное.
renderSkills(developer.skills);
renderServices(developer.services);
const originalServiceTitle = developer.services[2].title;
developer.services[2].title = "Интерактивные решения";
renderServices(developer.services);
developer.services[2].title = originalServiceTitle;
renderServices(developer.services);
console.log("Карточек услуг:", developer.services.length);

// Переключение светлой и тёмной темы.
const themeToggle = document.querySelector("#theme-toggle");
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
  console.info("Сохранение темы недоступно в этом режиме браузера.");
}
const initialTheme = savedTheme === "dark" ? "dark" : "light";

document.documentElement.dataset.theme = initialTheme;
document.body.classList.toggle("dark", initialTheme === "dark");
console.log("Кнопка темы:", themeToggle);

function updateThemeButton(theme) {
  const isDark = theme === "dark";
  themeToggle.textContent = isDark ? "☀️" : "☾";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
  themeToggle.title = isDark ? "Включить светлую тему" : "Включить тёмную тему";
}

updateThemeButton(initialTheme);

themeToggle.addEventListener("click", (event) => {
  console.log(event.type, event.target);
  document.body.classList.toggle("dark");
  const nextTheme = document.body.classList.contains("dark") ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    console.info("Тема переключена, но браузер не разрешил сохранить выбор.");
  }
  updateThemeButton(nextTheme);
});
// =========================================================
// ЛАБОРАТОРНАЯ РАБОТА №11 — СОБЫТИЯ И ИНТЕРАКТИВНОСТЬ
// Все 15 шагов: DOM, click, доступность, FAQ и слайдер без innerHTML.
// =========================================================
console.log("--- ЛАБОРАТОРНАЯ РАБОТА №11 ---");

// Задания 1–5. Кнопка найдена через querySelector, click сообщает event,
// body.dark и data-theme синхронно меняют тему и доступное состояние кнопки.
// (Обработчик и проверка classList.contains размещены выше.)

// Задания 6–10. Находим ровно три реальных вопроса и настраиваем аккордеон.
const faqButtons = document.querySelectorAll(".faq-question");
console.log("Вопросов FAQ:", faqButtons.length);
for (const faqButton of faqButtons) {
  console.log("Вопрос FAQ:", faqButton.textContent.trim());
  faqButton.addEventListener("click", () => {
    const currentItem = faqButton.closest(".faq-item");
    const currentAnswer = currentItem.querySelector(".faq-answer");
    const shouldOpen = !currentItem.classList.contains("active");

    for (const otherButton of faqButtons) {
      const otherItem = otherButton.closest(".faq-item");
      const otherAnswer = otherItem.querySelector(".faq-answer");
      otherItem.classList.remove("active");
      otherButton.setAttribute("aria-expanded", "false");
      otherAnswer.hidden = true;
      otherButton.querySelector("span").textContent = "+";
    }

    if (shouldOpen) {
      currentItem.classList.add("active");
      faqButton.setAttribute("aria-expanded", "true");
      currentAnswer.hidden = false;
      faqButton.querySelector("span").textContent = "−";
    }
  });
}

// Задания 11–15. Это учебные, вымышленные отзывы; слайдер ходит по кругу.
const reviews = [
  { text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»", author: "Алина М.", role: "Учебный отзыв (вымышленный)", rating: 5 },
  { text: "«Навигация понятная, а раздел с проектами удобно просматривать на телефоне.»", author: "Тимур К.", role: "Учебный отзыв (вымышленный)", rating: 4 },
  { text: "«Хорошее развитие учебного проекта: всё стало наглядным и интерактивным.»", author: "Мээрим А.", role: "Учебный отзыв (вымышленный)", rating: 5 }
];
let currentIndex = 0;
console.log("Первый отзыв:", reviews[currentIndex]);
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewRole = document.querySelector("#review-role");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
const reviewAvatar = document.querySelector(".review-avatar");
function renderSlide() {
  const review = reviews[currentIndex];
  reviewText.textContent = review.text;
  reviewAuthor.textContent = review.author;
  reviewRole.textContent = review.role;
  reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewStars.setAttribute("aria-label", `Оценка: ${review.rating} из 5`);
  reviewCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
  reviewAvatar.textContent = review.author.split(" ").map(part => part[0]).join("");
}
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}
document.querySelector(".slider-prev").addEventListener("click", prevSlide);
document.querySelector(".slider-next").addEventListener("click", nextSlide);
renderSlide();

// =========================================================
// ЛАБОРАТОРНАЯ РАБОТА №12 — МЕТОДЫ МАССИВОВ И ПОРТФОЛИО
// 12 объектов, локальные изображения, динамические карточки и единое состояние.
// =========================================================
console.log("--- ЛАБОРАТОРНАЯ РАБОТА №12 ---");
const projects = [
  { id: "p01", title: "Creative Studio", description: "Лендинг креативной студии с выразительной типографикой.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2026, image: "images/projects/project-01.svg" },
  { id: "p02", title: "Green Living", description: "Адаптивная страница бренда экологичных товаров.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/projects/project-02.svg" },
  { id: "p03", title: "North Travel", description: "Промостраница путешествий с подборкой маршрутов.", category: "landing", technologies: ["HTML", "CSS", "React"], rating: 5, year: 2026, image: "images/projects/project-03.svg" },
  { id: "p04", title: "Urban Architecture", description: "Портфолио архитектурного бюро и его работ.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/projects/project-04.svg" },
  { id: "p05", title: "Daily Market", description: "Витрина продуктов с понятной навигацией по каталогу.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2026, image: "images/projects/project-05.svg" },
  { id: "p06", title: "Book Nook", description: "Онлайн-магазин книг с карточками и подборками.", category: "shop", technologies: ["HTML", "CSS"], rating: 4, year: 2025, image: "images/projects/project-06.svg" },
  { id: "p07", title: "Forma Wear", description: "Магазин одежды с каталогом сезонной коллекции.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2024, image: "images/projects/project-07.svg" },
  { id: "p08", title: "Home Objects", description: "Каталог предметов для дома и интерьера.", category: "shop", technologies: ["HTML", "CSS"], rating: 4, year: 2023, image: "images/projects/project-08.svg" },
  { id: "p09", title: "Focus Planner", description: "Приложение-планировщик для ежедневных задач.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/projects/project-09.svg" },
  { id: "p10", title: "Weather Notes", description: "Небольшое приложение для заметок о погоде.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/projects/project-10.svg" },
  { id: "p11", title: "Budget Buddy", description: "Личный бюджет с обзором расходов и целей.", category: "app", technologies: ["HTML", "CSS", "React"], rating: 5, year: 2024, image: "images/projects/project-11.svg" },
  { id: "p12", title: "Study Timer", description: "Таймер учебных сессий с перерывами.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2023, image: "images/projects/project-12.svg" }
];
console.log("Всего проектов:", projects.length);

// Задание 04: map и callback возвращают новый массив только названий.
const projectTitles = projects.map(project => project.title);
console.log("Названия проектов:", projectTitles);
// Задание 05: find возвращает проект или undefined; перед чтением проверяем результат.
const foundProject = projects.find(project => project.id === "p05");
const missingProject = projects.find(project => project.id === "p99");
console.log("Проект p05:", foundProject ? foundProject : "Проект не найден");
console.log("Проект p99:", missingProject);
// Задание 06: some и includes проверяют наличие технологии.
const hasReactProject = projects.some(project => project.technologies.includes("React"));
const hasVueProject = projects.some(project => project.technologies.includes("Vue"));
console.log("Есть проект на React:", hasReactProject, "Есть проект на Vue:", hasVueProject);

// Задание 07: создаём карточку только средствами DOM API.
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card", "dynamic-project-card");
  const image = document.createElement("img");
  image.classList.add("project-image");
  image.src = project.image;
  image.alt = `Иллюстрация проекта «${project.title}»`;
  image.loading = "lazy";
  const content = document.createElement("div");
  content.classList.add("project-content");
  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.classList.add("project-description");
  description.textContent = project.description;
  const tags = document.createElement("div");
  tags.classList.add("project-tags");
  project.technologies.forEach(technology => {
    const tag = document.createElement("span");
    tag.textContent = technology;
    tags.appendChild(tag);
  });
  const details = document.createElement("div");
  details.classList.add("project-details");
  const rating = document.createElement("span");
  rating.textContent = `★ ${project.rating} / 5`;
  const year = document.createElement("span");
  year.textContent = String(project.year);
  const category = document.createElement("span");
  category.textContent = project.category === "landing" ? "Лендинг" : project.category === "shop" ? "Магазин" : "Приложение";
  details.append(rating, year, category);
  content.append(title, description, tags, details);
  card.append(image, content);
  return card;
}

let limit = 4;
function renderProjects(projectList, displayLimit = 4) {
  const container = document.querySelector("#projects-list");
  container.textContent = "";
  projectList.slice(0, displayLimit).forEach(project => {
    container.appendChild(createProjectCard(project));
  });
}

// Задания 09–11. Фильтры возвращают новые массивы; сортировка копирует массив.
function filterProjects(projectList, category = "all") {
  if (category === "all") return projectList;
  return projectList.filter(project => project.category === category);
}
function filterByTechnology(projectList, technology = "all") {
  if (technology === "all") return projectList;
  return projectList.filter(project => project.technologies.includes(technology));
}
function sortProjects(projectList, sortBy = "default") {
  const sortedProjects = [...projectList];
  if (sortBy === "title-asc") sortedProjects.sort((first, second) => first.title.localeCompare(second.title, "ru"));
  if (sortBy === "title-desc") sortedProjects.sort((first, second) => second.title.localeCompare(first.title, "ru"));
  if (sortBy === "rating") sortedProjects.sort((first, second) => second.rating - first.rating);
  if (sortBy === "year") sortedProjects.sort((first, second) => second.year - first.year);
  return sortedProjects;
}

const categoryButtons = document.querySelectorAll(".category");
const technologySelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const projectCount = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const portfolioState = { category: "all", technology: "all", sortBy: "default", limit: 4 };

// Задания 12–14. Счётчик, пагинация и пустое состояние используют один результат.
function updateCounter(count) {
  const visibleCount = Math.min(count, portfolioState.limit);
  projectCount.textContent = `Найдено ${count} из ${projects.length} проектов · показано ${visibleCount}`;
}
function showMore() {
  portfolioState.limit += 4;
  limit = portfolioState.limit;
  updateProjects();
}
function updateEmptyState(filteredProjects) {
  emptyState.classList.toggle("hidden", filteredProjects.length !== 0);
  showMoreButton.classList.toggle("hidden", portfolioState.limit >= filteredProjects.length);
}

// Задание 15. Все события меняют состояние и вызывают единую функцию обновления.
function updateProjects() {
  let filteredProjects = filterProjects(projects, portfolioState.category);
  filteredProjects = filterByTechnology(filteredProjects, portfolioState.technology);
  filteredProjects = sortProjects(filteredProjects, portfolioState.sortBy);
  renderProjects(filteredProjects, portfolioState.limit);
  updateCounter(filteredProjects.length);
  updateEmptyState(filteredProjects);
}
categoryButtons.forEach(button => {
  button.addEventListener("click", event => {
    const selectedButton = event.currentTarget;
    portfolioState.category = selectedButton.dataset.category;
    portfolioState.limit = 4;
    limit = 4;
    categoryButtons.forEach(categoryButton => {
      const isSelected = categoryButton === selectedButton;
      categoryButton.classList.toggle("active", isSelected);
      categoryButton.setAttribute("aria-pressed", String(isSelected));
    });
    updateProjects();
  });
});
technologySelect.addEventListener("change", event => {
  portfolioState.technology = event.currentTarget.value;
  portfolioState.limit = 4;
  limit = 4;
  updateProjects();
});
sortSelect.addEventListener("change", event => {
  portfolioState.sortBy = event.currentTarget.value;
  portfolioState.limit = 4;
  limit = 4;
  updateProjects();
});
showMoreButton.addEventListener("click", showMore);
updateProjects();

// Функциональность приветствия из лабораторной №10: параметр → return → textContent.
function makeGreeting(name = "будущий разработчик") {
  const cleanName = name.trim();
  return `Привет, ${cleanName || "будущий разработчик"}! Рада знакомству. 👋`;
}
const visitorNameInput = document.querySelector("#visitor-name");
const greetButton = document.querySelector("#greet-button");
greetButton.addEventListener("click", () => {
  document.querySelector("#greeting-message").textContent = makeGreeting(visitorNameInput.value);
});
visitorNameInput.addEventListener("keydown", event => {
  if (event.key === "Enter") greetButton.click();
});


