// Mobile navigation progressively enhances the visible list of section links.
(function mobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("main-menu");
  if (!toggle || !menu) return;
  const narrow = window.matchMedia("(max-width: 1240px)");
  const setOpen = (open) => toggle.setAttribute("aria-expanded", String(open));
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  toggle.hidden = false;
  toggle.addEventListener("click", () => setOpen(!isOpen()));
  narrow.addEventListener("change", () => setOpen(false));

  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !narrow.matches || !isOpen()) return;
    const section = document.getElementById(link.hash.slice(1));
    setOpen(false);
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !narrow.matches || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });
})();

// Open days badge (static: open Thu–Mon, closed Tue–Wed)
(function openBadge() {
  const el = document.getElementById("openBadge");
  if (!el) return;
  el.innerHTML = '<span class="dot"></span>เปิด พฤหัส–จันทร์ · หยุด อังคาร–พุธ';
  el.classList.remove("is-closed");
})();

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Reveal on scroll
const revealables = document.querySelectorAll(".section-head, .card, .group, .visit-card, .study-intro, .topics");
revealables.forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
revealables.forEach((el) => io.observe(el));

// Draggable fridge magnets (mouse + touch)
const board = document.getElementById("fridgeBoard");
let zTop = 10;
if (board) board.querySelectorAll(".magnet").forEach((m) => {
  m.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const maxX = board.clientWidth - m.offsetWidth;
    const maxY = board.clientHeight - m.offsetHeight;
    const offX = e.clientX - m.offsetLeft;
    const offY = e.clientY - m.offsetTop;
    let x = m.offsetLeft, y = m.offsetTop, frame = 0;
    m.setPointerCapture(e.pointerId);
    m.classList.add("dragging");
    m.style.zIndex = ++zTop;
    const paint = () => { frame = 0; m.style.left = x + "px"; m.style.top = y + "px"; };
    const move = (ev) => {
      x = Math.max(0, Math.min(ev.clientX - offX, maxX));
      y = Math.max(0, Math.min(ev.clientY - offY, maxY));
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const end = () => {
      m.classList.remove("dragging");
      m.style.setProperty("--r", (Math.random() * 10 - 5).toFixed(1) + "deg");
      m.removeEventListener("pointermove", move);
      m.removeEventListener("pointerup", end);
      m.removeEventListener("pointercancel", end);
    };
    m.addEventListener("pointermove", move);
    m.addEventListener("pointerup", end);
    m.addEventListener("pointercancel", end);
  });
});
