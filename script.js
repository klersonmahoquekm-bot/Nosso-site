const body = document.body;
const enterWorldButton = document.getElementById("enterWorldButton");
const loveSong = document.getElementById("loveSong");
const preloader = document.getElementById("preloader");

if (enterWorldButton && loveSong) {
  loveSong.volume = 0.72;

  enterWorldButton.addEventListener("click", () => {
    loveSong.play().catch(() => {
      // Some browsers may block audio until the user interacts again.
    });
  });
}

if (preloader) {
  const preloaderSeen = getPreloaderSeen();

  if (preloaderSeen) {
    preloader.classList.add("preloader--hidden");
  } else {
    const hidePreloader = () => {
      window.setTimeout(() => {
        preloader.classList.add("preloader--hidden");
        setPreloaderSeen();
      }, 2400);
    };

    if (document.readyState === "complete") {
      hidePreloader();
    } else {
      window.addEventListener("load", hidePreloader, { once: true });
    }
  }
}

function getPreloaderSeen() {
  try {
    return sessionStorage.getItem("romanticPreloaderSeen") === "true";
  } catch {
    return false;
  }
}

function setPreloaderSeen() {
  try {
    sessionStorage.setItem("romanticPreloaderSeen", "true");
  } catch {
    // Storage can be unavailable when the page is opened directly as a file.
  }
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const loveAccordionCards = [...document.querySelectorAll(".love-card")];

loveAccordionCards.forEach((card) => {
  const trigger = card.querySelector(".love-card__trigger");
  const arrow = card.querySelector(".love-card__arrow");

  if (!trigger) return;

  trigger.addEventListener("click", () => {
    const shouldOpen = !card.classList.contains("is-open");

    loveAccordionCards.forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".love-card__trigger")?.setAttribute("aria-expanded", "false");
      const itemArrow = item.querySelector(".love-card__arrow");
      if (itemArrow) itemArrow.textContent = "▼";
    });

    if (shouldOpen) {
      card.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      if (arrow) arrow.textContent = "▲";
    }
  });
});

const galleryModal = document.getElementById("galleryModal");
const modalTitle = document.getElementById("modalTitle");
const modalCaption = document.getElementById("modalCaption");
const modalImage = document.getElementById("modalImage");
const modalMemory = document.getElementById("modalMemory");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");
const galleryCards = [...document.querySelectorAll(".gallery-card")];
let currentGalleryIndex = 0;

function renderModal(index) {
  currentGalleryIndex = (index + galleryCards.length) % galleryCards.length;
  const card = galleryCards[currentGalleryIndex];
  const image = card.querySelector("img");
  const title = card.dataset.title;

  modalCaption.classList.remove("is-animating");
  modalTitle.textContent = title;
  modalCaption.textContent = card.dataset.caption;
  modalMemory.textContent = `Memória ${currentGalleryIndex + 1} de ${galleryCards.length} ❤️`;

  if (image) {
    modalImage.src = image.getAttribute("src");
    modalImage.alt = image.getAttribute("alt") || title;
  }

  window.requestAnimationFrame(() => {
    modalCaption.classList.add("is-animating");
  });
}

function openModal(index) {
  renderModal(index);
  galleryModal.classList.add("is-open");
  galleryModal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
}

function closeModal() {
  galleryModal.classList.remove("is-open");
  galleryModal.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
}

galleryCards.forEach((card, index) => {
  card.addEventListener("click", () => {
    openModal(index);
  });
});

modalPrev.addEventListener("click", () => {
  renderModal(currentGalleryIndex - 1);
});

