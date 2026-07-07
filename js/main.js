/* ============================================================
   Berkay Cefakar — vinyl portfolio
   ============================================================ */

/* ---------- project data (the records) ---------- */
const PROJECTS = [
  {
    id: "subtrack",
    name: "SubTrack",
    tagline: "Every subscription, one crate.",
    genre: "MOBILE / FINTECH",
    year: "2026",
    platform: "iOS · Android",
    cover: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 55%, #1e1b4b 100%)",
    labelColor: "#7dd3fc",
    desc: "A subscription tracker that actually thinks. Smart Paste reads billing info straight out of bank SMS and receipts, an AI coach flags price increases and unused services, and a year-river chart replays your spending as a story.",
    feats: [
      "Native iOS home & lock-screen widgets (WidgetKit)",
      "Siri Shortcuts via AppIntents",
      "Smart Paste engine — parses bank SMS / receipts",
      "Multi-currency, price-increase detection, 71 Jest tests",
    ],
    stack: ["Expo 54", "React Native", "TypeScript", "NativeWind", "Zustand", "WidgetKit"],
    repo: "https://github.com/berkaycefakar/SubTrack",
  },
  {
    id: "vibesync",
    name: "VibeSync",
    tagline: "Find your crowd before the encore.",
    genre: "iOS / SOCIAL",
    year: "2026",
    platform: "iOS 17+",
    cover: "linear-gradient(135deg, #ff4fd8 0%, #a855f7 50%, #22d3ee 100%)",
    labelColor: "#f0abfc",
    desc: "An event-matching app for cinema, concerts, theatre and festivals — it connects you with people whose taste and mood actually sync with yours, so you never watch the good stuff alone.",
    feats: [
      "Taste & mood-based matching for live events",
      "Native SwiftUI with @Observable MVVM",
      "Supabase auth + PostgreSQL backend",
      "Custom type system: Space Grotesk × Fraunces",
    ],
    stack: ["Swift", "SwiftUI", "Supabase", "Kingfisher", "XcodeGen"],
    repo: "https://github.com/berkaycefakar/vibesync",
  },
  {
    id: "spectrum",
    name: "Spectrum",
    tagline: "A journal you can hum.",
    genre: "iOS / MUSIC",
    year: "2026",
    platform: "iOS",
    cover: "linear-gradient(135deg, #111113 0%, #3b0764 45%, #db2777 100%)",
    labelColor: "#f9a8d4",
    desc: "A music journal with a liquid-glass aesthetic. Search the iTunes catalog, preview tracks in-app, and log what every album meant to you — dark mode by default, glassmorphism everywhere.",
    feats: [
      "iTunes Search API with high-res artwork",
      "In-app audio previews via AVPlayer",
      "Spotify deep-link fallback",
      "Glassmorphism UI, MVVM architecture",
    ],
    stack: ["SwiftUI", "MVVM", "iTunes API", "Supabase", "AVFoundation"],
    repo: "https://github.com/berkaycefakar/Spectrum",
  },
  {
    id: "murmur",
    name: "Murmur",
    tagline: "Speak it. Keep it. Nothing leaves.",
    genre: "iOS / AI",
    year: "2026",
    platform: "iOS 17+",
    cover: "linear-gradient(135deg, #052e16 0%, #059669 60%, #a7f3d0 100%)",
    labelColor: "#6ee7b7",
    desc: "A privacy-first voice-note app: record, transcribe on-device with SFSpeechRecognizer, then let on-device AI tidy the text into clean notes. Zero backend — nothing ever leaves your phone.",
    feats: [
      "On-device transcription (SFSpeechRecognizer)",
      "Apple FoundationModels for AI note clean-up",
      "SwiftData persistence, Swift 6 strict concurrency",
      "No servers, no tracking — one-time purchase model",
    ],
    stack: ["SwiftUI", "SwiftData", "Swift 6", "AVFoundation", "FoundationModels"],
    repo: null,
  },
  {
    id: "campuscaution",
    name: "Campus Caution",
    tagline: "The graduation record.",
    genre: "WEB / AI · GRAD PROJECT",
    year: "2025",
    platform: "Web",
    cover: "linear-gradient(135deg, #7f1d1d 0%, #ea580c 55%, #facc15 100%)",
    labelColor: "#fdba74",
    desc: "My senior design project at Akdeniz University: a campus-wide safety and alert system. Students report issues, and an NLP layer powered by Gemini routes each report to the right department automatically.",
    feats: [
      "Gemini-powered NLP routing of incident reports",
      "Full-stack: Vue 3 + Node + Express + MongoDB",
      "Built in an Agile team — sprints, standups, reviews",
      "Responsive Tailwind UI",
    ],
    stack: ["Vue 3", "Node.js", "Express", "MongoDB", "Gemini", "Tailwind"],
    repo: "https://github.com/berkaycefakar/CampusCaution",
  },
  {
    id: "emsal",
    name: "EmsalAsistan",
    tagline: "Case law, but make it math.",
    genre: "WEB / LEGAL-TECH",
    year: "2026",
    platform: "Web",
    cover: "linear-gradient(135deg, #1e293b 0%, #0f766e 55%, #5eead4 100%)",
    labelColor: "#99f6e4",
    desc: "A decision-support dashboard for insurance experts and lawyers calculating vehicle value loss under Turkish Constitutional Court precedent. Ships with a 27.5k-vehicle embedded valuation dataset and generates court-ready PDF reports.",
    feats: [
      "27.5k+ vehicle TSB Kasko value list, fully client-side",
      "Consistency validation engine for defensible valuations",
      "8-section PDF reports with QR verification",
      "Fuzzy search with Fuse.js",
    ],
    stack: ["Vue 3", "Tailwind", "pdfmake", "Fuse.js", "Vite"],
    repo: "https://github.com/berkaycefakar/EmsalAsistan",
  },
  {
    id: "munzursu",
    name: "MunzurSu",
    tagline: "Water delivery, on tap.",
    genre: "MOBILE / LOGISTICS",
    year: "2026",
    platform: "iOS · Android · Web",
    cover: "linear-gradient(135deg, #082f49 0%, #0284c7 55%, #7dd3fc 100%)",
    labelColor: "#bae6fd",
    desc: "An order platform for a regional water-delivery company. Customers order in two taps; admins manage orders by region with realtime updates, role-based access and push notifications.",
    feats: [
      "Realtime order flow with Supabase",
      "Role-based access: customer / admin / super-admin",
      "Multi-region admin dashboard",
      "Push notifications",
    ],
    stack: ["React Native", "Expo", "Supabase", "Zustand", "RN Paper"],
    repo: "https://github.com/berkaycefakar/MunzurSu",
  },
  {
    id: "ilkin",
    name: "İlkin Çeşme",
    tagline: "Therapy meets the open web.",
    genre: "WEB / FULL-STACK",
    year: "2026",
    platform: "Web (SSR)",
    cover: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #fbcfe8 100%)",
    labelColor: "#ddd6fe",
    desc: "A bilingual (TR/EN) site for a clinical psychologist: blog, workshops and a full appointment-booking system with weekly recurring availability, payment tracking and an admin panel for everything.",
    feats: [
      "Appointment engine: slots, confirmations, anamnesis forms",
      "Admin CRUD for blog & workshops",
      "TR/EN i18n, SSR with Nuxt 4",
      "SQLite via Drizzle ORM, email via nodemailer",
    ],
    stack: ["Nuxt 4", "Tailwind", "Drizzle ORM", "SQLite", "zod", "i18n"],
    repo: "https://github.com/berkaycefakar/ilkin-cesme",
  },
  {
    id: "muzico",
    name: "Muzico",
    tagline: "The first pressing.",
    genre: "ANDROID / MUSIC",
    year: "2025",
    platform: "Android",
    cover: "linear-gradient(135deg, #14532d 0%, #16a34a 55%, #fde047 100%)",
    labelColor: "#bef264",
    desc: "An Android music streaming app — the record that started my obsession with music software. Search tracks through Deezer & Spotify APIs, build playlists, and stream with ExoPlayer.",
    feats: [
      "Deezer & Spotify APIs via Retrofit",
      "Firebase Auth, Firestore & Storage",
      "ExoPlayer streaming, Coil artwork loading",
      "Jetpack Compose UI",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "ExoPlayer", "Retrofit"],
    repo: "https://github.com/berkaycefakar/Muzico",
  },
];

