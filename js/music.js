/** Musik latar: mulai hanya setelah tamu menekan "Buka Undangan". */
(function () {
  "use strict";

  const button = document.getElementById("music-button");
  if (!window.EternalElegance || !button) return;
  const { music } = window.EternalElegance.data;
  if (!music || !music.src) return; // src "" = tanpa musik

  const audio = new Audio();
  audio.preload = "none";
  audio.loop = true;
  audio.src = music.src;
  let resumeOnReturn = false;

  function update() {
    const playing = !audio.paused;
    button.classList.toggle("is-playing", playing);
    button.setAttribute("aria-pressed", String(playing));
  }

  function play() {
    // Browser boleh menolak; tombol tetap bisa ditekan manual
    audio.play().catch(update);
  }

  button.setAttribute("aria-label", `Musik: ${music.title || "latar"}`);
  audio.addEventListener("play", update);
  audio.addEventListener("pause", update);
  audio.addEventListener("error", () => {
    button.hidden = true;
    console.warn("File musik tidak dapat diputar:", music.src);
  });

  button.addEventListener("click", () => (audio.paused ? play() : audio.pause()));

  document.addEventListener("invitation:open", () => {
    button.hidden = false;
    play();
  });

  // Jeda saat tamu pindah aplikasi (misalnya kembali ke WhatsApp)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      resumeOnReturn = !audio.paused;
      audio.pause();
    } else if (resumeOnReturn) {
      play();
    }
  });

  window.EternalElegance.audio = audio; // untuk pengujian di console
})();
