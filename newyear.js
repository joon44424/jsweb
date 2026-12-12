// newyear.js — พลุกระดาษปีใหม่
// เปิดหน้าเว็บแล้วโปรยกระดาษสีลงมาประมาณ 4 วินาที
// กดป้าย "สวัสดีปีใหม่" เพื่อโปรยอีกรอบ
(function newYearConfetti() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const colors = ["#e0453a", "#f2b632", "#5b8fd6", "#f3a6b8", "#9cc58a", "#f08a3c"];

  const canvas = document.createElement("canvas");
  canvas.id = "ny-confetti";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let pieces = [];
  let running = false;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener("resize", resize);

  function burst(count) {
    const w = innerWidth;
    for (let i = 0; i < count; i++) {
      pieces.push({
        x: Math.random() * w,
        y: -20 - Math.random() * innerHeight * 0.6,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        vx: -1 + Math.random() * 2,
        vy: 2 + Math.random() * 3,
        rot: Math.random() * Math.PI,
        vr: -0.15 + Math.random() * 0.3,
        sway: Math.random() * Math.PI * 2,
        color: colors[(Math.random() * colors.length) | 0],
        round: Math.random() < 0.3,
      });
    }
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    pieces = pieces.filter((p) => p.y < innerHeight + 30);
    for (const p of pieces) {
      p.sway += 0.05;
      p.x += p.vx + Math.sin(p.sway) * 0.8;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot)));
      }
      ctx.restore();
    }
    if (pieces.length) {
      requestAnimationFrame(tick);
    } else {
      running = false;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
    }
  }

  const amount = innerWidth < 600 ? 70 : 140;
  if (!reduceMotion) setTimeout(() => burst(amount), 400);

  const hello = document.getElementById("nyHello");
  if (hello) {
    const again = () => burst(amount);
    hello.addEventListener("click", again);
    hello.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        again();
      }
    });
  }
})();
