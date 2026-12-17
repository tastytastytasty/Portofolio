import id from "./translations/id.js";
import en from "./translations/en.js";
import ja from "./translations/ja.js";

const translations = { id, en, ja };
const cvFiles = {
  id: "img/CV M Akmal Web Dev.pdf",
  en: "img/CV M Akmal Web Dev EN.pdf",
  ja: "img/CV M Akmal Web Dev JP.pdf",
};
let currentLang = "id";

// Language Toggle
export function applyLang(lang) {
  const t = translations[lang] || translations["id"];

  document.querySelectorAll("[data-lgn]").forEach((el) => {
    const key = el.getAttribute("data-lgn");
    if (t[key]) el.innerHTML = t[key];
  });

  document.querySelectorAll("[data-lgn-place]").forEach((el) => {
    const key = el.getAttribute("data-lgn-place");
    if (t[key]) el.placeholder = t[key];
  });

  document.querySelectorAll("[data-lgn-value]").forEach((el) => {
    const key = el.getAttribute("data-lgn-value");
    if (t[key]) el.value = t[key];
  });

  const cvLink = document.getElementById("cv-download");
  if (cvLink && cvFiles[lang]) {
    cvLink.href = cvFiles[lang];
    cvLink.setAttribute("download", "");
  }

  document.documentElement.setAttribute("lang", lang);
}

export function setLang(lang) {
  localStorage.setItem("lang", lang);
  applyLang(lang);
  currentLang = lang;

  document.querySelectorAll(".lang-switcher button").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
}

export const getLang = () => currentLang;

export function initLang() {
  document.querySelectorAll(".lang-switcher button").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
  const savedLang = localStorage.getItem("lang") || "id";
  setLang(savedLang);
}