/* ---------- render the crate ---------- */
const crate = document.getElementById("crate");

crate.innerHTML = PROJECTS.map(
  (p, i) => `
  <article class="record" data-idx="${i}" style="--d:${(i % 6) * 90}ms">
    <div class="record__scene" tabindex="0" role="button"
         aria-label="Open details for ${p.name}">
      <div class="record__disc">
        <div class="record__label" style="background:${p.labelColor}">
          ${p.name.toUpperCase()}<br>33⅓ RPM
        </div>
      </div>
      <div class="record__sleeve" style="background:${p.cover}">
        <div class="record__genre"><span>${p.genre}</span><span>${p.year}</span></div>
        <h3 class="record__name">${p.name}<small>${p.tagline}</small></h3>
      </div>
    </div>
    <p class="record__caption">${p.platform}</p>
  </article>`
).join("");

/* ---------- modal (sneak peek) ---------- */
const modal = document.getElementById("modal");
const modalBody = modal.querySelector(".modal__body");
let lastFocused = null;

function openModal(p) {
  lastFocused = document.activeElement;
  const repoBtn = p.repo
    ? `<a class="btn btn--primary" href="${p.repo}" target="_blank" rel="noopener">View on GitHub ↗</a>`
    : `<span class="modal__badge">🔒 private build — ask me for a demo</span>`;
  modalBody.innerHTML = `
    <div class="modal__hero" style="background:${p.cover}">
      <h3>${p.name}</h3>
    </div>
    <div class="modal__content">
      <p class="modal__tagline">“${p.tagline}”</p>
      <p class="modal__desc">${p.desc}</p>
      <ul class="modal__feats">${p.feats.map((f) => `<li>${f}</li>`).join("")}</ul>
      <div class="modal__stack">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>
      <div class="modal__actions">
        ${repoBtn}
        <span class="modal__badge">${p.platform} · ${p.year}</span>
      </div>
    </div>`;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal__close").focus();
}

