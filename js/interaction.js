/** RSVP, buku tamu, dan hadiah digital. */
(function () {
  "use strict";

  if (!window.EternalElegance) return;
  const { data, getGuestName } = window.EternalElegance;
  const config = data.guestForms || {};
  const endpoint = config.endpoint || "";
  const maxGuests = config.maxGuests || 5;
  const DEMO_KEY = "ee-demo-wishes";

  const rsvpForm = document.getElementById("rsvp-form");
  const wishForm = document.getElementById("wish-form");
  const list = document.getElementById("wishes");
  const info = document.getElementById("wishes-info");
  if (!rsvpForm || !wishForm) return;

  document.querySelectorAll("[data-demo]").forEach((el) => { el.hidden = Boolean(endpoint); });

  const guest = getGuestName();
  if (guest !== data.site.defaultGuest) {
    rsvpForm.elements.name.value = guest;
    wishForm.elements.name.value = guest;
  }

  // Jumlah tamu tidak diperlukan bila tidak hadir
  rsvpForm.elements.guests.max = maxGuests;
  rsvpForm.elements.status.addEventListener("change", () => {
    rsvpForm.elements.guests.disabled = rsvpForm.elements.status.value === "Tidak Hadir";
  });

  function demoWishes() {
    try { return JSON.parse(localStorage.getItem(DEMO_KEY)) || []; } catch { return []; }
  }

  async function request(url, options) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      const result = await response.json();
      if (!result.ok) throw new Error(result.error || "Ditolak server");
      return result;
    } finally {
      clearTimeout(timeout);
    }
  }

  async function send(payload) {
    if (!endpoint) {
      if (payload.type === "wish") {
        const wishes = [{ name: payload.name, message: payload.message }, ...demoWishes()].slice(0, 50);
        try { localStorage.setItem(DEMO_KEY, JSON.stringify(wishes)); } catch { /* penyimpanan diblokir */ }
      }
      return;
    }
    // text/plain agar browser tidak melakukan preflight CORS, yang tidak didukung Apps Script
    await request(endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
  }

  function addWish(wish, atTop) {
    const item = document.createElement("li");
    const name = document.createElement("strong");
    const message = document.createElement("p");
    name.textContent = wish.name; // textContent: kode dari tamu tidak dijalankan
    message.textContent = wish.message;
    item.append(name, message);
    if (atTop) list.prepend(item);
    else list.append(item);
  }

  function updateInfo() {
    info.textContent = list.children.length ? "" : "Belum ada ucapan. Jadilah yang pertama.";
    list.hidden = !list.children.length;
  }

  async function loadWishes() {
    try {
      const wishes = endpoint ? (await request(endpoint)).wishes : demoWishes();
      // Ucapan yang baru dikirim tetap berada di atas
      wishes.forEach((wish) => {
        const exists = [...list.children].some((li) =>
          li.firstChild.textContent === wish.name && li.lastChild.textContent === wish.message);
        if (!exists) addWish(wish);
      });
      updateInfo();
    } catch {
      info.textContent = "Daftar ucapan belum bisa dimuat. Muat ulang halaman untuk mencoba lagi.";
    }
  }

  /** Validasi: kembalikan [namaKolom, pesan] atau null */
  const validators = {
    rsvp(v) {
      if (v.name.length < 2) return ["name", "Mohon isi nama Anda."];
      if (!v.status) return ["status", "Mohon pilih kehadiran."];
      const n = Number(v.guests);
      if (v.status !== "Tidak Hadir" && (!Number.isInteger(n) || n < 1 || n > maxGuests)) {
        return ["guests", `Jumlah tamu antara 1 sampai ${maxGuests}.`];
      }
      return null;
    },
    wish(v) {
      if (v.name.length < 2) return ["name", "Mohon isi nama Anda."];
      if (v.message.length < 3) return ["message", "Mohon tulis ucapan Anda."];
      return null;
    }
  };

  function setup(form, type, successText, onSuccess) {
    const status = form.querySelector(".form__status");
    const button = form.querySelector("[type=submit]");

    function report(text, isError) {
      status.textContent = text;
      status.classList.toggle("is-error", Boolean(isError));
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (button.disabled || form.elements.website.value) return; // jebakan bot

      const values = { type };
      new FormData(form).forEach((value, key) => { values[key] = String(value).trim(); });
      if (values.status === "Tidak Hadir") values.guests = "0";

      form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
      const problem = validators[type](values);
      if (problem) {
        const field = form.elements[problem[0]];
        field.setAttribute("aria-invalid", "true");
        field.focus();
        report(problem[1], true);
        return;
      }

      button.disabled = true;
      report("Mengirim…");
      try {
        await send(values);
        report(endpoint ? successText : "Demo berhasil. Data tidak terkirim ke mempelai.");
        onSuccess(values);
      } catch {
        report("Gagal mengirim. Periksa koneksi lalu coba lagi.", true);
      } finally {
        button.disabled = false;
      }
    });
  }

  setup(rsvpForm, "rsvp", "Terima kasih, konfirmasi Anda sudah kami terima.", () => {});
  setup(wishForm, "wish", "Terima kasih atas ucapan dan doanya.", (values) => {
    addWish(values, true);
    updateInfo();
    wishForm.elements.message.value = "";
  });

  loadWishes();
})();

/* --- L. Digital gift --- */
(function () {
  "use strict";

  const section = document.getElementById("gift");
  if (!window.EternalElegance || !section) return;
  const gift = window.EternalElegance.data.gift || {};
  const accounts = gift.accounts || [];
  const toast = document.getElementById("toast");
  const list = document.getElementById("gifts");
  let toastTimer;

  // Tanpa rekening dan alamat, bagian ini disembunyikan
  if (!accounts.length && !gift.shippingAddress) {
    section.hidden = true;
    return;
  }

  function notify(text) {
    clearTimeout(toastTimer);
    toast.textContent = text;
    toast.classList.add("is-visible");
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
  }

  /** Cara lama, untuk browser tanpa Clipboard API (atau alamat http) */
  function legacyCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(area);
    area.select();
    area.setSelectionRange(0, text.length); // iOS
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    area.remove();
    return ok;
  }

  async function copy(text, label) {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = legacyCopy(text);
    }
    notify(ok ? `${label} berhasil disalin` : "Tidak bisa menyalin. Tekan lama pada teks untuk menyalin.");
  }

  function make(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  function card(parts, copyText, buttonText, label) {
    const el = make("article", "", "gift");
    const button = make("button", buttonText, "button");
    button.type = "button";
    button.addEventListener("click", () => copy(copyText, label));
    el.append(...parts, button);
    list.append(el);
  }

  accounts.forEach((account) => {
    const number = String(account.number);
    card(
      [make("h3", account.bank), make("p", number, "gift__number"), make("p", `a.n. ${account.holder}`)],
      number.replace(/[\s.-]/g, ""), // hanya angka saat disalin
      "Salin Nomor",
      "Nomor rekening"
    );
  });

  if (gift.shippingAddress) {
    card(
      [make("h3", "Kirim Hadiah"), make("p", gift.shippingAddress)],
      gift.shippingAddress,
      "Salin Alamat",
      "Alamat"
    );
  }
})();
