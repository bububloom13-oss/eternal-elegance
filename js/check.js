/** Mode cek (?cek=1): memastikan data.js dan semua foto terbaca. */
(function () {
  "use strict";

  const panel = document.getElementById("check");
  if (!window.EternalElegance || !new URLSearchParams(location.search).has("cek")) return;

  const { data } = window.EternalElegance;
  panel.hidden = false;
  document.getElementById("cover").hidden = true;
  document.getElementById("invitation").hidden = true;
  document.documentElement.classList.remove("is-locked");
  document.getElementById("invitation").inert = false;

  const status = document.getElementById("status");

  function addStatus(ok, label) {
    const li = document.createElement("li");
    li.textContent = (ok ? "✓ " : "✗ ") + label;
    li.className = ok ? "ok" : "fail";
    status.appendChild(li);
  }

  function checkImage(src) {
    const img = new Image();
    img.onload = () => addStatus(true, src);
    img.onerror = () => addStatus(false, src + " tidak ditemukan");
    img.src = src;
  }

  addStatus(true, "data.js terbaca");
  addStatus(!Number.isNaN(Date.parse(data.weddingDate)), "Format tanggal pernikahan");
  [
    data.images.hero, data.images.closing, data.images.openGraph,
    data.couple.groom.photo, data.couple.bride.photo,
    ...data.loveStory.map((s) => s.photo),
    ...data.gallery.map((g) => g.src)
  ].forEach(checkImage);
})();
