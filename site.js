const gameUrl = window.DABA_CONFIG?.gameUrl?.trim();
let destination;
try {
  const parsed = new URL(gameUrl);
  if (parsed.protocol === "https:" || parsed.protocol === "http:") {
    destination = parsed.href;
  }
} catch {
  // Game buttons stay inactive until a valid URL is configured.
}
document.querySelectorAll("[data-game-link]").forEach((link) => {
  if (destination) {
    link.href = destination;
    link.removeAttribute("aria-disabled");
  }
});
document.querySelectorAll("[data-image]").forEach((slot) => {
  const img = slot.querySelector("img");
  const fallback = slot.querySelector("span");
  img.addEventListener("load", () => {
    img.hidden = false;
    fallback.hidden = true;
  });
  img.src = slot.classList.contains("page-hero-image")
  ? "images/home.webp"
  : slot.dataset.image;
});
document.querySelectorAll(".mobile nav a").forEach((link) => {
  link.addEventListener("click", () => { link.closest("details").open = false; });
});
