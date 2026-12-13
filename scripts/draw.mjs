// Makes the site's hand-drawn pictures. Run it after changing a drawing:
//   node scripts/draw.mjs
// Each ink line is a list of points. The script bends it into a smooth curve,
// adds a slight wobble and varies the thickness, the way a brush pen does.
// It writes the .svg files in src/assets/art (don't edit those by hand).
import fs from "node:fs";

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const r1 = (n) => Math.round(n * 10) / 10;

// Smooth random wave: a value between -1 and 1 that drifts slowly along the line.
function wave(step) {
  const v = Array.from({ length: 400 }, () => rnd() * 2 - 1);
  return (d) => {
    const x = d / step, i = Math.floor(x), f = x - i, t = f * f * (3 - 2 * f);
    return v[i % 400] * (1 - t) + v[(i + 1) % 400] * t;
  };
}
function curve(pts, closed) {
  const out = [], n = pts.length, at = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const steps = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 8));
    for (let s = 0; s < steps; s++) {
      const t = s / steps, q = (k) =>
        0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push([q(0), q(1)]);
    }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}
const smooth = (p) => {
  let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${r1(p[i][0])} ${r1(p[i][1])} ${r1((p[i][0] + p[i + 1][0]) / 2)} ${r1((p[i][1] + p[i + 1][1]) / 2)}`;
  return d;
};

// An ink line. w = thickness, wob = how unsteady the hand is.
function ink(pts, { w = 5, wob = 1.2, fill = "ink", closed = false } = {}) {
  if (closed) pts = [...pts, pts[0], pts[1]];
  const c = curve(pts), nx = wave(38), ny = wave(38), nw = wave(60);
  const len = c.length, L = [], R = [];
  let d = 0;
  for (let i = 0; i < len; i++) {
    if (i) d += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    const a = c[Math.max(0, i - 1)], b = c[Math.min(len - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = -(b[1] - a[1]) / l, uy = (b[0] - a[0]) / l;
    const taper = Math.min(1, 0.45 + i / 6, 0.45 + (len - 1 - i) / 6);
    const h = (w / 2) * (1 + 0.28 * nw(d)) * taper, x = c[i][0] + nx(d) * wob, y = c[i][1] + ny(d) * wob;
    L.push([x + ux * h, y + uy * h]);
    R.push([x - ux * h, y - uy * h]);
  }
  return `<path class="${fill}" d="${smooth([...L, ...R.reverse(), L[0]])}Z"/>`;
}
// A cut-paper shape.
function paper(pts, cls, wob = 2) {
  const c = curve(pts, true), nx = wave(50), ny = wave(50);
  let d = 0;
  const p = c.map((q, i) => {
    if (i) d += Math.hypot(q[0] - c[i - 1][0], q[1] - c[i - 1][1]);
    return [q[0] + nx(d) * wob, q[1] + ny(d) * wob];
  });
  return `<path class="${cls}" d="${smooth([...p, p[0], p[1]])}Z"/>`;
}
const ring = (cx, cy, rx, ry = rx, n = 10, from = -1.2, over = 0.5) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((Math.PI * 2 + over) * i) / n, k = 1 + 0.03 * Math.sin(a * 2 + 1);
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
const disc = (cx, cy, rx, ry = rx, n = 9) => ring(cx, cy, rx, ry, n, 0, 0).slice(0, n);
// Box corners get extra points close together, so the curve stays boxy.
function box(x, y, w, h, r = 10) {
  const k = r * 0.3, e = r * 1.7;
  return [[x + r, y], [x + e, y], [x + w / 2, y - 1], [x + w - e, y], [x + w - r, y], [x + w - k, y + k], [x + w, y + r], [x + w, y + e], [x + w + 1, y + h / 2], [x + w, y + h - e], [x + w, y + h - r], [x + w - k, y + h - k], [x + w - r, y + h], [x + w - e, y + h], [x + w / 2, y + h + 1], [x + e, y + h], [x + r, y + h], [x + k, y + h - k], [x, y + h - r], [x, y + h - e], [x - 1, y + h / 2], [x, y + e], [x, y + r], [x + k, y + k]];
}
const move = (pts, dx, dy, s = 1) => pts.map(([x, y]) => [x * s + dx, y * s + dy]);

function tangle(cx, cy, r) {
  const p = [];
  for (let i = 0; i < 54; i++) {
    const a = i * 1.9 + rnd() * 1.1, q = r * (0.2 + 0.8 * rnd());
    p.push([cx + Math.cos(a) * q * 1.1, cy + Math.sin(a) * q]);
  }
  return p;
}
function wheel(cx, cy, r) {
  const a = [0.4, 2.5, 4.6];
  return [
    ink(ring(cx, cy, r), { w: 5 }),
    ...a.map((t) => ink([[cx, cy], [cx + Math.cos(t) * r * 0.5, cy + Math.sin(t) * r * 0.5], [cx + Math.cos(t) * r * 0.97, cy + Math.sin(t) * r * 0.97]], { w: 4 })),
    paper(disc(cx, cy, r * 0.16), "ink", 0.5),
  ].join("");
}
function phone(x, y, w, h) {
  return [
    paper(box(x, y, w, h, 26), "paper", 1),
    wheel(x + w / 2, y + h * 0.35, w * 0.29),
    ink([[x + w * 0.2, y + h * 0.66], [x + w * 0.5, y + h * 0.655], [x + w * 0.8, y + h * 0.665]], { w: 5 }),
    ink([[x + w * 0.2, y + h * 0.74], [x + w * 0.4, y + h * 0.745], [x + w * 0.6, y + h * 0.738]], { w: 5 }),
    paper(box(x + w * 0.2, y + h * 0.82, w * 0.6, h * 0.085, 10), "clay", 1),
  ].join("");
}
// Someone sitting at the table. dir 1 looks right, -1 looks left.
function person(x, base, dir, body, hair) {
  const m = (pts) => pts.map(([a, b]) => [x + a * dir, base + b]);
  const head = [12, -206];
  return [
    paper(m([[-62, 4], [-66, -60], [-54, -118], [-22, -146], [12, -146], [38, -122], [46, -78], [44, -30], [50, 4]]), body, 2),
    paper(m([[0, -142], [2, -176], [25, -176], [27, -142]]), "paper", 0.3),
    ink(m([[2, -150], [4, -166], [0, -178]]), { w: 5 }),
    ink(m([[24, -148], [26, -160], [25, -170]]), { w: 5 }),
    paper(m([[head[0] - 34, head[1]], [head[0] - 24, head[1] - 34], [head[0] + 8, head[1] - 42], [head[0] + 32, head[1] - 22], [head[0] + 36, head[1] + 2], [head[0] + 45, head[1] + 13], [head[0] + 34, head[1] + 19], [head[0] + 26, head[1] + 38], [head[0] - 4, head[1] + 42], [head[0] - 28, head[1] + 26]]), "paper", 0.8),
    ink(m([[head[0] - 14, head[1] + 36], [head[0] + 8, head[1] + 43], [head[0] + 27, head[1] + 36], [head[0] + 33, head[1] + 20], [head[0] + 45, head[1] + 13], [head[0] + 36, head[1] + 1], [head[0] + 33, head[1] - 16]]), { w: 5, wob: 0.6 }),
    hair === "bun"
      ? paper(m([[-24, -186], [-34, -214], [-22, -246], [8, -256], [40, -240], [44, -224], [22, -226], [8, -212], [4, -190], [-8, -176]]), "ink", 1.2) + paper(m([[-44, -240], [-38, -262], [-18, -262], [-12, -244], [-28, -232]]), "ink", 1)
      : paper(m([[-20, -178], [-32, -208], [-24, -242], [2, -262], [34, -256], [52, -236], [34, -228], [10, -226], [4, -206], [-4, -184]]), "ink", 1.5),
    paper(m(disc(head[0] + 22, head[1] + 2, 3.4)), "ink", 0.2),
    ink(m([[-30, -116], [-24, -92], [4, -76], [40, -76], [70, -80]]), { w: 5 }),
    paper(m([[66, -82], [76, -90], [88, -84], [88, -75], [74, -73]]), "paper", 0.3) + ink(m([[68, -82], [76, -90], [88, -85], [89, -76], [74, -73]]), { w: 4 }),
  ].join("");
}
const table = (x, y, w) =>
  ink([[x, y], [x + w * 0.3, y - 1], [x + w * 0.7, y + 1], [x + w, y]], { w: 6 }) +
  ink([[x + w * 0.2, y + 4], [x + w * 0.18, y + 34], [x + w * 0.17, y + 66]], { w: 5 }) +
  ink([[x + w * 0.8, y + 4], [x + w * 0.82, y + 34], [x + w * 0.83, y + 66]], { w: 5 });
const laptop = (x, y) =>
  `<path class="paper" d="M${x} ${y - 4}L${x + 13} ${y - 63}L${x + 92} ${y - 63}L${x + 80} ${y - 4}Z"/>` +
  ink([[x, y - 5], [x + 6, y - 36], [x + 13, y - 62], [x + 15, y - 64], [x + 52, y - 64], [x + 90, y - 63], [x + 92, y - 60], [x + 86, y - 30], [x + 80, y - 5]], { w: 4.5, wob: 0.5 }) +
  ink([[x - 40, y - 4], [x + 20, y - 4], [x + 82, y - 4]], { w: 6 });

// ── The drawings ─────────────────────────────────────────────
const art = {};

// Home page, wide: tangle → two people at a table → phone.
{
  const t = tangle(140, 205, 100);
  const lead = [[214, 268], [268, 318], [330, 372], [400, 396], [470, 398]];
  const out = [[838, 398], [896, 396], [950, 366], [968, 310], [940, 268], [904, 290], [922, 342], [976, 372], [1022, 378], [1042, 366]];
  const px = 1044, py = 56, pw = 178, ph = 342;
  const round = [[px, 352], [px - 1, 220], [px, 82], [px + 8, 64], [px + 26, 56], [px + 90, 55], [px + 152, 57], [px + 170, 65], [px + 178, 83], [px + 179, 220], [px + 178, 372], [px + 170, 390], [px + 152, 398], [px + 90, 399], [px + 26, 398], [px + 8, 390], [px, 372], [px - 1, 340]];
  art.StoryWide = { box: "0 0 1280 440", label: "A tangled line passes two people talking at a table and turns into a phone app", body: [
    paper([[40, 190], [80, 90], [190, 70], [272, 140], [262, 260], [170, 336], [70, 300]], "oat", 4),
    paper([[392, 300], [430, 130], [560, 60], [720, 64], [880, 110], [916, 250], [884, 396], [640, 404], [420, 396]], "clay", 5),
    paper([[1002, 300], [1010, 130], [1080, 34], [1190, 20], [1262, 120], [1266, 300], [1210, 416], [1070, 420]], "sage", 4),
    `<g class="line" clip-path="url(#c)">${ink([...t, ...lead], { w: 5, wob: 1 })}`,
    `${person(530, 398, 1, "oat", "short")}${person(790, 398, -1, "sky", "bun")}${table(548, 330, 224)}${laptop(626, 330)}${ink(move([[0, 0], [12, -11], [24, 2], [36, -10], [48, 3], [60, -8]], 622, 206), { w: 5 })}${ink(move([[0, 0], [12, -10], [24, 2], [36, -9]], 650, 176), { w: 5 })}${ink([[470, 398], [560, 400], [660, 397], [760, 400], [838, 398]], { w: 5 })}`,
    `${ink(out, { w: 5 })}${phone(px, py, pw, ph)}${ink(round, { w: 7, wob: 0.8 })}</g>`,
  ].join("") };
}
// Home page, on a phone: tangle → phone app.
{
  const t = tangle(110, 150, 82);
  art.StorySmall = { box: "0 0 400 340", label: "A tangled line turns into a phone app", body: [
    paper([[14, 150], [50, 50], [140, 36], [212, 100], [200, 210], [120, 262], [36, 236]], "clay", 4),
    paper([[222, 240], [224, 90], [290, 14], [372, 40], [392, 180], [370, 306], [270, 326]], "sage", 4),
    `<g class="line" clip-path="url(#c)">${ink([...t, [150, 226], [172, 278], [206, 306], [236, 290], [232, 258], [204, 262], [206, 300], [236, 316], [250, 300]], { w: 5, wob: 1 })}`,
    `${phone(250, 38, 120, 240)}${ink(box(250, 38, 120, 240, 20), { w: 6, wob: 0.7, closed: true })}</g>`,
  ].join("") };
}
// A die and a plate for the app panels, a lamp for Prayatna.
art.Plate = { box: "0 0 120 100", body: paper(disc(60, 52, 42), "paper", 1.5) + ink(ring(60, 52, 42), { w: 4.5 }) + ink(ring(60, 52, 25), { w: 3.5 }) + ink([[6, 22], [7, 50], [5, 82]], { w: 4.5 }) + ink([[0, 20], [0, 36], [6, 42], [13, 36], [13, 20]].map(([a, b]) => [a + 1, b]), { w: 3.5 }) + ink([[115, 18], [112, 50], [114, 84]], { w: 5 }) };
art.Dice = { box: "0 0 120 100", body: paper([[12, 40], [58, 22], [78, 66], [32, 86]], "paper", 1) + ink([[12, 41], [34, 32], [57, 23], [60, 25], [69, 45], [78, 65], [76, 69], [54, 78], [33, 87], [30, 84], [21, 63], [12, 42], [20, 37]], { w: 4.5, wob: 0.6 }) + [[30, 47], [45, 54], [60, 62]].map(([x, y]) => paper(disc(x, y, 4.6), "ink", 0.4)).join("") + paper(box(80, 14, 32, 32, 6), "paper", 0.8) + ink(box(80, 14, 32, 32, 6), { w: 4, wob: 0.6, closed: true }) + paper(disc(96, 30, 4.4), "ink", 0.3) };
art.Lamp = { box: "0 0 120 100", body: paper([[60, 6], [72, 26], [70, 44], [60, 50], [50, 44], [49, 28]], "clay", 0.8) + ink([[60, 52], [49, 43], [50, 27], [60, 6], [71, 26], [71, 42], [61, 52]], { w: 4 }) + paper([[14, 54], [60, 60], [106, 54], [92, 80], [60, 90], [28, 80]], "paper", 1) + ink([[12, 53], [34, 59], [60, 61], [86, 59], [108, 53], [97, 75], [76, 88], [60, 90], [44, 88], [23, 75], [12, 54]], { w: 4.5 }) };
// The four skills.
art.SkillAi = { box: "0 0 88 72", body: paper([[8, 38], [26, 10], [60, 8], [82, 34], [64, 64], [28, 66]], "clay", 2) + ink([[20, 22], [36, 32], [44, 38]], { w: 3.6 }) + ink([[18, 52], [32, 45], [44, 38]], { w: 3.6 }) + ink([[44, 38], [56, 28], [68, 18]], { w: 3.6 }) + ink([[44, 38], [58, 47], [70, 54]], { w: 3.6 }) + [[20, 22, 6], [18, 52, 6], [68, 18, 6], [70, 54, 6]].map(([x, y, r]) => paper(disc(x, y, r), "paper", 0.4) + ink(ring(x, y, r), { w: 3.2, wob: 0.4 })).join("") + paper(disc(44, 38, 9), "ink", 0.6) };
art.SkillApps = { box: "0 0 88 72", body: paper([[6, 40], [22, 10], [62, 6], [84, 32], [72, 62], [30, 66]], "sky", 2) + paper(box(10, 14, 54, 40, 6), "paper", 0.6) + ink(box(10, 14, 54, 40, 6), { w: 3.6, wob: 0.6, closed: true }) + ink([[11, 24], [36, 23.5], [63, 24]], { w: 3 }) + paper(box(56, 28, 22, 38, 5), "paper", 0.5) + ink(box(56, 28, 22, 38, 5), { w: 3.6, wob: 0.5, closed: true }) + ink([[63, 60], [67, 60.5], [71, 60]], { w: 3 }) };
art.SkillBackend = { box: "0 0 88 72", body: paper([[8, 34], [28, 8], [64, 10], [80, 40], [62, 66], [24, 64]], "sage", 2) + paper([[20, 18], [44, 9], [68, 18], [68, 56], [44, 65], [20, 56]], "paper", 0.5) + ink(ring(44, 18, 24, 8), { w: 3.6, wob: 0.5 }) + ink([[20, 18], [19.5, 38], [20, 56], [30, 63], [44, 65], [58, 63], [68, 56], [68.5, 38], [68, 18]], { w: 3.6, wob: 0.5 }) + ink([[20, 31], [30, 38], [44, 40], [58, 38], [68, 31]], { w: 3.2 }) + ink([[20, 44], [30, 51], [44, 53], [58, 51], [68, 44]], { w: 3.2 }) };
art.SkillField = { box: "0 0 88 72", body: paper([[6, 36], [26, 8], [66, 8], [84, 38], [64, 66], [24, 64]], "oat2", 2) + paper([[10, 14], [32, 9], [52, 14], [54, 32], [36, 40], [24, 40], [14, 49], [15, 38], [9, 30]], "paper", 0.5) + ink([[12, 13], [32, 9], [51, 14], [55, 26], [50, 36], [36, 40], [25, 40], [14, 50], [15, 38], [9, 30], [10, 16], [15, 11]], { w: 3.6, wob: 0.5 }) + paper([[46, 34], [62, 31], [78, 36], [79, 50], [74, 56], [75, 66], [64, 58], [48, 56], [42, 46]], "ink", 0.6) + ink([[19, 22], [31, 21], [43, 22]], { w: 2.8 }) + ink([[19, 30], [27, 29.5], [34, 30]], { w: 2.8 }) };
// Paper plane for the contact section.
art.Plane = { box: "0 0 420 190", body: ink([[6, 168], [60, 176], [120, 158], [160, 118], [148, 78], [112, 84], [116, 126], [170, 146], [232, 128], [276, 100]], { w: 4, fill: "cream" }) + paper([[292, 78], [410, 14], [372, 148], [340, 112]], "clay", 0.6) + ink([[292, 78], [350, 46], [409, 14], [411, 16], [392, 82], [373, 147], [370, 147], [342, 113], [294, 80]], { w: 5, wob: 0.6, fill: "cream" }) + ink([[408, 16], [374, 64], [342, 112]], { w: 4.5, fill: "cream" }) + ink([[342, 113], [338, 132], [336, 152], [346, 140], [356, 130]], { w: 4.5, fill: "cream" }) };
// The line under a word in the headline.
art.Underline = { box: "0 0 300 22", stretch: true, body: ink([[4, 12], [70, 7], [150, 9], [230, 6], [296, 9], [220, 13], [140, 17]], { w: 4.5, fill: "clay", wob: 0.8 }) };

// Each drawing becomes its own small .svg file in src/assets/art.
const colours = { ink: "#1f1d1a", paper: "#fbf9f3", clay: "#d0704b", sage: "#b9c4a2", sky: "#a9c1cf", oat: "#e4d8c1", oat2: "#dcb98a", cream: "#f5f1e7" };
const out = new URL("../src/assets/art/", import.meta.url);
fs.mkdirSync(out, { recursive: true });
for (const [name, a] of Object.entries(art)) {
  const [, , w, h] = a.box.split(" ");
  const used = Object.entries(colours).filter(([k]) => a.body.includes(`class="${k}"`)).map(([k, v]) => `.${k}{fill:${v}}`).join("");
  // The story drawings ink themselves in from left to right, once.
  const wipe = a.body.includes('class="line"')
    ? "@media (prefers-reduced-motion:no-preference){.wipe{transform:scaleX(0);animation:w 2.4s .35s cubic-bezier(.45,.1,.3,1) forwards}}@keyframes w{to{transform:none}}"
    : "";
  const clip = wipe ? `<clipPath id="c"><rect class="wipe" width="${w}" height="${h}"/></clipPath>` : "";
  fs.writeFileSync(new URL(name + ".svg", out), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${a.box}"${a.stretch ? ' preserveAspectRatio="none"' : ""}><style>${used}${wipe}</style>${clip}${a.body}</svg>\n`);
}
