const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Typing effect ----------
const phrases = [
  "Information Systems student at FCIT.",
  "I love solving problems.",
  "Bridging people and technology.",
  "Exploring networks & cybersecurity.",
];
const typed = document.getElementById("typed");

if (reduceMotion) {
  typed.textContent = phrases[0];
} else {
  let p = 0, i = 0, deleting = false;
  const tick = () => {
    const text = phrases[p];
    i += deleting ? -1 : 1;
    typed.textContent = text.slice(0, i);
    let delay = deleting ? 30 : 60;
    if (!deleting && i === text.length) { deleting = true; delay = 1800; }
    else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 400; }
    setTimeout(tick, delay);
  };
  tick();
}

// ---------- Network background ----------
const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");
let points = [];
let mouse = { x: -9999, y: -9999 };

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.round(Math.min(90, (innerWidth * innerHeight) / 16000));
  points = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.6 + 0.6,
  }));
}

function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  const maxDist = 140;

  for (const pt of points) {
    if (!reduceMotion) {
      pt.x += pt.vx; pt.y += pt.vy;
      if (pt.x < 0 || pt.x > innerWidth) pt.vx *= -1;
      if (pt.y < 0 || pt.y > innerHeight) pt.vy *= -1;
    }
  }

  for (let a = 0; a < points.length; a++) {
    for (let b = a + 1; b < points.length; b++) {
      const dx = points[a].x - points[b].x, dy = points[a].y - points[b].y;
      const d = Math.hypot(dx, dy);
      if (d < maxDist) {
        ctx.strokeStyle = `rgba(168, 85, 247, ${0.22 * (1 - d / maxDist)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(points[a].x, points[a].y);
        ctx.lineTo(points[b].x, points[b].y);
        ctx.stroke();
      }
    }
    // lines to the mouse
    const mdx = points[a].x - mouse.x, mdy = points[a].y - mouse.y;
    const md = Math.hypot(mdx, mdy);
    if (md < 180) {
      ctx.strokeStyle = `rgba(192, 132, 252, ${0.45 * (1 - md / 180)})`;
      ctx.beginPath();
      ctx.moveTo(points[a].x, points[a].y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.stroke();
    }
  }

  for (const pt of points) {
    ctx.fillStyle = "rgba(192, 132, 252, 0.85)";
    ctx.shadowColor = "#a855f7";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  if (!reduceMotion) requestAnimationFrame(draw);
}

addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });
addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
resize();
draw();

// ---------- Reveal sections on scroll ----------
const sections = document.querySelectorAll(".section");
sections.forEach((s) => s.classList.add("reveal"));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
sections.forEach((s) => observer.observe(s));

// ---------- Back to top button ----------
const toTop = document.querySelector(".to-top");
addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 600));