function closeModal() {
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") closeModal();
});

/* ---------- crate interactions: click vs drag ---------- */
const crateWrap = document.querySelector(".crate-wrap");
let dragState = null;

crateWrap.addEventListener("pointerdown", (e) => {
  dragState = { x: e.clientX, scroll: crateWrap.scrollLeft, moved: false };
});
crateWrap.addEventListener("pointermove", (e) => {
  if (!dragState) return;
  const dx = e.clientX - dragState.x;
  if (Math.abs(dx) > 6) {
    dragState.moved = true;
    crateWrap.classList.add("is-dragging");
    crateWrap.scrollLeft = dragState.scroll - dx;
  }
});
["pointerup", "pointerleave"].forEach((ev) =>
  crateWrap.addEventListener(ev, () => {
    crateWrap.classList.remove("is-dragging");
    // let the click handler read `moved` before clearing
    setTimeout(() => (dragState = null), 0);
  })
);
crate.addEventListener("click", (e) => {
  if (dragState && dragState.moved) return;
  const rec = e.target.closest(".record");
  if (rec) openModal(PROJECTS[+rec.dataset.idx]);
});
crate.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const rec = e.target.closest(".record");
  if (rec) { e.preventDefault(); openModal(PROJECTS[+rec.dataset.idx]); }
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("is-in")),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 5) * 90}ms`;
  io.observe(el);
});

/* ---------- animated counters ---------- */
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    counterIO.unobserve(en.target);
    const target = +en.target.dataset.count;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min((t - t0) / 1200, 1);
      en.target.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => counterIO.observe(el));

/* ---------- crate entrance: records rise out of the box ---------- */
const recordIO = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("is-in")),
  { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
);
document.querySelectorAll(".record").forEach((el) => recordIO.observe(el));

/* ---------- letter-by-letter reveal for the contact title ---------- */
const contactTitle = document.querySelector(".contact__title");
let charCount = 0;
(function splitChars(node) {
  [...node.childNodes].forEach((n) => {
    if (n.nodeType !== Node.TEXT_NODE) return splitChars(n);
    const frag = document.createDocumentFragment();
    for (const ch of n.textContent) {
      if (ch.trim() === "") { frag.append(ch); continue; }
      const s = document.createElement("span");
      s.className = "char";
      s.style.setProperty("--cd", `${charCount++ * 28}ms`);
      s.textContent = ch;
      frag.append(s);
    }
    n.replaceWith(frag);
  });
})(contactTitle);
io.observe(contactTitle); // reuses the .is-in observer

/* ---------- master frame loop: progress, parallax, lean, marquee, glow, nav ---------- */
const progressBar = document.querySelector(".progress");
const parallaxEls = [...document.querySelectorAll("[data-parallax]")];
const crateEl = document.querySelector(".crate");
const navEl = document.querySelector(".nav");
const marqueeTrack = document.querySelector(".marquee__track");
const glow = document.querySelector(".cursor-glow");

let lastY = scrollY, velocity = 0;
let marqueeX = 0, marqueeHalf = 0;
let pointerX = innerWidth / 2, pointerY = innerHeight / 2, glowX = pointerX, glowY = pointerY;
window.SCROLL = { y: 0, v: 0 }; // read by the 3D scene

window.addEventListener("pointermove", (e) => {
  pointerX = e.clientX; pointerY = e.clientY;
  glow.classList.add("is-on");
}, { passive: true });

const measureMarquee = () => (marqueeHalf = marqueeTrack.scrollWidth / 2);
measureMarquee();
window.addEventListener("resize", measureMarquee);

function onScrollFrame() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const y = scrollY;
  velocity += (y - lastY - velocity) * 0.12; // smoothed
  lastY = y;
  SCROLL.y = y;
  SCROLL.v = velocity;

  progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

  // nav ducks out of the way while scrolling down
  navEl.classList.toggle("is-hidden", velocity > 3 && y > 200);

  // records lean with scroll velocity, like flipping through a crate
  crateEl.style.setProperty("--wobble", Math.max(-6, Math.min(6, velocity * 0.06)).toFixed(2));

  // marquee speed & direction react to the scroll
  marqueeX -= 0.7 + Math.min(Math.abs(velocity) * 0.12, 5) * Math.sign(velocity || 1);
  if (marqueeX <= -marqueeHalf) marqueeX += marqueeHalf;
  if (marqueeX > 0) marqueeX -= marqueeHalf;
  marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(1)}px,0,0)`;

  // glow trails the pointer (composited transform, no layout)
  glowX += (pointerX - glowX) * 0.14;
  glowY += (pointerY - glowY) * 0.14;
  glow.style.transform = `translate3d(${(glowX - 250).toFixed(1)}px, ${(glowY - 250).toFixed(1)}px, 0)`;

  // section titles drift slower than the page
  for (const el of parallaxEls) {
    const r = el.getBoundingClientRect();
    const offset = (r.top + r.height / 2 - innerHeight / 2) * +el.dataset.parallax;
    el.style.transform = `translateY(${offset.toFixed(1)}px)`;
  }
  requestAnimationFrame(onScrollFrame);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  requestAnimationFrame(onScrollFrame);
}