modalNext.addEventListener("click", () => {
  renderModal(currentGalleryIndex + 1);
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

const openLetterButton = document.getElementById("openLetter");
const letter = document.getElementById("letter");

openLetterButton.addEventListener("click", () => {
  const isOpen = openLetterButton.classList.toggle("is-open");
  letter.classList.toggle("is-visible", isOpen);
  openLetterButton.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) burstHearts(window.innerWidth / 2, window.innerHeight * 0.48, 9);
});

const inviteButton = document.getElementById("inviteButton");
const inviteMessage = document.getElementById("inviteMessage");

inviteButton.addEventListener("click", (event) => {
  inviteMessage.classList.add("is-visible");
  const rect = event.currentTarget.getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
});

const finalButton = document.getElementById("finalButton");
const finalOverlay = document.getElementById("finalOverlay");
const closeFinalButton = document.getElementById("closeFinal");

function openFinal() {
  finalOverlay.classList.add("is-open");
  finalOverlay.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  burstHearts(window.innerWidth / 2, window.innerHeight / 2, 22);
}

function closeFinal() {
  finalOverlay.classList.remove("is-open");
  finalOverlay.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
}

finalButton.addEventListener("click", openFinal);
closeFinalButton.addEventListener("click", closeFinal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeFinal();
  }

  if (galleryModal.classList.contains("is-open") && event.key === "ArrowLeft") {
    renderModal(currentGalleryIndex - 1);
  }

  if (galleryModal.classList.contains("is-open") && event.key === "ArrowRight") {
    renderModal(currentGalleryIndex + 1);
  }
});

function burstHearts(x, y, count) {
  for (let index = 0; index < count; index += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "❤";
    heart.style.setProperty("--x", `${x + (Math.random() - 0.5) * 170}px`);
    heart.style.setProperty("--y", `${y + (Math.random() - 0.5) * 70}px`);
    heart.style.setProperty("--s", `${14 + Math.random() * 20}px`);
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1250);
  }
}

const canvas = document.getElementById("particles");
const context = canvas.getContext("2d");
let particles = [];
let width = 0;
let height = 0;
let animationFrame = 0;

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * pixelRatio;
  canvas.height = height * pixelRatio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const count = Math.min(95, Math.max(42, Math.floor(width / 18)));
  particles = Array.from({ length: count }, () => createParticle(true));
}

function createParticle(randomY = false) {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + Math.random() * 80,
    radius: 0.7 + Math.random() * 2.2,
    speed: 0.12 + Math.random() * 0.45,
    drift: (Math.random() - 0.5) * 0.25,
    alpha: 0.16 + Math.random() * 0.34,
  };
}

function drawParticles() {
  context.clearRect(0, 0, width, height);

  particles.forEach((particle, index) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;

    if (particle.y < -20 || particle.x < -20 || particle.x > width + 20) {
      particles[index] = createParticle(false);
    }

    const glow = context.createRadialGradient(
      particle.x,
      particle.y,
      0,
      particle.x,
      particle.y,
      particle.radius * 7
    );
    glow.addColorStop(0, `rgba(255, 225, 236, ${particle.alpha})`);
    glow.addColorStop(0.55, `rgba(201, 154, 79, ${particle.alpha * 0.35})`);
    glow.addColorStop(1, "rgba(255, 255, 255, 0)");

    context.fillStyle = glow;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius * 7, 0, Math.PI * 2);
    context.fill();
  });

  animationFrame = window.requestAnimationFrame(drawParticles);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resizeCanvas();
  drawParticles();
  window.addEventListener("resize", resizeCanvas);
} else {
  canvas.remove();
}

window.addEventListener("pagehide", () => {
  window.cancelAnimationFrame(animationFrame);
});

const relationshipStartDate = new Date(2023, 7, 22);
const counterYears = document.getElementById("counterYears");
const counterMonths = document.getElementById("counterMonths");
const counterDays = document.getElementById("counterDays");

function updateCounter() {
  const today = new Date();
  let years = today.getFullYear() - relationshipStartDate.getFullYear();
  let months = today.getMonth() - relationshipStartDate.getMonth();
  let days = today.getDate() - relationshipStartDate.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  counterYears.textContent = years;
  counterMonths.textContent = months;
  counterDays.textContent = days;
}

updateCounter();

const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");

secretButton.addEventListener("click", (event) => {
  secretMessage.classList.add("is-visible");
  secretMessage.setAttribute("aria-hidden", "false");

  const rect = event.currentTarget.getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);
});
