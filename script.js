// PAGE LOAD — simple fade-in (optional)
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");
});

// ============================
// HOLOGRAM SCAN HOVER EFFECT
// ============================

// Neon grid scan reveal on hover
document.querySelectorAll(".project-card").forEach((card) => {
  const scan = card.querySelector(".project-scan");

  card.addEventListener("mouseenter", () => {
    scan.animate(
      [
        { opacity: 0.1, transform: "translateX(-100%)" },
        { opacity: 0.4, transform: "translateX(100%)" }
      ],
      {
        duration: 1200,
        easing: "ease-in-out",
      }
    );
  });
});

// ============================
// UNIVERSAL REVEAL (IntersectionObserver)
// ============================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

// Apply to all .reveal elements
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
// CURSOR GLOW EFFECT
const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  cursorGlow.style.transform = `translate(${e.clientX - 70}px, ${e.clientY - 70}px)`;
});
// PROJECT TILT ON HOVER
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;

    card.style.transform = `rotateY(${x * 0.02}deg) rotateX(${-y * 0.02}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
});
// HOLOGRAM BUTTON RIPPLE
document.querySelectorAll(".send-btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const glow = this.querySelector(".btn-glow");
    glow.style.left = e.offsetX + "px";
    glow.style.top = e.offsetY + "px";
    glow.classList.add("active");

    setTimeout(() => glow.classList.remove("active"), 300);
  });
});
// ==============================
//  THEME TOGGLE SYSTEM
// ==============================
const themeToggle = document.getElementById("themeToggle");
const toggleIcon = themeToggle.querySelector(".toggle-icon");

// Load user preference
if (localStorage.getItem("theme") === "light") {
  document.documentElement.classList.add("light-mode");
  toggleIcon.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("light-mode");

  // Update icon
  if (document.documentElement.classList.contains("light-mode")) {
    toggleIcon.textContent = "☀";
    localStorage.setItem("theme", "light");
  } else {
    toggleIcon.textContent = "☾";
    localStorage.setItem("theme", "dark");
  }
});
// ===============================
// GO TO TOP BUTTON
// ===============================
const backToTop = document.getElementById("backToTop");

// Show button when user scrolls
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

// Smooth scroll back to top
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector(".contact-form").addEventListener("submit", function(e) {
    e.preventDefault();  // stops form from reloading or jumping

    emailjs.sendForm("mahee_portfolio", "portfolio_mahee", this, "UYCakwvy4x5sJyY_-")
    .then(() => {
        alert("Message sent successfully!");
        this.reset();
    }, (err) => {
        alert("Failed to send message.");
        console.error(err);
    });
});

