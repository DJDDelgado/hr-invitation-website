// Stacked photo album: each click sends the top photo to the back.
document.addEventListener("DOMContentLoaded", () => {
  const deck = document.getElementById("photoDeck");
  const count = document.getElementById("albumCount");
  if (!deck) return;

  let photos = Array.from(deck.querySelectorAll(".album-photo"));
  let currentIndex = 1;

  function refreshDeck() {
    photos.forEach((photo, index) => {
      photo.style.zIndex = String(photos.length - index);
      photo.setAttribute("aria-label", `Show next memory. Photo ${index + 1} of ${photos.length}`);
    });
    count.textContent = `${String(currentIndex).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
  }

  deck.addEventListener("click", (event) => {
    const topPhoto = photos[0];
    if (!topPhoto || !topPhoto.contains(event.target)) return;
    topPhoto.classList.add("is-leaving");
    window.setTimeout(() => {
      topPhoto.classList.remove("is-leaving");
      deck.appendChild(topPhoto);
      photos.push(photos.shift());
      currentIndex = currentIndex === photos.length ? 1 : currentIndex + 1;
      refreshDeck();
    }, 560);
  });

  refreshDeck();
});
