// ── NAV
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("solid", scrollY > 60);
});

// ── HERO CANVAS — ember particles
const canvas = document.getElementById("hero-canvas");
const ctx = canvas.getContext("2d");
let W, H;
const embers = [];

function resize() {
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
}
resize();
window.addEventListener("resize", resize);

for (let i = 0; i < 120; i++) {
  embers.push({
    x: Math.random() * W,
    y: Math.random() * H + H,
    r: Math.random() * 2.5 + 0.5,
    vx: (Math.random() - 0.5) * 0.6,
    vy: -(Math.random() * 0.8 + 0.3),
    life: Math.random(),
    maxLife: Math.random() * 0.6 + 0.4,
    hue: Math.random() > 0.6 ? 10 : 30,
  });
}

function drawEmbers() {
  ctx.clearRect(0, 0, W, H);
  embers.forEach((e) => {
    e.x += e.vx;
    e.y += e.vy;
    e.life -= 0.003;
    if (e.life <= 0 || e.y < -10) {
      e.x = Math.random() * W;
      e.y = H + 10;
      e.life = e.maxLife;
      e.vx = (Math.random() - 0.5) * 0.6;
      e.vy = -(Math.random() * 0.8 + 0.3);
    }
    const a = (e.life / e.maxLife) * 0.7;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${e.hue}, 100%, 60%, ${a})`;
    ctx.fill();
    // glow
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r * 3, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${e.hue}, 100%, 50%, ${a * 0.15})`;
    ctx.fill();
  });
  requestAnimationFrame(drawEmbers);
}
drawEmbers();

// ── INTERSECTION OBSERVER TO SCROLL
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("in");
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ── TICKER
const tickerItems = [
  "KORN · NOV 15 · NEW YORK",
  "MASTODON · NOV 22 · LOS ANGELES",
  "TOOL · DEC 05 · CHICAGO",
  "GOJIRA · DEC 12 · LONDON",
  "CONVERGE · DEC 19 · BOSTON",
  "BARONESS · JAN 10 · ATLANTA",
  "RAMMSTEIN · JAN 18 · SEATTLE",
  "KORN · FEB 02 · PORTLAND",
];
const inner = document.getElementById("tickerInner");
// duplicate for seamless loop
[...tickerItems, ...tickerItems].forEach((t) => {
  const span = document.createElement("span");
  span.className = "ticker-item";
  span.textContent = t;
  inner.appendChild(span);
});

// ── EVENTS DATA
const eventsData = [
  {
    day: "15",
    month: "NOV",
    year: "2026",
    band: "KORN",
    venue: "Madison Square Garden",
    city: "New York, NY",
    genre: "metal",
    support: "+ Soulfly, Nervosa",
    price: "$49+",
    status: "available",
  },
  {
    day: "22",
    month: "NOV",
    year: "2026",
    band: "Mastodon",
    venue: "The Forum",
    city: "Los Angeles, CA",
    genre: "metal",
    support: "+ Kvelertak",
    price: "$55+",
    status: "limited",
  },
  {
    day: "28",
    month: "NOV",
    year: "2026",
    band: "Refused",
    venue: "Ryman Auditorium",
    city: "Nashville, TN",
    genre: "punk",
    support: "+ Hot Snakes",
    price: "$38+",
    status: "available",
  },
  {
    day: "05",
    month: "DEC",
    year: "2026",
    band: "Tool",
    venue: "United Center",
    city: "Chicago, IL",
    genre: "metal",
    support: "+ Failure",
    price: "$79+",
    status: "limited",
  },
  {
    day: "09",
    month: "DEC",
    year: "2026",
    band: "Deftones",
    venue: "Alexandra Palace",
    city: "London, UK",
    genre: "rock",
    support: "+ Health",
    price: "£45+",
    status: "available",
  },
  {
    day: "12",
    month: "DEC",
    year: "2026",
    band: "Gojira",
    venue: "O2 Arena",
    city: "London, UK",
    genre: "metal",
    support: "+ Employed to Serve",
    price: "£52+",
    status: "available",
  },
  {
    day: "18",
    month: "DEC",
    year: "2026",
    band: "Converge",
    venue: "House of Blues",
    city: "Boston, MA",
    genre: "punk",
    support: "+ Cult Leader",
    price: "$30+",
    status: "sold",
  },
  {
    day: "27",
    month: "DEC",
    year: "2026",
    band: "Baroness",
    venue: "The Tabernacle",
    city: "Atlanta, GA",
    genre: "rock",
    support: "+ Nothing",
    price: "$35+",
    status: "available",
  },
  {
    day: "10",
    month: "JAN",
    year: "2027",
    band: "Rammstein",
    venue: "Paramount Theatre",
    city: "Seattle, WA",
    genre: "metal",
    support: "+ Car Bomb",
    price: "$44+",
    status: "available",
  },
  {
    day: "18",
    month: "JAN",
    year: "2027",
    band: "Neurosis",
    venue: "Crystal Ballroom",
    city: "Portland, OR",
    genre: "metal",
    support: "+ Intronaut",
    price: "$40+",
    status: "limited",
  },
  {
    day: "02",
    month: "FEB",
    year: "2027",
    band: "KORN",
    venue: "Webster Hall",
    city: "New York, NY",
    genre: "metal",
    support: "+ Knocked Loose",
    price: "$28+",
    status: "available",
  },
  {
    day: "14",
    month: "FEB",
    year: "2027",
    band: "Cult of Luna",
    venue: "El Rey Theatre",
    city: "Los Angeles, CA",
    genre: "metal",
    support: "+ Russian Circles",
    price: "$36+",
    status: "available",
  },
];

