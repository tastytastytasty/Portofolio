import resume from "../data/resume.js";
import { loadTemplate } from "../components.js";

export async function renderResume() {
  const template = await loadTemplate("components/resume-card.html");
  const list = document.querySelector(".resume-content");
  resume.forEach((item) => {
    const card = template.cloneNode(true);
    card.querySelector("h6").dataset.lgn = item.dateKey;
    card.querySelector("h4").dataset.lgn = item.titleKey;
    card.querySelector("p").dataset.lgn = item.descKey;
    card.querySelector("h5").dataset.lgn = item.orgKey;
    list.appendChild(card);
  });
}
