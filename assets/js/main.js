import { includeComponents } from "./components.js";
import { renderResume } from "./components/resume.js";
import { renderCertificates } from "./components/certificate.js";
import { renderProjects, initLiveDemoFilter } from "./components/project.js";
import { initSlider } from "./slider.js";
import { initTheme } from "./theme.js";
import { initLang } from "./language.js";
import { initCertModal, initImageModal } from "./modal.js";
import { initMenuToggle } from "./navigation.js";
import { initScrollReveal } from "./animation.js";

async function init() {
  await includeComponents();
  await Promise.all([renderResume(), renderCertificates(), renderProjects()]);

  const slider = (name) =>
    initSlider({
      trackId: `track-${name}`,
      dotsId: `dots-${name}`,
      prevId: `btn-prev-${name}`,
      nextId: `btn-next-${name}`,
    });
  const projectSlider = slider("projek");
  slider("sertifikat");
  initLiveDemoFilter(projectSlider);

  initTheme();
  initLang();
  initCertModal();
  initImageModal();
  initMenuToggle();
  initScrollReveal();

  // Konten dimuat belakangan, jadi tautan #section perlu digulir ulang
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

init().catch((error) => console.error(error));
