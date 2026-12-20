let reviews = [];
let currentIndex = 0;
let intervalId = null;
function renderSlide() {
  if (!reviews.length) return;
  const review = reviews[currentIndex];
  document.querySelector("#review-text").textContent = review.text;
  document.querySelector("#review-author").textContent = review.author;
  document.querySelector("#review-role").textContent = review.role;
  document.querySelector(".review-stars").textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  document.querySelector(".review-stars").setAttribute("aria-label", "Оценка " + review.rating + " из 5");
  document.querySelector(".review-avatar").textContent = review.author.split(" ").map(part => part[0]).join("");
  document.querySelector("#review-counter").textContent = String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}
function nextSlide() {
  if (!reviews.length) return;
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}
function stopSlider() { clearInterval(intervalId); intervalId = null; }
function startSlider() {
  if (intervalId !== null || reviews.length < 2) return;
  intervalId = setInterval(nextSlide, 5000);
}
export function initSlider() {
  const slider = document.querySelector(".reviews-slider");
  slider.addEventListener("mouseenter", stopSlider);
  slider.addEventListener("mouseleave", startSlider);
  slider.addEventListener("focusin", stopSlider);
  slider.addEventListener("focusout", event => { if (!slider.contains(event.relatedTarget)) startSlider(); });
  document.querySelector(".slider-next").addEventListener("click", nextSlide);
  document.querySelector(".slider-prev").addEventListener("click", () => {
    if (!reviews.length) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
  });
}
export function setReviews(items) {
  stopSlider();
  reviews = items;
  currentIndex = 0;
  renderSlide();
  startSlider();
}
