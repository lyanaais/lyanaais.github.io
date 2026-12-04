const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Translations ----------
const AR = {
  "name": "ليان",
  "fullname": "ليان القرني",
  "nav.about": "عني",
  "nav.skills": "المهارات",
  "nav.projects": "المشاريع",
  "nav.journey": "رحلتي",
  "nav.contact": "تواصل",
  "hero.tag": "طالبة نظم معلومات",
  "hero.uni": "جامعة الملك عبدالعزيز",
  "hero.title": "أهلًا، أنا <em>ليان</em>.<br>أحوّل الأفكار إلى كود.",
  "hero.cta": "مشاريعي",
  "marquee": "لغات وأدوات أستخدمها",
  "about.label": "عني",
  "about.title": "<em>حلقة الوصل</em> بين الناس والبرمجة.",
  "about.body": "طالبة في السنة الثالثة بتخصص نظم المعلومات في كلية الحاسبات وتقنية المعلومات (FCIT) بجامعة الملك عبدالعزيز. أحب حل المشكلات، ويهمني بالقدر نفسه أن أشرح الحل بطريقة يفهمها الجميع. وهذا ما جذبني إلى نظم المعلومات؛ فهو يضعني في المنتصف بين الناس والتقنية التي يستخدمونها.",
  "about.note": "ولماذا البنفسجي؟ لأنه لون كليتي FCIT، وأشعر أنه يمثلني.",
  "facts.k1": "التخصص",
  "facts.v1": "نظم المعلومات، السنة الثالثة",
  "facts.k2": "الجامعة",
  "facts.v2": "جامعة الملك عبدالعزيز",
  "facts.k3": "اللغات",
  "facts.v3": "العربية · الإنجليزية",
  "skills.label": "المهارات",
  "skills.title": "الأدوات التي <em>أعمل</em> بها.",
  "skills.c1.t": "البرمجة",
  "skills.c1.p": "كتابة البرامج وحل المشكلات بأكثر من لغة.",
  "skills.c2.t": "الويب",
  "skills.c2.p": "بناء صفحات ويب تظهر بشكل جميل على أي شاشة.",
  "skills.c3.t": "نقاط القوة",
  "skills.c3.p": "ما يساعدني على التعلّم بسرعة وإنجاز عملي.",
  "skills.c3.a": "حل المشكلات",
  "skills.c3.b": "التعلّم الذاتي",
  "projects.label": "المشاريع",
  "projects.title": "أشياء <em>بنيتها</em>.",
  "projects.live": "منشور",
  "projects.soon": "قريبًا",
  "projects.p1.t": "موقعي الشخصي",
  "projects.p1.p": "هذا الموقع. بنيته من الصفر بـ HTML وCSS وJavaScript، مع خلفية شبكة متحركة مرسومة بـ Canvas.",
  "projects.code": "عرض الكود",
  "projects.live2": "منشور",
  "projects.p3.t": "كاشف روابط التصيّد",
  "projects.p3.p": "الصق رابطًا مشبوهًا لترى علامات التصيّد فيه مشروحة بكلام بسيط: أسماء شركات مزيّفة، ونطاقات مخفية، وخدعة الرمز @ وغيرها. يعمل بالكامل داخل المتصفح، بالعربية والإنجليزية.",
  "projects.p3.tag": "الأمن السيبراني",
  "projects.try": "جرّبه",
  "projects.code2": "عرض الكود",
  "projects.p2.t": "المزيد في الطريق",
  "projects.p2.p": "أضيف هنا مشاريعي الجامعية والشخصية فور الانتهاء منها.",
  "journey.label": "رحلتي",
  "journey.title": "كيف <em>وصلت</em> إلى هنا.",
  "j1.w": "الطفولة",
  "j1.t": "أول موقع صممته",
  "j1.p": "كنت دائمًا فضولية تجاه الحاسب وما يوجد خلف المواقع، فجرّبت أن أبني موقعًا بنفسي. ومن هنا بدأت القصة.",
  "j2.t": "بداية نظم المعلومات",
  "j2.p": "التحقت بكلية الحاسبات وتقنية المعلومات (FCIT) في جامعة الملك عبدالعزيز.",
  "j3.w": "الجامعة",
  "j3.t": "لحظة الفهم الحقيقي",
  "j3.p": "عندما درست Java شعرت أنني فهمت البرمجة فعلًا. ومنذ ذلك الحين كتبت أكوادًا بـ Python وC++ وC# وAssembly أيضًا.",
  "j4.w": "خارج القاعة",
  "j4.t": "التعلّم خارج القاعة",
  "j4.p": "أغلب تطوري يحدث خارج المحاضرات، وأشغل وقتي بـ:",
  "x1.t": "بناء المواقع",
  "x1.p": "أحوّل أفكاري إلى صفحات حقيقية بنفسي.",
  "x2.t": "حل المشكلات",
  "x2.p": "أتدرّب على تحديات تطوّر طريقة تفكيري.",
  "x3.t": "الورش والدورات",
  "x3.p": "أكتسب مهارات جديدة وأحصل على شهادات.",
  "x4.t": "الأندية الطلابية",
  "x4.p": "أتعلّم مع الآخرين وأشارك في الأنشطة.",
  "j5.w": "الآن · السنة الثالثة",
  "j5.t": "أستكشف الشبكات والأمن السيبراني",
  "j5.p": "أتعلّم كيف يعمل الإنترنت من الداخل، وكيف نحميه.",
  "contact.label": "تواصل",
  "contact.title": "لنبقَ على <em>تواصل</em>.",
  "contact.body": "لديك مشروع أو فكرة أو فرصة؟ تجدني هنا.",
  "footer.built": "مبني بـ HTML وCSS وJavaScript",
};

