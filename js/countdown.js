/** Hitung mundur menuju weddingDate. */
(function () {
  "use strict";

  const box = document.getElementById("countdown");
  if (!window.EternalElegance || !box) return;
  const { data } = window.EternalElegance;
  const message = document.getElementById("countdown-message");
  const target = Date.parse(data.weddingDate);

  // Waktu selesai acara terakhir: tanggal & zona dari "start", jam dari "end"
  const finish = Math.max(target, ...data.events.map((e) => {
    const end = Date.parse(e.start.slice(0, 11) + e.end + ":00" + e.start.slice(19));
    return Number.isNaN(end) ? Date.parse(e.start) : end;
  }));

  const units = {};
  box.querySelectorAll("[data-unit]").forEach((el) => { units[el.dataset.unit] = el; });

  let timer;

  function showMessage(text) {
    box.hidden = true;
    message.hidden = false;
    message.textContent = text;
  }

  function tick() {
    const now = Date.now();
    const left = target - now;

    if (Number.isNaN(target)) {
      showMessage("Tanggal acara belum diatur.");
      clearInterval(timer);
    } else if (left <= 0) {
      if (now < finish) {
        showMessage(data.texts.eventOngoing || "Hari bahagia telah tiba.");
      } else {
        showMessage(data.texts.eventPassed || "Acara telah berlangsung.");
        clearInterval(timer);
      }
    } else {
      const total = Math.floor(left / 1000);
      units.days.textContent = Math.floor(total / 86400);
      units.hours.textContent = String(Math.floor(total / 3600) % 24).padStart(2, "0");
      units.minutes.textContent = String(Math.floor(total / 60) % 60).padStart(2, "0");
      units.seconds.textContent = String(total % 60).padStart(2, "0");
    }
  }

  timer = setInterval(tick, 1000);
  tick();
})();
