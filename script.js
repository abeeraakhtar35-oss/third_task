// ---------- Flower alphabet: [name, petals, shape, petalColor, innerColor, centerColor, centerSize] ----------
const FLOWERS = {
  A: ["Anemone",        6,  "round", "#b79cff", "#e6dcff", "#3b2a63", 0.22],
  B: ["Buttercup",      5,  "round", "#ffd93b", "#fff0a0", "#e8a800", 0.18],
  C: ["Carnation",      14, "point", "#ff6f91", "#ffb3c6", "#d63a64", 0.15],
  D: ["Daisy",          12, "long",  "#ffffff", "#fff7d6", "#ffc800", 0.25],
  E: ["Echinacea",      10, "long",  "#d96bd0", "#f3b2ee", "#b5651d", 0.3],
  F: ["Freesia",        6,  "point", "#ffe45e", "#fff4a8", "#f59e0b", 0.14],
  G: ["Gardenia",       8,  "blob",  "#fffdf5", "#f1ead0", "#e9d9a0", 0.16],
  H: ["Hibiscus",       5,  "blob",  "#ff4d6d", "#ff8fa3", "#ffd23f", 0.14],
  I: ["Iris",           6,  "blob",  "#7c6cf0", "#b9b0ff", "#ffd23f", 0.14],
  J: ["Jasmine",        5,  "point", "#ffffff", "#fdf3f7", "#ffd9a0", 0.12],
  K: ["Kalanchoe",      4,  "round", "#ff8a5b", "#ffc1a6", "#c2410c", 0.13],
  L: ["Lily",           6,  "point", "#ffb3d9", "#ffe0f0", "#e0559a", 0.12],
  M: ["Marigold",       16, "round", "#ffa62b", "#ffd27a", "#d97706", 0.16],
  N: ["Narcissus",      6,  "round", "#fff7b0", "#ffffff", "#ff9f1c", 0.22],
  O: ["Orchid",         5,  "blob",  "#e879f9", "#f5c2fb", "#fff1a8", 0.15],
  P: ["Peony",          10, "round", "#ff9ec4", "#ffd0e3", "#ffe66d", 0.12],
  Q: ["Queen Anne's lace", 9, "blob", "#ffffff", "#f3f3f3", "#e8d5e8", 0.12],
  R: ["Rose",           8,  "round", "#e63965", "#ff7f9f", "#b0173f", 0.2],
  S: ["Sunflower",      18, "long",  "#ffc400", "#ffdf6b", "#5c3a1e", 0.42],
  T: ["Tulip",          0,  "cup",   "#ff5c8a", "#ff9db9", "#ff5c8a", 0],
  U: ["Ursinia",        12, "long",  "#ff9f40", "#ffcf99", "#5b2a86", 0.22],
  V: ["Violet",         5,  "blob",  "#8f6bd6", "#c5b0f0", "#ffe680", 0.12],
  W: ["Wisteria",       5,  "blob",  "#b49cf5", "#dccffa", "#ffffff", 0.12],
  X: ["Xeranthemum",    11, "point", "#f48fb1", "#fbc9dc", "#fff0a0", 0.2],
  Y: ["Yarrow",         5,  "round", "#fff27a", "#fffbc4", "#e6c200", 0.2],
  Z: ["Zinnia",         13, "round", "#ff5964", "#ffa3a8", "#ffd166", 0.2]
};

// ---------- Helpers ----------
function seededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261;
  for (const ch of str) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function petalPath(shape, R) {
  switch (shape) {
    case "round": return `<ellipse cx="0" cy="${-0.55 * R}" rx="${0.32 * R}" ry="${0.5 * R}"/>`;
    case "long":  return `<ellipse cx="0" cy="${-0.68 * R}" rx="${0.14 * R}" ry="${0.38 * R}"/>`;
    case "point": return `<path d="M0,0 Q${0.38 * R},${-0.5 * R} 0,${-1.05 * R} Q${-0.38 * R},${-0.5 * R} 0,0Z"/>`;
    default:      return `<circle cx="0" cy="${-0.6 * R}" r="${0.38 * R}"/>`;
  }
}

