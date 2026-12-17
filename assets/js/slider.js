export function initSlider({ trackId, dotsId, prevId, nextId }) {
  const track = document.getElementById(trackId);
  const dotsContainer = document.getElementById(dotsId);
  const btnPrev = document.getElementById(prevId);
  const btnNext = document.getElementById(nextId);

  if (!track || !dotsContainer || !btnPrev || !btnNext) return;

  let current = 0;
  let visibleCount;
  let total;
  let dots;
  let visibleCards = [];

  function getVisibleCards() {
    return Array.from(track.children).filter(
      (card) => card.style.display !== "none",
    );
  }

  function getVisibleCount() {
    return window.innerWidth < 768 ? 1 : 2;
  }

  function buildDots() {
    visibleCards = getVisibleCards();
    dotsContainer.innerHTML = "";
    visibleCount = getVisibleCount();
    total = Math.ceil(visibleCards.length / visibleCount) || 1;
    current = 0;
    track.style.transform = "translateX(0)";

    for (let i = 0; i < total; i++) {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goTo(i));
      dotsContainer.appendChild(dot);
    }

    dots = dotsContainer.querySelectorAll(".dot");
  }

  function goTo(idx) {
    current = idx;
    const totalCards = visibleCards.length;

    if (totalCards === 0) return;

    let startIndex = current * visibleCount;
    if (startIndex + visibleCount > totalCards) {
      startIndex = Math.max(totalCards - visibleCount, 0);
    }

    track.style.transform = "translateX(0)";

    const trackLeft = track.getBoundingClientRect().left;
    const cardLeft = visibleCards[startIndex].getBoundingClientRect().left;
    const offset = cardLeft - trackLeft;

    track.style.transform = `translateX(-${offset}px)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  function next() {
    goTo((current + 1) % total);
  }
  function prev() {
    goTo((current - 1 + total) % total);
  }

  btnPrev.addEventListener("click", prev);
  btnNext.addEventListener("click", next);

  buildDots();
  window.addEventListener("resize", buildDots);

  return { refresh: buildDots };
}
