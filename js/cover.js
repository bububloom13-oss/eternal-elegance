/** Opening cover: mengunci halaman sampai tombol "Buka Undangan" ditekan. */
(function () {
  "use strict";

  const cover = document.getElementById("cover");
  const button = document.getElementById("open-button");
  const invitation = document.getElementById("invitation");
  if (!window.EternalElegance || !cover || !button) return;

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  document.documentElement.classList.add("is-locked");
  invitation.inert = true;

  button.addEventListener("click", () => {
    cover.classList.add("is-open");
    document.documentElement.classList.remove("is-locked");
    invitation.inert = false;
    document.getElementById("hero-title").focus({ preventScroll: true });

    // Sinyal untuk modul musik (Tahap 7)
    document.dispatchEvent(new CustomEvent("invitation:open"));

    setTimeout(() => { cover.hidden = true; }, 950);
  }, { once: true });
})();
