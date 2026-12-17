import { applyLang, getLang } from "./language.js";

// Cert Modal
export function initCertModal() {
  const certModal = document.getElementById("cert-modal");
  const certModalImg = document.getElementById("cert-modal-img");
  const certModalClose = document.getElementById("cert-modal-close");
  const certImages = document.querySelectorAll(".sertifikat-row img");

  if (!certModal || !certModalImg || !certModalClose) return;

  certImages.forEach((img) => {
    img.addEventListener("click", () => {
      certModalImg.src = img.src;
      certModalImg.alt = img.alt;
      certModal.style.display = "flex";
    });
  });

  certModalClose.addEventListener("click", (e) => {
    e.stopPropagation();
    certModal.style.display = "none";
  });

  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) {
      certModal.style.display = "none";
    }
  });
}

// Image Modal
export function initImageModal() {
  const modal = document.getElementById("img-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalDesc = document.getElementById("modal-desc");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");
  const modalTitle = document.getElementById("modal-title");
  const modalChips = document.getElementById("modal-chips");
  const modalDemoBtn = document.getElementById("btn-modal-demo");
  const btnMore = document.getElementById("btn-selengkapnya");
  const detailPanel = document.getElementById("modal-detail");
  const detailAlasan = document.getElementById("detail-alasan");
  const detailStack = document.getElementById("detail-stack");
  const detailTahun = document.getElementById("detail-tahun");
  const detailDurasi = document.getElementById("detail-durasi");
  const detailPeran = document.getElementById("detail-peran");

  if (
    !modal ||
    !modalClose ||
    !modalImg ||
    !modalDesc ||
    !modalPrev ||
    !modalNext
  )
    return;

  let currentImages = [];
  let currentIndex = 0;

  function showImage(index) {
    currentIndex = index;
    modalImg.src = currentImages[currentIndex];

    const hasMultiple = currentImages.length > 1;
    modalPrev.style.display = hasMultiple ? "flex" : "none";
    modalNext.style.display = hasMultiple ? "flex" : "none";

    const counter = document.getElementById("modal-counter");
    if (counter) {
      counter.textContent = hasMultiple
        ? `${currentIndex + 1} / ${currentImages.length}`
        : "";
    }
  }

  function openModal(card) {
    detailPanel.classList.remove("expanded");
    btnMore.classList.remove("expanded");
    btnMore
      .querySelector("span")
      .setAttribute("data-lgn", "modal_selengkapnya");
    btnMore.querySelector("i").className = "bx bx-chevron-down";

    const raw = card.dataset.images;
    currentImages = raw ? JSON.parse(raw) : [card.querySelector("img").src];
    showImage(0);

    modalDesc.textContent = card.querySelector("p").textContent;
    modalTitle.textContent = card.dataset.title;

    const chips = card.dataset.chips ? JSON.parse(card.dataset.chips) : [];
    modalChips.innerHTML = chips
      .map((c) => `<span class="chip">${c}</span>`)
      .join("");

    const demoLink = card.dataset.demo;
    if (demoLink) {
      modalDemoBtn.href = demoLink;
      modalDemoBtn.style.display = "inline-flex";
    } else {
      modalDemoBtn.style.display = "none";
    }

    detailAlasan.setAttribute("data-lgn", card.dataset.alasanLgn);
    detailDurasi.setAttribute("data-lgn", card.dataset.durasiLgn);
    detailPeran.setAttribute("data-lgn", card.dataset.peranLgn);

    detailTahun.textContent = card.dataset.tahun;

    const stack = card.dataset.stack ? JSON.parse(card.dataset.stack) : {};
    detailStack.innerHTML = Object.entries(stack)
      .map(
        ([kat, items]) => `
      <div class="stack-group">
        <p class="stack-group-label">${kat}</p>
        <div class="stack-chips">
          ${items.map((i) => `<span class="stack-chip">${i}</span>`).join("")}
        </div>
      </div>
    `,
      )
      .join("");

    applyLang(getLang());

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  document.querySelectorAll("#track-projek .row img").forEach((img) => {
    img.addEventListener("click", () => {
      openModal(img.closest(".row"));
    });
  });

  modalPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    showImage((currentIndex - 1 + currentImages.length) % currentImages.length);
  });

  modalNext.addEventListener("click", (e) => {
    e.stopPropagation();
    showImage((currentIndex + 1) % currentImages.length);
  });

  btnMore.addEventListener("click", () => {
    const isExpanded = detailPanel.classList.toggle("expanded");
    btnMore.classList.toggle("expanded", isExpanded);
    btnMore
      .querySelector("span")
      .setAttribute(
        "data-lgn",
        isExpanded ? "modal_lebih_sedikit" : "modal_selengkapnya",
      );
    btnMore.querySelector("i").className = isExpanded
      ? "bx bx-chevron-up"
      : "bx bx-chevron-down";
    applyLang(getLang());
  });

  function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeModal();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}
