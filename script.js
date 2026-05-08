/* =========================
   KAGUMU INVESTMENTS
   SIMPLE UI TRANSFORMATIONS (SAFE + LIGHT)
========================= */

/* -------------------------
   MOBILE MENU
------------------------- */
function toggleMenu() {
  const nav = document.querySelector("nav");
  if (nav) nav.classList.toggle("active");
}

/* -------------------------
   SMOOTH SCROLL
------------------------- */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

/* -------------------------
   FORM HANDLER
------------------------- */
function handleSubmit(e) {
  e.preventDefault();
  alert("Request received. We will respond shortly.");
}

/* =========================
   SIMPLE VISUAL TRANSFORMATIONS
========================= */

/* 1. HOVER LIFT EFFECT (JS ENHANCED) */
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-6px) scale(1.01)";
    card.style.transition = "0.25s ease";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

/* 2. BUTTON PRESS FEEDBACK */
document.querySelectorAll(".primary-btn, .secondary-btn").forEach(btn => {
  btn.addEventListener("mousedown", () => {
    btn.style.transform = "scale(0.97)";
  });

  btn.addEventListener("mouseup", () => {
    btn.style.transform = "scale(1)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });
});

/* 3. SOFT SCROLL REVEAL (NO HIDING) */
const elements = document.querySelectorAll("section, .card");

function softReveal() {
  const trigger = window.innerHeight * 0.9;

  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < trigger) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.style.transition = "0.4s ease";
    }
  });
}

/* APPLY SAFE DEFAULT STYLE */
elements.forEach(el => {
  el.style.opacity = "1";
  el.style.transform = "translateY(10px)";
});

/* RUN */
window.addEventListener("scroll", softReveal);
window.addEventListener("load", softReveal);

/* 4. HEADER SCROLL EFFECT (VERY LIGHT) */
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (!header) return;

  if (window.scrollY > 50) {
    header.style.background = "rgba(10,10,10,0.95)";
  } else {
    header.style.background = "rgba(10,10,10,0.75)";
  }
});