// One flower head, centred on (0,0) with radius R
function flowerHead(def, R) {
  const [, count, shape, c1, c2, cc, cs] = def;
  const stroke = 'stroke="rgba(120,40,80,0.18)" stroke-width="1"';
  if (shape === "cup") {
    const side = (dir) =>
      `<path d="M0,${0.7 * R} Q${dir * 0.95 * R},${0.3 * R} ${dir * 0.55 * R},${-0.9 * R} Q${dir * 0.2 * R},${-0.3 * R} 0,${0.7 * R}Z" fill="${c2}" ${stroke}/>`;
    return side(-1) + side(1) +
      `<path d="M0,${0.75 * R} Q${-0.7 * R},${0.1 * R} 0,${-1.15 * R} Q${0.7 * R},${0.1 * R} 0,${0.75 * R}Z" fill="${c1}" ${stroke}/>`;
  }
  let out = "";
  for (let k = 0; k < count; k++) {
    out += `<g transform="rotate(${(360 / count) * k})" fill="${c1}" ${stroke}>${petalPath(shape, R)}</g>`;
  }
  if (count <= 10 || shape === "round") {
    for (let k = 0; k < count; k++) {
      out += `<g transform="rotate(${(360 / count) * (k + 0.5)}) scale(0.62)" fill="${c2}" opacity="0.95">${petalPath(shape, R)}</g>`;
    }
  }
  out += `<circle r="${cs * R}" fill="${cc}" ${stroke}/>`;
  if (shape === "long" && cs > 0.25) {
    out += `<circle r="${cs * R * 0.5}" fill="rgba(255,255,255,0.18)"/>`;
  }
  return out;
}

function leaf(x, y, angle, len, color) {
  return `<g transform="translate(${x},${y}) rotate(${angle})">
    <path d="M0,0 Q${len * 0.35},${-len * 0.28} ${len},0 Q${len * 0.35},${len * 0.28} 0,0Z" fill="${color}"/>
  </g>`;
}

function miniFlower(letter) {
  const def = FLOWERS[letter];
  return `<svg viewBox="-30 -30 60 60" aria-hidden="true"><g>${flowerHead(def, 22)}</g></svg>`;
}

