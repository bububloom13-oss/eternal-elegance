/**
 * Dekorasi dan interaksi tambahan. Bisa dimatikan satu per satu lewat data.js (opsional):
 *   effects: { ornaments: true, petals: true, nav: true }
 */
(function () {
  "use strict";

  if (!window.EternalElegance || new URLSearchParams(location.search).has("cek")) return;
  const { data } = window.EternalElegance;
  const effects = { ornaments: true, petals: true, nav: true, ...data.effects };
  const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  /* ---------- Ornamen ranting bunga (digambar sendiri dengan SVG) ---------- */
  function sprigMarkup() {
    const leaf = (x, y, angle, size) =>
      `<path class="leaf" transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" d="M0 0C8-9 22-9 32 0C22 9 8 9 0 0ZM0 0H26"/>`;
    const flower = (x, y, size) =>
      `<g transform="translate(${x} ${y}) scale(${size})">` +
      [0, 72, 144, 216, 288].map((a) => `<path class="petal-line" transform="rotate(${a})" d="M0 0C-12-8-11-24 0-24C11-24 12-8 0 0Z"/>`).join("") +
      `<circle r="4"/></g>`;
    return `<path d="M4 4C40 24 58 60 66 150M4 4C38 16 80 22 150 30"/>` +
      leaf(26, 19, 62, .9) + leaf(44, 40, -8, 1) + leaf(57, 72, 128, .9) + leaf(62, 100, 38, .8) +
      leaf(48, 15, -38, .8) + leaf(86, 22, 40, .9) + leaf(112, 26, -30, .7) +
      flower(36, 30, 1) + flower(150, 31, .55) + flower(66, 150, .5);
  }

  function addSprigs(host) {
    ["tl", "br"].forEach((corner) => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 170 170");
      svg.setAttribute("class", `sprig sprig--${corner}`);
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = sprigMarkup(); // isi tetap, bukan dari data tamu
      host.classList.add("has-sprig");
      host.prepend(svg);
    });
  }

  if (effects.ornaments) {
    $$("#cover, .intro, [aria-labelledby=couple-title], [aria-labelledby=countdown-title], #gift, .closing").forEach(addSprigs);
    $$(".section > h2").forEach((h) => h.classList.add("flourish"));
  }

  /* ---------- Simpan acara ke Google Calendar ---------- */
  const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
  $$("#events .event").forEach((card, i) => {
    const event = data.events[i];
    const start = Date.parse(event.start);
    if (Number.isNaN(start)) return;
    let end = Date.parse(event.start.slice(0, 11) + event.end + ":00" + event.start.slice(19));
    if (!(end > start)) end = start + 2 * 3600 * 1000;
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `${event.name} ${data.couple.groom.nickname} & ${data.couple.bride.nickname}`,
      dates: `${stamp(start)}/${stamp(end)}`,
      location: `${event.venue}, ${event.address}`
    });
    const link = make("a", "button button--ghost", "Simpan ke Kalender");
    link.href = `https://calendar.google.com/calendar/render?${params}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    card.append(link);
  });

  /* ---------- Garis progres baca ---------- */
  const progress = make("div", "progress");
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
  }, { passive: true });

  /* ---------- Menu navigasi bawah ---------- */
  function buildNav() {
    const items = [
      ["hero-title", "Awal", "M4 11l8-7 8 7v9H4z"],
      ["couple-title", "Mempelai", "M12 20S4 15 4 9.5C4 5 10 4 12 8c2-4 8-3 8 1.500C20 15 12 20 12 20z"],
      ["event-title", "Acara", "M5 6h14v14H5zM5 10h14M9 3v5M15 3v5"],
      ["gallery-title", "Galeri", "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4"],
      ["rsvp-title", "RSVP", "M4 6h16v12H4zM4 7l8 6 8-6"],
      ["gift-title", "Hadiah", "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C6 7 7 2 12 7c5-5 6 0 0 0"]
    ].filter(([id]) => { const el = document.getElementById(id); return el && !el.closest("section").hidden; });

    const nav = make("nav", "dock");
    nav.setAttribute("aria-label", "Navigasi undangan");
    const pairs = items.map(([id, label, path]) => {
      const button = make("button");
      button.type = "button";
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
      button.append(make("span", "", label));
      const section = document.getElementById(id).closest("section");
      button.addEventListener("click", () => section.scrollIntoView({ behavior: motion ? "smooth" : "auto" }));
      nav.append(button);
      return [section, button];
    });
    document.body.append(nav);
    document.body.classList.add("has-dock");

    const spy = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        pairs.forEach(([section, button]) => {
          if (section === e.target) button.setAttribute("aria-current", "true");
          else button.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    pairs.forEach(([section]) => spy.observe(section));

    // Sembunyikan saat mengetik, agar tidak menutupi formulir di atas keyboard
    const typing = (on) => (e) => { if (e.target.matches("input, textarea, select")) nav.classList.toggle("is-away", on); };
    document.addEventListener("focusin", typing(true));
    document.addEventListener("focusout", typing(false));
  }

  /* ---------- Kelopak berjatuhan ---------- */
  function buildPetals() {
    const layer = make("div", "petals");
    layer.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 14; i++) {
      const petal = make("i");
      const size = 7 + Math.random() * 9;
      petal.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size * 1.3}px;` +
        `animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 14}s;` +
        `--drift:${-60 + Math.random() * 120}px`;
      layer.append(petal);
    }
    document.body.append(layer);
    document.addEventListener("visibilitychange", () => layer.classList.toggle("is-paused", document.hidden));
  }

  document.addEventListener("invitation:open", () => {
    if (effects.nav) buildNav();
    if (effects.petals && motion) buildPetals();
    if (motion) $(".hero").classList.add("is-live");
  });

  if (!motion) return;

  /* ---------- Muncul bergantian: foto galeri, kartu, dan judul ---------- */
  const targets = $$("#gallery button, .gift, .flourish, .event");
  const observer = new IntersectionObserver((entries) => {
    let order = 0;
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("is-seen");
      if (!el.matches(".flourish, .event")) {
        el.animate([{ opacity: 0, transform: "scale(.92)" }, { opacity: 1, transform: "none" }],
          { duration: 700, delay: 90 * order++, easing: "ease-out", fill: "backwards" });
      }
      observer.unobserve(el);
    });
  }, { threshold: 0.2 });
  targets.forEach((el) => observer.observe(el));

  /* ---------- Angka countdown berdenyut ---------- */
  const seconds = $('[data-unit="seconds"]');
  new MutationObserver(() => {
    seconds.animate([{ opacity: .3, transform: "translateY(-.25rem)" }, { opacity: 1, transform: "none" }], 400);
  }).observe(seconds, { childList: true });

  /* ---------- Taburan kelopak setelah formulir berhasil ---------- */
  function burst(origin) {
    const box = origin.getBoundingClientRect();
    for (let i = 0; i < 24; i++) {
      const bit = make("i", "bit");
      bit.style.left = `${box.left + box.width / 2}px`;
      bit.style.top = `${box.top + box.height / 2}px`;
      document.body.append(bit);
      const angle = Math.random() * Math.PI * 2;
      const reach = 50 + Math.random() * 100;
      bit.animate([
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        { transform: `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach + 60}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }
      ], { duration: 1200, easing: "cubic-bezier(.2,.7,.4,1)" }).onfinish = () => bit.remove();
    }
  }
  $$(".form").forEach((form) => {
    const status = form.querySelector(".form__status");
    new MutationObserver(() => {
      if (/^(Terima kasih|Demo berhasil)/.test(status.textContent)) burst(form.querySelector(".button"));
    }).observe(status, { childList: true });
  });
})();
