import projects from "../data/projects.js";
import { loadTemplate } from "../components.js";

export async function renderProjects() {
  const template = await loadTemplate("components/project-card.html");
  const track = document.getElementById("track-projek");
  projects.forEach((item) => {
    const card = template.cloneNode(true);
    const data = card.dataset;
    data.images = JSON.stringify(item.images);
    data.chips = JSON.stringify(item.chips);
    data.stack = JSON.stringify(item.stack);
    data.tahun = item.year;
    data.durasiLgn = item.durationKey;
    data.peranLgn = item.roleKey;
    data.alasanLgn = item.reasonKey;
    if (item.demo) data.demo = item.demo;
    card.querySelector("i").classList.add(item.icon);
    card.querySelector("h3").textContent = item.title;
    Object.assign(card.querySelector("img"), { alt: item.alt ?? item.title });
    card.querySelector("img").setAttribute("src", item.image);
    card.querySelector(".row-chips").innerHTML = chipsHtml(item.chips);
    card.querySelector("p").dataset.lgn = item.descKey;
    track.appendChild(card);
  });
}

export function chipsHtml(chips) {
  return chips.map((c) => `<span class="chip">${c}</span>`).join("");
}

export function initLiveDemoFilter(sliderInstance) {
  const checkbox = document.getElementById("filter-live-demo");
  const cards = document.querySelectorAll("#track-projek .row");

  if (!checkbox) return;

  checkbox.addEventListener("change", () => {
    const onlyDemo = checkbox.checked;

    cards.forEach((card) => {
      const hasDemo = Boolean(card.dataset.demo);
      card.style.display = onlyDemo && !hasDemo ? "none" : "";
    });

    if (sliderInstance) sliderInstance.refresh();
  });
}
