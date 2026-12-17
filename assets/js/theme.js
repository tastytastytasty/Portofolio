export function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");

  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    if (icon) icon.className = "bx bx-sun";
  }

  if (btn) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      if (icon) icon.className = isLight ? "bx bx-sun" : "bx bx-moon";
      localStorage.setItem("theme", isLight ? "light" : "dark");
    });
  }
}