// ---------- Bouquet builder ----------
function buildBouquet(letters, seed) {
  const rand = seededRandom(seed);
  const n = letters.length;
  const ax = 200, ay = 410;
  const size = Math.max(26, Math.min(42, 50 - n * 1.6));
  const spread = n === 1 ? 0 : 50;

  // Place each letter's flower on a fan, alternating long and short stems
  const items = letters.map((L, i) => {
    const t = n === 1 ? 0 : (i + 0.5) / n * 2 - 1;
    const angle = t * spread + (rand() - 0.5) * 6;
    const high = i % 2 === 0;
    const r = (high ? 195 : 140) + (rand() - 0.5) * 18;
    const rad = angle * Math.PI / 180;
    return {
      L, angle,
      x: ax + r * Math.sin(rad),
      y: ay - r * Math.cos(rad),
      rot: rand() * 360,
      high
    };
  });
  items.sort((a, b) => a.y - b.y); // back (higher) flowers first

  let stems = "", leaves = "", heads = "";
  const greens = ["#4caf6a", "#3f9e5c", "#63c27d"];
  for (let k = 0; k < 7; k++) {
    const ang = -48 + k * 16 + (rand() - 0.5) * 6;
    const rad = ang * Math.PI / 180;
    const len = 90 + rand() * 40;
    const lx = ax + len * Math.sin(rad), ly = ay - len * Math.cos(rad);
    leaves += leaf(lx * 0.5 + ax * 0.5, ly * 0.5 + ay * 0.5, ang - 90 + (k % 2 ? 40 : -40), 60, greens[k % 3]);
    leaves += leaf(ax, ay, ang - 90, 150 + rand() * 20, greens[(k + 1) % 3]);
  }

  items.forEach((it, idx) => {
    const cx = (ax + it.x) / 2 + (rand() - 0.5) * 14;
    const cy = (ay + it.y) / 2;
    stems += `<path d="M${ax},${ay + 20} Q${cx},${cy} ${it.x},${it.y}" stroke="#3f9e5c" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    const def = FLOWERS[it.L];
    heads += `<g class="bloom" style="animation-delay:${(idx * 0.12).toFixed(2)}s">
      <g transform="translate(${it.x.toFixed(1)},${it.y.toFixed(1)}) rotate(${it.rot.toFixed(0)})">${flowerHead(def, size)}</g></g>`;
  });

  // Wrapping paper (cone) with a lighter folded front
  const paper = `
    <path d="M88,338 Q200,318 312,338 L224,500 Q200,508 176,500Z" fill="#ffb8d6" stroke="#e77ba9" stroke-width="2" stroke-linejoin="round"/>
    <path d="M200,352 L312,338 L224,500 Q200,508 200,500Z" fill="#ffd6e8" opacity="0.9"/>
    <path d="M88,338 Q200,370 312,338" fill="none" stroke="#e77ba9" stroke-width="2"/>
    <g fill="#ffffff" opacity="0.85">
      <circle cx="160" cy="395" r="4"/><circle cx="215" cy="405" r="4"/><circle cx="190" cy="440" r="4"/>
      <circle cx="240" cy="385" r="4"/><circle cx="205" cy="470" r="3.5"/><circle cx="150" cy="430" r="3.5"/>
    </g>`;

  // Ribbon bow
  const bow = `
    <g transform="translate(200,420)">
      <path d="M0,0 Q-20,50 -34,78 L-14,70 L-6,92 Q4,40 0,0Z" fill="#c2457f"/>
      <path d="M0,0 Q20,50 34,78 L14,70 L6,92 Q-4,40 0,0Z" fill="#d95c96"/>
      <path d="M0,0 C-30,-38 -64,-14 -52,10 C-44,24 -14,12 0,0Z" fill="#e8588f" stroke="#b02362" stroke-width="1.5"/>
      <path d="M0,0 C30,-38 64,-14 52,10 C44,24 14,12 0,0Z" fill="#ef6fa2" stroke="#b02362" stroke-width="1.5"/>
      <circle r="9" fill="#c2457f" stroke="#b02362" stroke-width="1.5"/>
    </g>`;

  return stems + leaves + heads + paper + bow;
}

// ---------- Page logic ----------
const input = document.getElementById("nameInput");
const message = document.getElementById("message");
const resultCard = document.getElementById("resultCard");
const svg = document.getElementById("bouquet");
const legend = document.getElementById("legend");
let currentLetters = [];
let currentName = "";
let shuffleCount = 0;

function makeBouquet(isShuffle) {
  message.textContent = "";
  if (!isShuffle) {
    const raw = input.value.trim();
    const letters = raw.toUpperCase().replace(/[^A-Z]/g, "").split("");
    if (letters.length === 0) {
      message.textContent = "Please type a name using English letters (A to Z).";
      resultCard.hidden = true;
      return;
    }
    if (letters.length > 14) {
      message.textContent = "Long name! We used the first 14 letters to keep the bouquet tidy.";
    }
    currentLetters = letters.slice(0, 14);
    currentName = raw;
    shuffleCount = 0;
  } else {
    shuffleCount++;
  }

  const seed = hashString(currentName.toUpperCase()) + shuffleCount * 7919;
  svg.innerHTML = buildBouquet(currentLetters, seed);
  document.getElementById("title").textContent = "A bouquet for " + currentName;

  legend.innerHTML = "";
  currentLetters.forEach(function (L) {
    const li = document.createElement("li");
    li.innerHTML = miniFlower(L) + "<span><strong>" + L + "</strong> is for " + FLOWERS[L][0] + "</span>";
    legend.appendChild(li);
  });
  resultCard.hidden = false;
}

// Alphabet reference
const alphabet = document.getElementById("alphabet");
Object.keys(FLOWERS).forEach(function (L) {
  const li = document.createElement("li");
  li.innerHTML = miniFlower(L) + "<span><strong>" + L + "</strong> " + FLOWERS[L][0] + "</span>";
  alphabet.appendChild(li);
});

document.getElementById("makeBtn").addEventListener("click", function () { makeBouquet(false); });
document.getElementById("shuffleBtn").addEventListener("click", function () { makeBouquet(true); });
input.addEventListener("keydown", function (e) { if (e.key === "Enter") makeBouquet(false); });
