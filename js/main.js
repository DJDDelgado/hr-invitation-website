// Envelope opening and the transition into the full invitation.
document.addEventListener("DOMContentLoaded", () => {
  const envelopeButton = document.getElementById("envelopeButton");
  const envelopeScreen = document.getElementById("envelopeScreen");
  const previewOverlay = document.getElementById("previewOverlay");
  const invitation = document.getElementById("invitation");
  const musicControl = document.getElementById("musicControl");
  let hasOpened = false;

  envelopeButton.addEventListener("click", () => {
    if (hasOpened) return;
    hasOpened = true;
    envelopeButton.classList.add("is-open");

    // Start audio from this user gesture; browsers may still block it.
    if (window.startInvitationMusic) window.startInvitationMusic();

    // Give the envelope a moment to open, then show a short invitation preview.
window.setTimeout(() => {
  previewOverlay.classList.add("show");
  previewOverlay.setAttribute("aria-hidden", "false");
}, 850);

// The preview remains visible for about two seconds.
window.setTimeout(() => {
  envelopeScreen.classList.add("dismiss");
  invitation.classList.add("visible");
  invitation.setAttribute("aria-hidden", "false");
  musicControl.hidden = false;
  window.setTimeout(() => { envelopeScreen.hidden = true; }, 950);
}, 4000);
  });
});