/* ---------- Lenis smooth scrolling (optional, CDN) ---------- */
try {
  const { default: Lenis } = await import("https://unpkg.com/lenis@1.1.14/dist/lenis.mjs");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.style.scrollBehavior = "auto";
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1.05 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        lenis.scrollTo(a.getAttribute("href"), { duration: 1.4 });
      })
    );
  }
} catch (err) {
  console.warn("Lenis disabled:", err.message);
}

/* ============================================================
   Three.js hero — spinning vinyl + drifting particles
   (fails silently if the CDN is unreachable)
   ============================================================ */
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

try {
  const THREE = await import("three");
  const canvas = document.getElementById("hero-canvas");
  // cap the pixel ratio — full retina rendering is the main perf cost
  const dpr = Math.min(devicePixelRatio, 1.5);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: dpr < 1.5 });
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0.6, 8);

  /* -- vinyl record: disc + grooves texture drawn on a canvas -- */
  const texCanvas = document.createElement("canvas");
  texCanvas.width = texCanvas.height = 1024;
  const ctx = texCanvas.getContext("2d");
  const cx = 512;
  ctx.fillStyle = "#121014";
  ctx.beginPath(); ctx.arc(cx, cx, 512, 0, Math.PI * 2); ctx.fill();
  for (let r = 190; r < 500; r += 4) {           // grooves
    ctx.strokeStyle = `rgba(255,255,255,${0.02 + (r % 24 === 0 ? 0.05 : 0)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cx, r, 0, Math.PI * 2); ctx.stroke();
  }
  const grad = ctx.createLinearGradient(340, 340, 690, 690);  // center label
  grad.addColorStop(0, "#ff4fd8"); grad.addColorStop(0.5, "#a855f7"); grad.addColorStop(1, "#22d3ee");
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(cx, cx, 170, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#0b0a0e";
  ctx.beginPath(); ctx.arc(cx, cx, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.75)";
  ctx.font = "600 44px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("BERKAY CEFAKAR", cx, cx - 55);
  ctx.font = "28px 'JetBrains Mono', monospace";
  ctx.fillText("SIDE A · 33⅓ RPM", cx, cx + 75);

  const tex = new THREE.CanvasTexture(texCanvas);
  tex.anisotropy = 8;
  const vinyl = new THREE.Mesh(
    new THREE.CylinderGeometry(2.6, 2.6, 0.045, 96),
    [
      new THREE.MeshStandardMaterial({ color: 0x0d0c10, roughness: 0.45, metalness: 0.55 }),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.4 }),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.4 }),
    ]
  );
  vinyl.rotation.x = Math.PI / 2.35;
  vinyl.rotation.z = -0.25;
  scene.add(vinyl);

  /* -- particles -- */
  const N = 700;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - 0.5) * 26;
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0xa855f7, size: 0.035, transparent: true, opacity: 0.7 })
  );
  scene.add(points);

  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const key = new THREE.DirectionalLight(0xff4fd8, 2.2); key.position.set(4, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x22d3ee, 1.6); rim.position.set(-5, -2, 4); scene.add(rim);

  /* -- the vinyl journey: scroll scrubs the record through the page -- */
  let mouseX = 0, mouseY = 0;
  window.addEventListener("pointermove", (e) => {
    mouseX = (e.clientX / innerWidth) * 2 - 1;
    mouseY = (e.clientY / innerHeight) * 2 - 1;
  });

  let keyframes = [];
  let wide = true;

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wide = w > 900;

    // scroll keyframes: {at: scrollY, x, y, s (scale), o (opacity)}
    const col = document.getElementById("collection").offsetTop;
    const about = document.getElementById("about").offsetTop;
    const contact = document.getElementById("contact").offsetTop;
    const mx = wide ? 1 : 0.35;               // squeeze x-travel on mobile
    const ms = wide ? 1 : 0.62;
    keyframes = [
      { at: 0,                x:  3.4 * mx, y: wide ? 0.2 : 2.1, s: 1.0 * ms,  o: 1 },   // hero: stage right
      { at: col - h * 0.6,    x: -4.4 * mx, y: 0.9,              s: 0.6 * ms,  o: 0.9 }, // slides left over the crate
      { at: about - h * 0.5,  x: -7.5,      y: 0.4,              s: 0.45 * ms, o: 0 },   // exits during liner notes
      { at: contact - h * 1.1,x: -5.5 * mx, y: -0.6,             s: 0.7 * ms,  o: 0.5 }, // sneaks back in
      { at: contact - h * 0.2,x:  0,        y:  0.15,            s: 1.25 * ms, o: 1 },   // finale: behind the title
    ];
  }
  resize();
  window.addEventListener("resize", resize);

  const smooth = (k) => k * k * (3 - 2 * k);
  const lerp = (a, b, k) => a + (b - a) * k;

  function journey(y) {
    let a = keyframes[0], b = keyframes[0];
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (y >= keyframes[i].at) { a = keyframes[i]; b = keyframes[i + 1]; }
    }
    const k = smooth(Math.max(0, Math.min(1, (y - a.at) / Math.max(1, b.at - a.at))));
    return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), s: lerp(a.s, b.s, k), o: lerp(a.o, b.o, k) };
  }

  renderer.setAnimationLoop((t) => {
    const sc = window.SCROLL || { y: scrollY, v: 0 };
    if (!reducedMotion) {
      const p = journey(sc.y);
      vinyl.position.x = p.x;
      vinyl.position.y = p.y;
      vinyl.scale.setScalar(p.s);
      vinyl.visible = p.o > 0.02;
      vinyl.material.forEach?.((m) => { m.transparent = true; m.opacity = p.o; });

      // spin = time + scroll scrub + velocity "scratch"
      vinyl.rotation.y = t / 2800 + sc.y * 0.0035 + sc.v * 0.01;
      vinyl.rotation.x = Math.PI / 2.35 + mouseY * 0.06;
      vinyl.rotation.z = -0.25 + mouseX * 0.08;

      // starfield drifts against the scroll for depth
      points.position.y = sc.y * 0.0012;
      points.rotation.y = t / 40000;
    }
    renderer.render(scene, camera);
  });
} catch (err) {
  console.warn("3D hero disabled:", err.message);
}
