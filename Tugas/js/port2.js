// Theme toggle with persistence
const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.setAttribute("data-theme", saved);

document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const t = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", t);
  localStorage.setItem("theme", t);
});

// Mobile nav toggle
const nav = document.querySelector(".nav");
document.querySelector(".nav-toggle")?.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Page transition on load
window.addEventListener("load", () => {
  const pt = document.querySelector(".page-transition");
  if (!pt) return;
  pt.style.opacity = "1"; pt.style.transform = "translateY(0)";
  setTimeout(() => {
    pt.style.opacity = "0";
  }, 400);
});

// IntersectionObserver for reveal + stagger
const sections = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      io.unobserve(entry.target);
    }
  });
}, { root: null, threshold: 0.18 });

sections.forEach((sec) => io.observe(sec));

// Subtle parallax on hero background
const heroBg = document.querySelector(".hero-bg");
window.addEventListener("mousemove", (e) => {
  if (!heroBg) return;
  const { innerWidth: w, innerHeight: h } = window;
  const dx = (e.clientX / w - 0.5) * 6; // range -3..3
  const dy = (e.clientY / h - 0.5) * 6;
  heroBg.style.transform = `translate(${dx}px, ${dy}px)`;
});

// Keyboard focus helper for links
document.querySelectorAll("a, button, input, textarea").forEach(el => {
  el.addEventListener("focus", () => el.classList.add("focus"));
  el.addEventListener("blur", () => el.classList.remove("focus"));
});