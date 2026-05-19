// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Sticky navbar on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "rgba(0, 0, 0, 0.95)";
  } else {
    navbar.style.backgroundColor = "transparent";
  }
});

// Close mobile menu on link click
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarCollapse && navbarCollapse.classList.contains("show")) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
});

// =============================================
// CAPABILITIES CUSTOM SLIDER
// =============================================
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("capTrack");
  const dots = document.querySelectorAll(".cap-dot");
  if (!track) return;

  const cards = track.querySelectorAll(".cap-card");
  const totalCards = cards.length;
  let current = 0;
  let autoTimer;

  function getVisibleCount() {
    if (window.innerWidth <= 576) return 1;
    if (window.innerWidth <= 991) return 2;
    return 3;
  }

  function maxIndex() {
    return totalCards - getVisibleCount();
  }

  function getCardWidth() {
    if (!cards[0]) return 0;
    const gap = 20;
    return cards[0].getBoundingClientRect().width + gap;
  }

  function goTo(index) {
    const max = maxIndex();
    if (index < 0) index = max;
    if (index > max) index = 0;
    current = index;
    track.style.transform = `translateX(-${current * getCardWidth()}px)`;
    dots.forEach((d, i) => {
      d.classList.toggle("active", i === current);
    });
  }

  function next() {
    goTo(current + 1);
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 3500);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  // Dot clicks
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      stopAuto();
      goTo(i);
      startAuto();
    });
  });

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
      stopAuto();
    },
    { passive: true },
  );

  track.addEventListener(
    "touchend",
    (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? goTo(current + 1) : goTo(current - 1);
      }
      startAuto();
    },
    { passive: true },
  );

  // Recalculate on resize
  window.addEventListener("resize", () => {
    goTo(Math.min(current, maxIndex()));
  });

  // Init
  goTo(0);
  startAuto();
});

// =============================================
// HOW IT WORKS CARD INTERACTION
// =============================================
document.addEventListener("DOMContentLoaded", function () {
  const stepCards = document.querySelectorAll(".how-step-card");
  const formCards = document.querySelectorAll(".how-form-card");

  // Initialize first card as active
  if (stepCards.length > 0) {
    stepCards[0].classList.add("active");
  }
  if (formCards.length > 0) {
    formCards[0].classList.add("active");
  }

  // Add click listeners to step cards
  stepCards.forEach((card) => {
    card.addEventListener("click", function () {
      const step = this.getAttribute("data-step");

      // Remove active class from all step cards
      stepCards.forEach((c) => c.classList.remove("active"));

      // Add active class to clicked card
      this.classList.add("active");

      // Remove active class from all form cards
      formCards.forEach((c) => c.classList.remove("active"));

      // Add active class to corresponding form card
      const correspondingForm = document.querySelector(
        `.how-form-card[data-step="${step}"]`,
      );
      if (correspondingForm) {
        correspondingForm.classList.add("active");
      }
    });
  });
});