let activeFilter = "all";
function renderEvents() {
  const list = document.getElementById("eventsList");
  list.innerHTML = "";
  const filtered =
    activeFilter === "all"
      ? eventsData
      : eventsData.filter((e) => e.genre === activeFilter);
  filtered.forEach((ev, i) => {
    const row = document.createElement("div");
    row.className = "event-row reveal";
    row.style.transitionDelay = (i % 6) * 0.05 + "s";
    row.innerHTML = `
      <div class="event-date-col">
        <div class="ev-day">${ev.day}</div>
        <div class="ev-month">${ev.month}</div>
        <div class="ev-year">${ev.year}</div>
      </div>
      <div class="event-info-col">
        <div class="ev-band">${ev.band}</div>
        <div class="ev-details">
          <span class="ev-venue">${ev.venue}</span>
          <span class="ev-dot">·</span>
          <span class="ev-city">${ev.city}</span>
          <span class="ev-genre-tag">${ev.genre}</span>
        </div>
        <div class="ev-support">${ev.support}</div>
      </div>
      <div class="event-action-col">
        <div class="ev-price">${ev.price}</div>
        <div class="ev-status ${ev.status}">${ev.status === "available" ? "Tickets Available" : ev.status === "limited" ? "Limited" : "Sold Out"}</div>
        <button class="ev-ticket-btn ${ev.status === "sold" ? "sold" : ""}">${ev.status === "sold" ? "Sold Out" : "Get Tickets"}</button>
      </div>
    `;
    list.appendChild(row);
    observer.observe(row);
  });
}
renderEvents();

document.getElementById("filterTabs").addEventListener("click", (e) => {
  if (!e.target.matches(".filter-tab")) return;
  document
    .querySelectorAll(".filter-tab")
    .forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active");
  activeFilter = e.target.dataset.filter;
  renderEvents();
});

// ── GALLERY
const galleryData = [
  {
    src: "https://images.unsplash.com/photo-1609800029525-b91fdea39774?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    label: "The Pit · NYC 2025",
  },
  {
    src: "https://images.unsplash.com/photo-1703616443995-d15243fae261?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    label: "Stage Dive · Chicago",
  },
  {
    src: "https://images.unsplash.com/photo-1569498283086-7e7c11aa32d0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    label: "Crowd · London O2",
  },
  {
    src: "https://images.unsplash.com/photo-1734120113511-3fc3daa90633?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    label: "Frontman · LA 2025",
  },
  {
    src: "https://images.unsplash.com/photo-1528489290689-444dece355b6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    label: "Festival Grounds",
  },
  {
    src: "https://images.unsplash.com/photo-1535571792787-fdc0128c1dfc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    label: "Late Set · Portland",
  },
];
const grid = document.getElementById("galleryGrid");
galleryData.forEach((g) => {
  const item = document.createElement("div");
  item.className = "gal-item reveal";
  item.innerHTML = `
    <img src="${g.src}" alt="${g.label}" class="gal-img" onerror="this.style.display='none'">
    <div class="gal-overlay"></div>
    <div class="gal-label"><span>${g.label}</span></div>
  `;
  grid.appendChild(item);
  observer.observe(item);
});