const PHRASES = {
  en: [
    "Information Systems student at FCIT.",
    "I love solving problems.",
    "Bridging people and technology.",
    "Exploring networks & cybersecurity.",
  ],
  ar: [
    "طالبة نظم معلومات في FCIT.",
    "أحب حل المشكلات.",
    "حلقة وصل بين الناس والتقنية.",
    "أستكشف الشبكات والأمن السيبراني.",
  ],
};

const META = {
  en: { title: "Lyan Algarni | Portfolio", btn: "ع", btnLabel: "Switch to Arabic", top: "Back to top" },
  ar: { title: "ليان القرني | معرض أعمالي", btn: "EN", btnLabel: "التبديل إلى الإنجليزية", top: "العودة للأعلى" },
};

// Remember the English text that is already in the page
const i18nEls = document.querySelectorAll("[data-i18n]");
const EN = {};
i18nEls.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });

let lang = "en";
let phrases = PHRASES.en;

function setLang(next) {
  lang = next;
  const dict = lang === "ar" ? AR : EN;
  i18nEls.forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = META[lang].title;
  langBtn.textContent = META[lang].btn;
  langBtn.setAttribute("aria-label", META[lang].btnLabel);
  document.querySelector(".to-top").setAttribute("aria-label", META[lang].top);
  phrases = PHRASES[lang];
  restartTyping();
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

const langBtn = document.getElementById("langBtn");
langBtn.addEventListener("click", () => setLang(lang === "en" ? "ar" : "en"));

// ---------- Typing effect ----------
const typed = document.getElementById("typed");
let typingTimer = null;

function restartTyping() {
  clearTimeout(typingTimer);
  if (reduceMotion) { typed.textContent = phrases[0]; return; }
  let p = 0, i = 0, deleting = false;
  const tick = () => {
    const text = phrases[p];
    i += deleting ? -1 : 1;
    typed.textContent = text.slice(0, i);
    let delay = deleting ? 30 : 60;
    if (!deleting && i === text.length) { deleting = true; delay = 1800; }
    else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 400; }
    typingTimer = setTimeout(tick, delay);
  };
  tick();
}

// Always start in English, unless this visitor already chose Arabic with the button
let startLang = "en";
try {
  if (localStorage.getItem("lang") === "ar") startLang = "ar";
} catch (e) {}
setLang(startLang);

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
