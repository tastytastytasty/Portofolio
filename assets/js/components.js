async function fetchHtml(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Gagal memuat ${path} (${res.status})`);
  const template = document.createElement("template");
  template.innerHTML = await res.text();
  return template.content;
}

// Ganti setiap placeholder [data-include] dengan isi file komponennya
export async function includeComponents() {
  const slots = [...document.querySelectorAll("[data-include]")];
  const parts = await Promise.all(slots.map((s) => fetchHtml(s.dataset.include)));
  slots.forEach((slot, i) => slot.replaceWith(parts[i]));
}

// Ambil elemen pertama di dalam <template> milik sebuah file kartu
export async function loadTemplate(path) {
  const file = await fetchHtml(path);
  return file.querySelector("template").content.firstElementChild;
}
