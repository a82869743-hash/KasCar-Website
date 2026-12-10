// ===== KasCar — interactions =====

// Your WhatsApp number in international format, digits only (e.g. 919876543210)
const WHATSAPP_NUMBER = "910000000000";

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav background on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menuBtn.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// Reveal on scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

// Animated counters
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

// Card spotlight follows the cursor
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// Before / after slider
const range = document.getElementById("compareRange");
const beforeLayer = document.getElementById("beforeLayer");
const handle = document.getElementById("handle");
range.addEventListener("input", () => {
  const v = range.value;
  beforeLayer.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
  handle.style.left = `${v}%`;
});

// Package buttons pre-select the service in the form
const serviceSelect = document.getElementById("serviceSelect");
document.querySelectorAll("[data-plan]").forEach((btn) =>
  btn.addEventListener("click", () => {
    serviceSelect.value = `Package: ${btn.dataset.plan}`;
  })
);

// Booking form -> WhatsApp
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const msg =
    `Hi KasCar! I'd like to book a detail.\n\n` +
    `Name: ${d.name}\nPhone: ${d.phone}\nCar: ${d.car || "-"}\nCity: ${d.city || "-"}\n` +
    `Service: ${d.service}\n${d.message ? `Note: ${d.message}` : ""}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Floating WhatsApp button
document.getElementById("waFloat").href =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KasCar! I'd like to know more about your detailing services.")}`;
