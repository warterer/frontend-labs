const VOLUME = 10;

const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const photos = [...document.querySelectorAll(".gallery-grid img")];
let current = 0;
let player = null;

burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  nav.classList.toggle("open");
});

nav.addEventListener("click", () => {
  burger.classList.remove("open");
  nav.classList.remove("open");
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / 1500, 1);
      el.textContent = Math.floor(el.dataset.target * p);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    observer.unobserve(el);
  });
});
document.querySelectorAll(".num").forEach((el) => observer.observe(el));

function openModal(isVideo) {
  modal.classList.add("open");
  modal.classList.toggle("video", isVideo);
  document.body.classList.add("no-scroll");
}

function closeModal() {
  if (player) player.destroy();
  player = null;
  modal.classList.remove("open");
  document.body.classList.remove("no-scroll");
  modalBody.innerHTML = "";
}

document.getElementById("play").addEventListener("click", function () {
  modalBody.innerHTML = '<div class="frame"><div id="player"></div></div>';
  openModal(true);
  player = new YT.Player("player", {
    videoId: this.dataset.video,
    events: {
      onReady: (e) => {
        e.target.setVolume(VOLUME);
        e.target.playVideo();
      },
    },
  });
});

function showPhoto(i) {
  current = (i + photos.length) % photos.length;
  const img = photos[current];
  modalBody.innerHTML = `<img src="${img.src}" alt="${img.alt}">
    <p class="modal-count">${current + 1} / ${photos.length}</p>`;
}

photos.forEach((img, i) =>
  img.addEventListener("click", () => {
    showPhoto(i);
    openModal(false);
  })
);

modal.querySelector(".prev").addEventListener("click", () => showPhoto(current - 1));
modal.querySelector(".next").addEventListener("click", () => showPhoto(current + 1));
modal.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (modal.classList.contains("video")) return;
  if (e.key === "ArrowLeft") showPhoto(current - 1);
  if (e.key === "ArrowRight") showPhoto(current + 1);
});
