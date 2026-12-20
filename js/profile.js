export function initProfile() {
  const developer = {
    name: "Aiana", position: "JavaScript Developer", city: "Бишкек",
    email: "student.demo@example.com", projectCount: 3, monthsLearning: 7,
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
  };
  const values = {
    "#developer-name": developer.name, "#developer-position": developer.position,
    "#developer-city": developer.city, "#developer-email": developer.email,
    "#stat-projects": developer.projectCount, "#stat-experience": developer.monthsLearning,
    "#stat-skills": developer.skills.length
  };
  for (const [selector, value] of Object.entries(values)) document.querySelector(selector).textContent = value;
  document.querySelector(".pill-row").replaceChildren(...developer.skills.map(skill => {
    const tag = document.createElement("span");
    tag.textContent = skill;
    return tag;
  }));
}
