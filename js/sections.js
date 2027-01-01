/** Love story, daftar acara, dan animasi muncul saat scroll. */
(function () {
  "use strict";

  if (!window.EternalElegance) return;
  const { data, formatDate } = window.EternalElegance;

  /** Buat elemen dengan teks (aman, tanpa innerHTML) */
  function make(tag, text, className) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  // --- Love story ---
  const timeline = document.getElementById("timeline");
  data.loveStory.forEach((story) => {
    const item = make("li", "", "reveal");
    if (story.photo) {
      const img = make("img");
      img.alt = `Foto ${story.title}`;
      img.loading = "lazy";
      img.width = 900;
      img.height = 700;
      img.src = story.photo;
      item.append(img);
    }
    item.append(
      make("p", story.date || formatDate(data.weddingDate), "eyebrow"),
      make("h3", story.title),
      make("p", story.description)
    );
    timeline.append(item);
  });

  // --- Acara ---
  const clock = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit", minute: "2-digit", timeZone: data.site.timeZone
  });
  const events = document.getElementById("events");

  data.events.forEach((event) => {
    const card = make("article", "", "event reveal");
    const end = event.end ? event.end.replace(":", ".") : "selesai";
    card.append(
      make("h3", event.name),
      make("p", formatDate(event.start)),
      make("p", `${clock.format(new Date(event.start))} – ${end} ${data.site.timeZoneLabel}`, "event__time"),
      make("p", event.venue, "event__venue"),
      make("p", event.address)
    );
    if (event.dressCode) card.append(make("p", `Dress code: ${event.dressCode}`, "event__dress"));
    if (/^https:\/\//.test(event.mapsUrl || "")) {
      const link = make("a", "Buka Google Maps", "button");
      link.href = event.mapsUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Buka Google Maps untuk ${event.name}`);
      card.append(link);
    }
    events.append(card);
  });

  // --- Animasi muncul ---
  const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (motionOk && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("is-hidden");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("is-hidden");
      observer.observe(el);
    });
  }
})();
