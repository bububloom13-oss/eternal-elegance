/** Galeri dan lightbox (tombol, keyboard, dan geser di layar sentuh). */
(function () {
  "use strict";

  const grid = document.getElementById("gallery");
  const dialog = document.getElementById("lightbox");
  if (!window.EternalElegance || !grid || !dialog) return;

  const photos = window.EternalElegance.data.gallery;
  const image = document.getElementById("lightbox-image");
  const count = document.getElementById("lightbox-count");
  let current = 0;
  let startX = null;

  function show(index) {
    current = (index + photos.length) % photos.length; // berputar
    image.src = photos[current].src;
    image.alt = photos[current].alt;
    count.textContent = `${current + 1} / ${photos.length}`;
  }

  photos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Perbesar: ${photo.alt}`);

    const thumb = document.createElement("img");
    thumb.loading = "lazy"; // harus sebelum src
    thumb.decoding = "async";
    thumb.alt = photo.alt;
    thumb.addEventListener("load", () => thumb.classList.add("is-loaded"));
    thumb.src = photo.src;
    button.append(thumb);

    button.addEventListener("click", () => {
      show(index);
      dialog.showModal(); // fokus terkunci dan Escape ditangani browser
      document.documentElement.classList.add("is-locked");
    });
    grid.append(button);
  });

  dialog.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (action === "prev") show(current - 1);
    else if (action === "next") show(current + 1);
    else if (action === "close" || event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("is-locked");
  });

  dialog.addEventListener("touchstart", (event) => {
    startX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });

  dialog.addEventListener("touchend", (event) => {
    if (startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) > 50) show(current + (distance < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });
})();
