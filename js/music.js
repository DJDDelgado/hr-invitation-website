// Music starts only after the visitor clicks the envelope (a user gesture).
document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("backgroundMusic");
  const control = document.getElementById("musicControl");
  const icon = document.getElementById("musicIcon");
  let isPlaying = false;

  function updateControl() {
    icon.textContent = isPlaying ? "Ⅱ" : "▶";
    control.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
    control.title = isPlaying ? "Pause music" : "Play music";
  }

  async function playMusic() {
    try {
      await audio.play();
      isPlaying = true;
      updateControl();
    } catch (error) {
      isPlaying = false;
      updateControl();
      // A missing local MP3 or browser restriction is handled without breaking the invitation.
      console.info("Music could not start. Add your MP3 file or tap Play to try again.", error);
    }
  }

  window.startInvitationMusic = playMusic;
  control.addEventListener("click", () => {
    if (audio.paused) playMusic();
    else {
      audio.pause();
      isPlaying = false;
      updateControl();
    }
  });
  audio.addEventListener("ended", () => { isPlaying = false; updateControl(); });
  audio.addEventListener("pause", () => { isPlaying = false; updateControl(); });
  audio.addEventListener("play", () => { isPlaying = true; updateControl(); });
  updateControl();
});
