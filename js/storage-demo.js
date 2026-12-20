const button = document.querySelector("#storage-test");
const output = document.querySelector("#storage-output");
if (location.port !== "8001") {
  button.disabled = true;
  output.textContent = "Откройте страницу на отдельном порту 8001.";
}
button.addEventListener("click", () => {
  if (location.port !== "8001") return;
  try {
    const store = localStorage;
    store.setItem("storage-demo", "42");
    const lines = ["getItem: " + store.getItem("storage-demo"), "length: " + store.length,
      "key(0): " + store.key(0)];
    store.removeItem("storage-demo");
    lines.push("После removeItem: " + store.getItem("storage-demo"));
    store.setItem("storage-demo", "42");
    store.clear();
    lines.push("После clear: " + store.length);
    output.textContent = lines.join("\n");
  } catch (error) { output.textContent = error.message; }
});
