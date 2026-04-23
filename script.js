const header = document.querySelector(".site-header");
const navLinks = document.querySelectorAll(".main-nav a");
const currentPage = document.body.dataset.page;

window.addEventListener("scroll", () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 24);
});

navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  const isActive =
    (currentPage === "inicio" && href === "index.html") ||
    (currentPage === "historia" && href === "historia.html") ||
    (currentPage === "juego" && href === "juego.html");

  if (isActive) link.classList.add("active");
});

/* =========================
   REVEAL / ANIMACIONES
========================= */

const revealElements = document.querySelectorAll(".reveal-left, .reveal-right");

if (revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.28,
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}

/* =========================
   VIDEO HISTORIA
========================= */

const video = document.querySelector("#historyVideo");
const playBtn = document.querySelector("#playBtn");
const pauseBtn = document.querySelector("#pauseBtn");
const videoDuration = document.querySelector("#videoDuration");

function formatTime(seconds) {
  if (Number.isNaN(seconds) || !Number.isFinite(seconds)) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

if (video) {
  video.addEventListener("loadedmetadata", () => {
    if (videoDuration) {
      videoDuration.textContent = `Duración video ${formatTime(video.duration)}`;
    }
  });

  playBtn?.addEventListener("click", () => video.play());
  pauseBtn?.addEventListener("click", () => video.pause());
}

/* =========================
   PUZZLE
========================= */

const pieces = document.querySelectorAll(".puzzle-piece");
const dropZones = document.querySelectorAll(".drop-zone");
const puzzleLayout = document.getElementById("puzzleLayout");
const puzzleSuccess = document.getElementById("puzzleSuccess");
const resetPuzzleBtn = document.getElementById("resetPuzzleBtn");

let placedCount = 0;

pieces.forEach((piece) => {
  piece.addEventListener("dragstart", (e) => {
    piece.classList.add("dragging");
    e.dataTransfer.setData("piece", piece.dataset.piece);
    e.dataTransfer.setData("imgSrc", piece.getAttribute("src"));
  });

  piece.addEventListener("dragend", () => {
    piece.classList.remove("dragging");
  });
});

dropZones.forEach((zone) => {
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    zone.classList.add("drag-over");
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("drag-over");
  });

  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    zone.classList.remove("drag-over");

    const pieceId = e.dataTransfer.getData("piece");
    const imgSrc = e.dataTransfer.getData("imgSrc");

    if (zone.dataset.slot === pieceId && !zone.classList.contains("filled")) {
      zone.innerHTML = `<img src="${imgSrc}" alt="Pieza ${pieceId}">`;
      zone.classList.add("filled");

      const originalPiece = document.querySelector(
        `.puzzle-piece[data-piece="${pieceId}"]`
      );

      if (originalPiece) {
        originalPiece.style.opacity = "0";
        originalPiece.style.pointerEvents = "none";
        setTimeout(() => {
          originalPiece.style.visibility = "hidden";
        }, 250);
      }

      placedCount++;

      if (placedCount === 3) {
      if (puzzleLayout) {
      puzzleLayout.classList.add("hidden");
      }

     if (puzzleSuccess) {
      puzzleSuccess.classList.remove("hidden");

     setTimeout(() => {
      puzzleSuccess.classList.add("show-final");
     }, 100);
    }
  }
    }
  });
});

if (resetPuzzleBtn) {
  resetPuzzleBtn.addEventListener("click", () => {
    window.location.reload();
  });
}

const themeBtn = document.getElementById("themeToggle");

// cargar tema guardado
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

const tarjetas = document.querySelectorAll(".feature-card");

if (tarjetas.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
        }
      });
    },
    { threshold: 0.3 }
  );

  tarjetas.forEach((t) => observer.observe(t));
}