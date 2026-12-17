import certificates from "../data/certificates.js";
import { loadTemplate } from "../components.js";

export async function renderCertificates() {
  const template = await loadTemplate("components/certificate-card.html");
  const track = document.getElementById("track-sertifikat");
  certificates.forEach((item) => {
    const card = template.cloneNode(true);
    card.querySelector("h3").textContent = item.title;
    const img = card.querySelector("img");
    img.setAttribute("src", item.image);
    img.alt = item.alt;
    track.appendChild(card);
  });
}
