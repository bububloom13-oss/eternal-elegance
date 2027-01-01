/** Inti aplikasi: membaca data.js lalu mengisi halaman. */
(function () {
  "use strict";

  if (typeof WEDDING_DATA === "undefined") {
    document.body.textContent = "Konfigurasi gagal dimuat. Periksa penulisan di js/data.js.";
    return;
  }

  const data = WEDDING_DATA;

  /** Ambil nilai dari path, contoh: "couple.groom.nickname" */
  function get(path) {
    return path.split(".").reduce((obj, key) => (obj == null ? obj : obj[key]), data);
  }

  /** Nama tamu dari ?to=..., aman karena hanya ditulis lewat textContent */
  function getGuestName() {
    const raw = new URLSearchParams(window.location.search).get("to") || "";
    const clean = raw.replace(/\s+/g, " ").trim().slice(0, 60);
    return clean || data.site.defaultGuest;
  }

  function formatDate(iso) {
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
      timeZone: data.site.timeZone
    }).format(new Date(iso));
  }

  function render() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      el.textContent = get(el.dataset.bind) ?? "";
    });
    document.querySelectorAll("[data-src]").forEach((el) => {
      el.src = get(el.dataset.src);
    });
    document.querySelectorAll("[data-date]").forEach((el) => {
      el.textContent = formatDate(get(el.dataset.date));
    });
    document.querySelectorAll("[data-guest]").forEach((el) => {
      el.textContent = getGuestName();
    });
    document.title = `Undangan Pernikahan ${data.couple.groom.nickname} & ${data.couple.bride.nickname}`;
  }

  /** Dipakai juga oleh modul JS lain */
  window.EternalElegance = { data, get, formatDate, getGuestName };

  // Posisi fokus foto utama, agar wajah tidak terpotong
  document.documentElement.style.setProperty("--hero-position", data.images.heroPosition || "center");

  render();
})();
