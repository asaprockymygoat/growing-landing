import { API, requestJSON } from "./api.js";
const button = document.querySelector("#run-api-demo");
const output = document.querySelector("#api-results");
button.addEventListener("click", async () => {
  button.disabled = true;
  output.textContent = "";
  const post = { title: "Demo", body: "Growing Landing", userId: 1 };
  const headers = { "Content-Type": "application/json; charset=UTF-8" };
  try {
    for (const method of ["GET", "POST", "PUT", "PATCH", "DELETE"]) {
      const url = API + "/posts" + (method === "POST" ? "" : "/1");
      const options = { method };
      if (["POST", "PUT", "PATCH"].includes(method)) {
        options.headers = headers;
        options.body = JSON.stringify(method === "PATCH" ? { title: "New" } : post);
      }
      try {
        const result = await requestJSON(url, options);
        console.log(method, result);
        output.textContent += method + "\n" + JSON.stringify(result, null, 2) + "\n\n";
      } catch (error) {
        console.error(method, error);
        output.textContent += method + ": " + error.message + "\n";
      }
    }
  } finally { button.disabled = false; }
});