// ── ARTISTS
const artistsData = [
  {
    name: "Gojira",
    genre: "Death Metal",
    dates: "4 Shows This Season",
    img: "https://i.ytimg.com/vi/FNdC_3LR2AI/maxresdefault.jpg",
  },
  {
    name: "Mastodon",
    genre: "Progressive Metal",
    dates: "2 Shows This Season",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF6TC-hWLFa0DV86_TnBk2a9f4wJOesPDUwOtk6bsRHvJU_FtoRscxEswFVozwlVqydJRjmOKZyeKQQTDR32Ghy70eHTQTJfH1bE4TKkI&s=10",
  },
  {
    name: "Tool",
    genre: "Art Metal",
    dates: "1 Show This Season",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlvKk2SukqfAp2Y9odUQnytwKz4WsH_0Kig8-rnPrR9vLS76mIXexeOOwJ&s=10",
  },
  {
    name: "Deftones",
    genre: "Alternative Metal",
    dates: "3 Shows This Season",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfrY8fhJTaUaTT8hl2ZVt0tMfeS11i0K5O6CUn74s3A_4qqR0S_EcYe_lr&s=10",
  },
  {
    name: "Converge",
    genre: "Metalcore / Hardcore",
    dates: "5 Shows This Season",
    img: "https://portalternativo.com/wp-content/uploads/2012/10/Converge.jpg",
  },
  {
    name: "Rammstein",
    genre: "Industrial-Metal",
    dates: "2 Shows This Season",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUhgC_mtZdliuVXcUo2T65zi2I81491ieX3p57alcrLdWYmmfbHaGmPeQ8&s=10",
  },
  {
    name: "Baroness",
    genre: "Sludge / Prog",
    dates: "3 Shows This Season",
    img: "https://cdn-images.dzcdn.net/images/artist/ef9d21b7325b38aa4c8c3a6d4dda7329/1900x1900-000000-81-0-0.jpg",
  },
  {
    name: "KORN",
    genre: "Nu-Metal",
    dates: "2 Shows This Season",
    img: "https://indierocks.sfo3.cdn.digitaloceanspaces.com/wp-content/uploads/bfi_thumb/Korn_Prensa_Photo-Brian-Ziff-1hy1aw3caukg3ex0dqrx52sicgrvamw7uh9gh28cka0wspvmhpi43rgiit6tds.jpg",
  },
];
const agrid = document.getElementById("artistsGrid");
artistsData.forEach((a, i) => {
  const card = document.createElement("div");
  card.className = "artist-card reveal";
  card.style.transitionDelay = i * 0.07 + "s";
  card.innerHTML = `
    <img src="${a.img}" alt="${a.name}" class="artist-img" onerror="this.style.display='none'">
    <div class="artist-overlay"></div>
    <div class="artist-info">
      <div class="artist-name">${a.name}</div>
      <div class="artist-genre">${a.genre}</div>
      <div class="artist-dates">${a.dates}</div>
    </div>
  `;
  agrid.appendChild(card);
  observer.observe(card);
});

function animateCounter(el, target) {
  const duration = 1800;
  const start = performance.now();
  const suffix = el.dataset.suffix || "";
  el.classList.add("scrambling");
  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    if (progress < 1) {
      const display =
        progress < 0.7
          ? Math.floor(Math.random() * Math.max(target * 2, 99))
          : Math.floor(eased * target);
      el.textContent = display + suffix;
      requestAnimationFrame(tick);
    } else {
      el.textContent = target + suffix;
      el.classList.remove("scrambling");
    }
  }
  requestAnimationFrame(tick);
}
