// --- Animasi umum untuk section, jadwal, member, footer ---
const observerGeneral = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in");
      entry.target.classList.remove("animate-out");
    } else {
      entry.target.classList.remove("animate-in");
      entry.target.classList.add("animate-out");
    }
  });
}, { threshold: 0.2 });

// Target elemen umum
document.querySelectorAll(
  ".hero, .section, .jadwal-box, .member-card, .footer"
).forEach(el => {
  el.classList.add("animate-out");
  observerGeneral.observe(el);
});

// --- Animasi khusus galeri zig-zag ---
const zigzagItems = document.querySelectorAll(".zigzag-item");

const observerZigzag = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in");
      entry.target.classList.remove("animate-out");
    } else {
      entry.target.classList.remove("animate-in");
      entry.target.classList.add("animate-out");
    }
  });
}, { threshold: 0.2 });

zigzagItems.forEach(item => {
  item.classList.add("animate-out");
  observerZigzag.observe(item);
});

// --- Navbar muncul setelah hero lewat ---
const hero = document.querySelector(".hero");
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const heroBottom = hero.getBoundingClientRect().bottom;
  if (heroBottom < 0) {
    navbar.classList.add("show");
  } else {
    navbar.classList.remove("show");
  }
});