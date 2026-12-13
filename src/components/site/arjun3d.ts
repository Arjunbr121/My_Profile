// The 3D, hand-drawn Arjun. Everything here is built from simple shapes in code
// (there is no model file). Change LOOK below to change how he looks.
//
// The scene has four moments, and "progress" slides between them as you scroll:
//   0  he waves hello          1  he works on his laptop
//   2  someone sits down with a tangled problem
//   3  the tangle is pulled straight and becomes a phone app
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const LOOK = {
  skin: "#ecc3a0",
  hair: "#241f1b",
  hoodie: "#f3ecda",
  trousers: "#46545e",
  headphones: "#a8492a",
};
const INK = "#1f1d1a";

export type ArjunScene = {
  setProgress(p: number): void;
  setPointer(x: number, y: number): void;
  wave(): void;
  setPaused(paused: boolean): void;
  setVisible(visible: boolean): void;
  resize(): void;
  still(size?: number): string;
  dispose(): void;
};

type V3 = [number, number, number];
const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
// Read a value for the current progress from four keys, one per moment.
const key = (k: number[], p: number) => {
  const i = Math.min(2, Math.floor(p));
  return mix(k[i], k[i + 1], ease(0.15, 0.85, p - i));
};

/* ── The drawn look: flat colour, one shadow with pencil strokes, inky outline ── */
const time = { value: 0 };
const pixel = { value: 1 };
const NOISE = `float n3(vec3 p){return (sin(p.x*3.1+p.y*1.7)+sin(p.y*4.3-p.z*2.1+1.3)+sin(p.z*3.7+p.x*2.3+2.1))/3.;}`;

function paint(color: string, flat = false) {
  return new THREE.ShaderMaterial({
    uniforms: { uC: { value: rgb(color) }, uPx: pixel, uFlat: { value: flat ? 1 : 0 } },
    vertexShader: `varying vec3 vN;varying vec3 vP;
      void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(transpose(inverse(mat3(modelMatrix)))*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform vec3 uC;uniform float uPx;uniform float uFlat;varying vec3 vN;varying vec3 vP;${NOISE}
      void main(){
        float l=dot(normalize(vN),normalize(vec3(-.42,.5,.8)))+.08*n3(vP*2.2);
        float lit=max(uFlat,smoothstep(.16,.2,l));
        vec2 s=gl_FragCoord.xy/uPx;
        float stroke=smoothstep(.45,.75,sin((s.x+s.y*1.15)*.78+n3(vP*3.)*1.6));
        vec3 shade=uC*vec3(.9,.87,.86);
        gl_FragColor=vec4(mix(mix(shade,shade*.84,stroke*.6),uC,lit),1.);
      }`,
  });
}
const inkMaterials = new Map<number, THREE.ShaderMaterial>();
function ink(width: number) {
  let m = inkMaterials.get(width);
  if (!m) {
    m = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { uT: time, uW: { value: width }, uC: { value: rgb(INK) } },
      vertexShader: `uniform float uT;uniform float uW;${NOISE}
        void main(){vec3 n=normalize(transpose(inverse(mat3(modelMatrix)))*normal);vec4 w=modelMatrix*vec4(position,1.);
        w.xyz+=n*uW*(1.+.5*n3(position*2.4+uT*7.3));gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.);}`,
    });
    inkMaterials.set(width, m);
  }
  return m;
}
// Weld a shape so its outline has no gaps.
function weld(g: THREE.BufferGeometry) {
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  const m = mergeVertices(g, 1e-4);
  m.computeVertexNormals();
  return m;
}
type Opt = { at?: V3; scale?: V3; rot?: V3; line?: number; flat?: boolean };
function part(parent: THREE.Object3D, g: THREE.BufferGeometry, color: string, o: Opt = {}) {
  const m = new THREE.Mesh(g, paint(color, o.flat));
  if (o.at) m.position.set(...o.at);
  if (o.scale) m.scale.set(...o.scale);
  if (o.rot) m.rotation.set(...o.rot);
  const w = o.line ?? 0.026;
  if (w) m.add(new THREE.Mesh(g, ink(w)));
  parent.add(m);
  return m;
}
const ball = weld(new THREE.SphereGeometry(1, 36, 26));
const tube = (pts: V3[], r: number, n = 24) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n, r, 8);

/* ── A person sitting on a stool. Their waist is at the height of the table. ── */
type Look = { skin: string; hair: string; top: string; trousers: string; headphones?: string; bun?: boolean };
function person(look: Look) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const profile: [number, number][] = [[0, -0.82], [0.5, -0.82], [0.64, -0.7], [0.65, -0.4], [0.6, 0], [0.6, 0.35], [0.56, 0.68], [0.44, 0.92], [0.25, 1.04], [0, 1.08]];
  const curve = new THREE.SplineCurve(profile.map((p) => new THREE.Vector2(...p)));
  part(body, weld(new THREE.LatheGeometry(curve.getPoints(36), 36)), look.top, { scale: [1, 1, 0.72] });

  // legs and stool
  for (const s of [-1, 1]) {
    part(root, new THREE.CapsuleGeometry(0.23, 0.75, 6, 18), look.trousers, { at: [0.3 * s, -0.78, 0.45], rot: [Math.PI / 2 - 0.08, 0, 0] });
    part(root, new THREE.CapsuleGeometry(0.18, 0.95, 6, 18), look.trousers, { at: [0.32 * s, -1.38, 0.86], rot: [0.06, 0, 0] });
    part(root, ball, "#f7f3ea", { at: [0.33 * s, -1.98, 1.0], scale: [0.2, 0.15, 0.36] });
  }
  part(root, weld(new THREE.CylinderGeometry(0.55, 0.5, 0.14, 30)), "#c9985f", { at: [0, -0.96, 0] });
  for (const [x, z] of [[-0.36, 0.25], [0.36, 0.25], [0, -0.38]]) part(root, tube([[x * 0.8, -1, z * 0.8], [x, -2.1, z]], 0.05, 4), "#c9985f");

  // neck, hood
  part(body, new THREE.CylinderGeometry(0.2, 0.23, 0.4, 20), look.skin, { at: [0, 1.14, 0], line: 0 });
  part(body, weld(new THREE.TorusGeometry(0.34, 0.13, 14, 36)), look.top, { at: [0, 1.02, -0.04], rot: [Math.PI / 2 + 0.22, 0, 0], scale: [1, 0.9, 0.9] });
  if (!look.bun) {
    for (const s of [-1, 1]) part(body, tube([[0.13 * s, 0.94, 0.36], [0.15 * s, 0.75, 0.45], [0.13 * s, 0.52, 0.47]], 0.018, 10), "#fbf9f3", { line: 0.016 });
  }

  /* head */
  const head = new THREE.Group();
  head.position.set(0, 1.24, 0.02);
  body.add(head);
  const face = new THREE.Group();
  face.position.y = 0.6;
  head.add(face);
  const skull = new THREE.SphereGeometry(0.64, 48, 36);
  const v = skull.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const y = v.getY(i) / 0.64, jaw = y < 0 ? 1 - 0.2 * y * y : 1 - 0.05 * y * y;
    v.setXYZ(i, v.getX(i) * 0.97 * jaw, v.getY(i) * 1.04, v.getZ(i) * 0.94 * (y < 0 ? 1 - 0.07 * y * y : 1));
  }
  part(face, weld(skull), look.skin);
  for (const s of [-1, 1]) part(face, ball, look.skin, { at: [0.62 * s, -0.06, -0.02], scale: [0.1, 0.15, 0.09] });
  part(face, ball, look.skin, { at: [0, -0.1, 0.6], scale: [0.072, 0.085, 0.095], line: 0.018 });

  const eyes = new THREE.Group();
  face.add(eyes);
  const lids: THREE.Object3D[] = [];
  for (const s of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(0.225 * s, 0.05, 0.535);
    eyes.add(eye);
    lids.push(eye);
    part(eye, ball, INK, { scale: [0.062, 0.088, 0.04], line: 0, flat: true });
    part(eye, ball, "#fbf9f3", { at: [-0.016, 0.032, 0.03], scale: [0.018, 0.022, 0.01], line: 0, flat: true });
  }
  const brows = new THREE.Group();
  face.add(brows);
  for (const s of [-1, 1]) part(brows, tube([[0.13 * s, 0.245, 0.57], [0.24 * s, 0.27, 0.54], [0.35 * s, 0.2, 0.475]], 0.024, 12), look.hair, { line: 0, flat: true });
  const smile = part(face, tube([[-0.16, -0.265, 0.505], [-0.08, -0.32, 0.525], [0.02, -0.335, 0.53], [0.11, -0.305, 0.52], [0.175, -0.25, 0.495]], 0.018, 20), INK, { line: 0, flat: true });
  const mouth = new THREE.Group();
  mouth.position.set(0, -0.27, 0.515);
  mouth.rotation.x = 0.22;
  face.add(mouth);
  const grin = new THREE.Shape();
  grin.moveTo(-0.17, 0.015);
  grin.quadraticCurveTo(0, -0.02, 0.17, 0.015);
  grin.quadraticCurveTo(0.13, -0.17, 0, -0.175);
  grin.quadraticCurveTo(-0.13, -0.17, -0.17, 0.015);
  part(mouth, new THREE.ExtrudeGeometry(grin, { depth: 0.05, bevelEnabled: false, curveSegments: 14 }), "#6d2415", { line: 0, flat: true });
  const teeth = new THREE.Shape();
  teeth.moveTo(-0.14, 0.004);
  teeth.quadraticCurveTo(0, -0.025, 0.14, 0.004);
  teeth.quadraticCurveTo(0.1, -0.06, 0, -0.064);
  teeth.quadraticCurveTo(-0.1, -0.06, -0.14, 0.004);
  part(mouth, new THREE.ExtrudeGeometry(teeth, { depth: 0.058, bevelEnabled: false, curveSegments: 14 }), "#fbf9f3", { line: 0, flat: true });

  /* hair */
  const tuft = (x: number, y: number, z: number, a: number, b: number, c: number, rz: number, rx = 0) =>
    part(face, ball, look.hair, { at: [x, y, z], scale: [a, b, c], rot: [rx, 0, rz], line: 0.014 });
  tuft(0, 0.2, -0.13, 0.67, 0.6, 0.6, 0);
  if (look.bun) {
    tuft(-0.3, 0.42, 0.28, 0.4, 0.2, 0.3, 0.55);
    tuft(0.28, 0.44, 0.28, 0.42, 0.19, 0.3, -0.5);
    tuft(0, 0.98, -0.2, 0.28, 0.25, 0.28, 0);
    tuft(-0.56, 0.02, 0.06, 0.1, 0.32, 0.18, -0.08);
    tuft(0.56, 0.02, 0.06, 0.1, 0.32, 0.18, 0.08);
  } else {
    // messy fringe, swept to one side, with the odd piece standing up
    tuft(-0.42, 0.4, 0.3, 0.25, 0.17, 0.24, 0.75);
    tuft(-0.2, 0.5, 0.42, 0.29, 0.15, 0.2, 0.3);
    tuft(0.08, 0.52, 0.44, 0.3, 0.16, 0.2, -0.12);
    tuft(0.34, 0.45, 0.35, 0.28, 0.15, 0.22, -0.55);
    tuft(-0.34, 0.74, 0.12, 0.3, 0.17, 0.3, 0.6);
    tuft(0, 0.83, 0.1, 0.34, 0.18, 0.34, 0.1);
    tuft(0.34, 0.74, 0.08, 0.32, 0.17, 0.32, -0.5);
    tuft(0.16, 0.95, 0.02, 0.1, 0.2, 0.12, -0.6);
    tuft(-0.06, 0.97, 0.0, 0.09, 0.18, 0.11, 0.35);
    tuft(-0.28, 0.9, -0.06, 0.09, 0.17, 0.11, 0.75);
    for (const s of [-1, 1]) tuft(0.58 * s, 0.1, 0.08, 0.07, 0.2, 0.13, 0);
  }
  if (look.headphones) {
    const band: V3[] = [];
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI * (i / 14);
      band.push([Math.cos(a) * 0.76, Math.sin(a) * 0.98 + 0.02, -0.08]);
    }
    part(face, tube(band, 0.055, 48), "#fbf9f3");
    for (const s of [-1, 1]) {
      part(face, weld(new THREE.CylinderGeometry(0.25, 0.25, 0.13, 30)), look.headphones, { at: [0.75 * s, -0.04, -0.05], rot: [0, 0, Math.PI / 2] });
      part(face, weld(new THREE.CylinderGeometry(0.14, 0.14, 0.07, 24)), "#fbf9f3", { at: [0.84 * s, -0.04, -0.05], rot: [0, 0, Math.PI / 2], line: 0.018 });
    }
  }

  /* arms: give a hand somewhere to go and the elbow works itself out */
  const UP = 0.66, LOW = 0.64;
  const limb = new THREE.CapsuleGeometry(0.175, UP, 6, 20), fore = new THREE.CapsuleGeometry(0.155, LOW - 0.1, 6, 20);
  const yAxis = new THREE.Vector3(0, 1, 0);
  const arm = (side: number) => {
    const a = part(body, limb, look.top), b = part(body, fore, look.top);
    const hand = new THREE.Group();
    hand.scale.setScalar(1.22);
    body.add(hand);
    part(hand, ball, look.skin, { at: [0, 0.08, 0], scale: [0.145, 0.16, 0.09] });
    [-0.095, -0.032, 0.032, 0.095].forEach((x, i) =>
      part(hand, new THREE.CapsuleGeometry(0.036, 0.13, 4, 10), look.skin, { at: [x * 1.12, 0.27 - Math.abs(i - 1.5) * 0.02, 0], rot: [0, 0, -x * 1.6], line: 0.02 }));
    part(hand, new THREE.CapsuleGeometry(0.04, 0.1, 4, 10), look.skin, { at: [-0.15 * side, 0.1, 0.02], rot: [0, 0, 0.85 * side], line: 0.02 });
    const S = new THREE.Vector3(0.5 * side, 0.72, 0), T = new THREE.Vector3(), d = new THREE.Vector3(), pole = new THREE.Vector3(), E = new THREE.Vector3(), t = new THREE.Vector3();
    const q = new THREE.Quaternion(), tilt = new THREE.Quaternion();
    const between = (m: THREE.Object3D, p: THREE.Vector3, r: THREE.Vector3) => {
      m.position.copy(p).add(r).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(yAxis, t.copy(r).sub(p).normalize());
    };
    // up = how much the open palm points up at you (1) or follows the arm (0)
    return (x: number, y: number, z: number, up: number, twist = 0, out = 0.5) => {
      T.set(x * side, y, z);
      d.copy(T).sub(S);
      const len = Math.min(d.length(), UP + LOW - 0.02);
      d.normalize();
      T.copy(S).addScaledVector(d, len);
      const along = (UP * UP - LOW * LOW + len * len) / (2 * len), off = Math.sqrt(Math.max(0, UP * UP - along * along));
      pole.set(out * side, -1, -0.25);
      pole.addScaledVector(d, -pole.dot(d)).normalize();
      E.copy(S).addScaledVector(d, along).addScaledVector(pole, off);
      between(a, S, E);
      between(b, E, T);
      hand.position.copy(T);
      q.copy(b.quaternion);
      tilt.setFromEuler(new THREE.Euler(0, 0, twist));
      hand.quaternion.copy(q).slerp(tilt, up);
    };
  };
  const right = arm(-1), left = arm(1); // his right hand is on your left

  return {
    root, body, head, right, left,
    blink(k: number) { lids.forEach((l) => (l.scale.y = k)); },
    glance(x: number, y: number) { eyes.position.set(x * 0.035, y * 0.03, 0); },
    brow(k: number) { brows.position.y = k * 0.05; },
    laugh(k: number) { mouth.visible = k > 0.05; mouth.scale.set(0.75 + 0.25 * k, Math.max(0.05, k), 1); smile.visible = k <= 0.05; },
  };
}

/* ── The thread: one long ink line that can be a tangle or a phone ── */
const N = 640;
function thread() {
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const knots: THREE.Vector3[] = [];
  for (let i = 0; i < 46; i++) {
    const a = i * 1.9 + rnd() * 1.1, r = 0.78 * (0.25 + 0.75 * rnd());
    knots.push(new THREE.Vector3(Math.cos(a) * r * 1.12, Math.sin(a) * r * 0.92, (rnd() - 0.5) * 0.9));
  }
  const mess = new THREE.CatmullRomCurve3(knots).getSpacedPoints(N - 1);
  // rounded rectangle, gone over a little more than once, as a pen would
  const w = 0.62, h = 1.25, r = 0.2, shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h); shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r); shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h); shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r); shape.quadraticCurveTo(-w, -h, -w + r, -h);
  const loop = shape.getSpacedPoints(400);
  const neat = Array.from({ length: N }, (_, i) => {
    const t = ((i / (N - 1)) * 1.12) % 1, q = loop[Math.min(400, Math.floor(t * 400))];
    return new THREE.Vector3(q.x, q.y, 0.1);
  });
  const g = new THREE.BufferGeometry(), pos = new Float32Array(N * 6), idx: number[] = [];
  for (let i = 0; i < N - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide }));
  m.frustumCulled = false;
  const pts = Array.from({ length: N }, () => new THREE.Vector3());
  return {
    mesh: m,
    update(morph: number, boil: number, sway: number) {
      for (let i = 0; i < N; i++) {
        const k = ease(0, 1, clamp(morph * 1.9 - (i / N) * 0.9)), a = mess[i], b = neat[i], loose = Math.sin(k * Math.PI);
        const c = Math.cos(sway * (1 - k)), s = Math.sin(sway * (1 - k));
        pts[i].set(
          mix(a.x * c + a.z * s, b.x, k) + loose * Math.sin(i * 0.023) * 0.28,
          mix(a.y, b.y, k) + loose * Math.cos(i * 0.018) * 0.2,
          mix(a.z * c - a.x * s, b.z, k) + loose * 0.25,
        );
      }
      for (let i = 0; i < N; i++) {
        const p = pts[Math.max(0, i - 1)], q = pts[Math.min(N - 1, i + 1)], l = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        const half = 0.021 * (1 + 0.35 * Math.sin(i * 0.11 + boil * 2.1)) * Math.min(1, 0.3 + i / 8, 0.3 + (N - 1 - i) / 8);
        const ux = (-(q.y - p.y) / l) * half, uy = ((q.x - p.x) / l) * half, o = pts[i];
        pos.set([o.x + ux, o.y + uy, o.z, o.x - ux, o.y - uy, o.z], i * 6);
      }
      g.attributes.position.needsUpdate = true;
    },
  };
}

export function createArjun(canvas: HTMLCanvasElement, opts: { screen: string; still?: boolean; onReady?: () => void }): ArjunScene {
  THREE.ColorManagement.enabled = false;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // colours are used exactly as written
  const scene = new THREE.Scene();
  let dirty = true; // something changed, so draw again even when paused
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  /* paper shape behind everyone */
  const blobPts = [[-2.5, -1.3], [-2.75, 0.5], [-2.2, 2.2], [-0.9, 2.95], [0.8, 2.8], [2.2, 2.5], [2.75, 1.0], [2.5, -0.9], [1.7, -2.0], [0, -2.15], [-1.6, -2.05]].map(([x, y]) => new THREE.Vector2(x, y));
  const blobGeo = new THREE.ShapeGeometry(new THREE.Shape(new THREE.CatmullRomCurve3(blobPts.map((q) => new THREE.Vector3(q.x, q.y, 0)), true).getPoints(120).map((q) => new THREE.Vector2(q.x, q.y))));
  const blobMat = new THREE.MeshBasicMaterial();
  const blob = new THREE.Mesh(blobGeo, blobMat);
  blob.renderOrder = -1;
  blobMat.depthWrite = false;
  scene.add(blob);
  const blobColours = ["#d0704b", "#dfb779", "#d0704b", "#b4c19c"].map(rgb);

  /* table, with the things on it */
  const table = new THREE.Group();
  scene.add(table);
  part(table, new RoundedBoxGeometry(3.1, 0.13, 1.35, 4, 0.06), "#dcb98a", { at: [0, -0.065, 0.95] });
  for (const [x, z] of [[-1.35, 0.45], [1.35, 0.45], [-1.35, 1.45], [1.35, 1.45]]) part(table, tube([[x, -0.1, z], [x * 1.06, -2.1, z]], 0.055, 4), "#dcb98a");

  const laptop = new THREE.Group();
  table.add(laptop);
  part(laptop, new RoundedBoxGeometry(1.05, 0.055, 0.7, 3, 0.025), "#f7f3ea", { at: [0, 0.03, 0] });
  const lid = new THREE.Group();
  lid.position.set(0, 0.06, 0.34);
  laptop.add(lid);
  part(lid, new RoundedBoxGeometry(1.05, 0.7, 0.045, 3, 0.022), "#f7f3ea", { at: [0, 0.35, 0] });
  [[0.3, 0.08, 1], [0.3, 0, 1], [0.18, -0.08, 1]].forEach(([w, y]) =>
    part(lid, new RoundedBoxGeometry(w, 0.05, 0.02, 2, 0.008), "#a8492a", { at: [(w - 0.3) / 2, 0.36 + y, 0.026], line: 0, flat: true }));
  part(lid, new THREE.PlaneGeometry(0.94, 0.58), "#a9c1cf", { at: [0, 0.35, -0.026], rot: [0, Math.PI, 0], line: 0, flat: true });

  const mug = new THREE.Group();
  mug.position.set(-1.15, 0, 1.1);
  table.add(mug);
  part(mug, weld(new THREE.CylinderGeometry(0.15, 0.13, 0.3, 26)), "#a9c1cf", { at: [0, 0.15, 0] });
  part(mug, weld(new THREE.TorusGeometry(0.085, 0.028, 10, 22)), "#a9c1cf", { at: [-0.18, 0.16, 0] });

  // his rule, on three paper notes behind him
  const wall = new THREE.Group();
  scene.add(wall);
  const notes = ["Build it,", "break it,", "write it down."].map((words, i) => {
    const c = document.createElement("canvas");
    c.width = 480;
    c.height = 240;
    const map = new THREE.CanvasTexture(c);
    map.anisotropy = 4;
    const note = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.62), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
    note.position.set([1.98, 2.02, 1.96][i], [1.34, 0.64, -0.06][i], 0.02);
    note.rotation.z = [-0.05, 0.04, -0.03][i];
    wall.add(note);
    const draw = () => {
      const g = c.getContext("2d")!;
      g.clearRect(0, 0, 480, 240);
      g.beginPath();
      g.moveTo(16, 24); g.quadraticCurveTo(240, 14, 464, 22); g.quadraticCurveTo(470, 120, 462, 222); g.quadraticCurveTo(240, 230, 18, 220); g.quadraticCurveTo(10, 120, 16, 24);
      g.closePath();
      g.fillStyle = "#fbf9f3"; g.fill();
      g.lineWidth = 9; g.lineJoin = "round"; g.strokeStyle = INK; g.stroke();
      g.fillStyle = INK; g.font = '400 66px Newsreader, Georgia, serif'; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(words, 240, 126, 420);
      map.needsUpdate = true;
      dirty = true;
    };
    draw();
    document.fonts?.load("400 74px Newsreader").then(draw, () => {});
    return note;
  });

  /* the two people */
  const arjun = person({ skin: LOOK.skin, hair: LOOK.hair, top: LOOK.hoodie, trousers: LOOK.trousers, headphones: LOOK.headphones });
  const guest = person({ skin: "#c08a62", hair: "#33241c", top: "#a9c1cf", trousers: "#7c4a3a", bun: true });
  scene.add(arjun.root, guest.root);

  /* thread and phone */
  const line = thread();
  const knot = new THREE.Group();
  knot.add(line.mesh);
  scene.add(knot);
  const phoneMat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { uMap: { value: null }, uShow: { value: 0 } },
    vertexShader: `varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D uMap;uniform float uShow;varying vec2 vU;
      void main(){vec2 s=vec2(1.2,2.46);vec2 p=abs((vU-.5)*s)-(s*.5-.18);float d=length(max(p,0.))-.18;
      float a=(1.-smoothstep(-.006,.006,d))*smoothstep(vU.y-.02,vU.y+.02,uShow*1.06-.02);
      gl_FragColor=vec4(texture2D(uMap,vec2(vU.x,1.-(1.-vU.y)*SCREEN)).rgb,a);}`.replace("SCREEN", "1.0"),
  });
  const phone = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.46), phoneMat);
  phone.position.z = 0.07;
  knot.add(phone);
  new THREE.TextureLoader().load(opts.screen, (t) => {
    t.anisotropy = 4;
    t.colorSpace = THREE.NoColorSpace;
    // show the top of the screenshot without stretching it
    const img = t.image as { width: number; height: number }, part = Math.min(1, (img.width * 2.05) / img.height);
    phoneMat.fragmentShader = phoneMat.fragmentShader.replace("*1.0)", `*${part.toFixed(4)})`);
    phoneMat.needsUpdate = true;
    phoneMat.uniforms.uMap.value = t;
    dirty = true;
  });

  /* ── movement ── */
  let target = 0, p = 0, px = 0, py = 0, lx = 0, ly = 0, waveUntil = 0;
  let paused = !!opts.still, visible = true, frame = 0, last = 0, clock = 1.2, boil = -1, ready = false;
  const look = new THREE.Vector3();

  function pose(t: number) {
    const two = ease(1.15, 1.85, p), done = ease(2.7, 3, p), typing = ease(0.2, 0.8, p) * (1 - two);
    const waving = opts.still && p < 0.5 ? 1 : Math.max(1 - ease(0.15, 0.6, p), 0);
    const burst = clamp((waveUntil - t) / 0.4);
    const bob = Math.sin(t * 1.9) * 0.012;

    // places
    arjun.root.position.set(key([0, 0, -1.75, -1.75], p), 0, key([-0.2, -0.2, 0.35, 0.35], p));
    arjun.root.rotation.y = key([0.12, 0.1, 0.95, 0.85], p);
    guest.root.visible = p > 1.1;
    guest.root.position.set(mix(5.2, 1.75, two), 0, 0.35);
    guest.root.rotation.y = -0.95;
    laptop.position.set(key([0.42, 0.08, -0.45, -0.85], p), 0, key([0.95, 0.9, 1.2, 1.25], p));
    laptop.rotation.y = key([0.42, 0.06, 0.5, 0.5], p); // the screen faces him
    lid.rotation.x = mix(0.28, -Math.PI / 2 - 0.02, two);
    mug.position.x = key([-1.15, -1.05, 0.85, 1.0], p);
    mug.position.z = key([1.15, 1.1, 1.35, 1.35], p);

    for (const o of notes) { o.scale.setScalar(Math.max(0.001, 1 - ease(1.05, 1.45, p))); o.visible = p < 1.45; }

    // bodies breathe and lean
    arjun.body.position.y = bob;
    arjun.body.rotation.x = key([0.02, 0.12, 0.08, -0.02], p);
    guest.body.position.y = Math.sin(t * 1.7 + 2) * 0.012;
    guest.body.rotation.x = key([0, 0, 0.1, -0.04], p);

    // heads: he follows your pointer, then the work, then the person, then the phone
    const free = 1 - ease(0.5, 1, p) * 0.75;
    arjun.head.rotation.set(
      key([0.02, 0.2, -0.08, 0.02], p) - ly * 0.22 * free + Math.sin(t * 0.9) * 0.015,
      key([-0.05, -0.04, 0.12, 0.35], p) + lx * 0.5 * free,
      key([0.07, 0, -0.03, 0.05], p) + Math.sin(t * 0.7) * 0.02 + burst * Math.sin(t * 9) * 0.03,
    );
    arjun.glance(lx * free, ly * free);
    guest.head.rotation.set(key([0, 0, -0.06, 0.02], p), key([0, 0, -0.05, -0.3], p), Math.sin(t * 0.8 + 1) * 0.03);
    const blink = (o: number) => { const b = (t + o) % 4.3; return b < 0.14 ? Math.max(0.08, Math.abs(b - 0.07) / 0.07) : 1; };
    arjun.blink(opts.still ? 1 : blink(0));
    guest.blink(opts.still ? 1 : blink(1.7));
    arjun.laugh(Math.max(waving, done, burst));
    guest.laugh(done);
    arjun.brow(Math.max(0.6, waving, done, burst));
    guest.brow(mix(-0.3, 1, done));

    // arms
    const key1 = Math.sin(t * 13) * 0.025, key2 = Math.sin(t * 11 + 1) * 0.025;
    const hi = Math.max(waving, burst * (1 - two)), swing = Math.sin(t * (burst ? 9 : 4.2)) * (opts.still ? 0 : 0.16);
    const talk = Math.sin(t * 2.3) * 0.05;
    const rx = mix(mix(0.2, 0.42, two), 1.14, hi), ry = mix(0.17 + key1 * typing, 1.36, hi), rz = mix(mix(0.95, 0.85, two), 0.5, hi);
    arjun.right(rx + (opts.still ? 0 : swing * 0.25 * hi), ry, rz, hi, -swing * hi + 0.1 * hi, mix(0.8, 1.2, hi));
    arjun.left(mix(mix(0.42, 0.2, typing), 0.45, two), mix(0.17 + key2 * typing, mix(0.5 + talk, 1.25, done), two), mix(0.95, mix(0.95, 0.85, done), two), two * mix(0.5, 1, done), -0.25 * two, 0.8);
    guest.right(mix(0.45, 0.3, done), mix(0.75 - talk, 0.98, done), mix(0.85, 1.0, done), 0.9, 0.25 + talk, 0.9);
    guest.left(0.45, 0.18, 0.9, 0, 0, 0.9);

    // thread
    const grow = ease(1.45, 1.95, p), morph = ease(2.1, 2.8, p);
    knot.visible = grow > 0.01;
    knot.position.set(0, mix(2.35, 1.33, morph) + (1 - morph) * Math.sin(t * 1.3) * 0.04, mix(0.5, 0.9, morph));
    knot.scale.setScalar(Math.max(0.001, grow));
    line.update(morph, time.value, t * 0.25);
    phoneMat.uniforms.uShow.value = phoneMat.uniforms.uMap.value ? ease(2.72, 2.98, p) : 0;
    phone.visible = p > 2.72;

    // camera and paper shape
    const w = key([3.7, 4.3, 5.9, 5.7], p), h = key([4.3, 4.1, 5.2, 5.1], p), az = key([0.0, 0.3, 0.0, -0.1], p) + lx * 0.04;
    const dist = Math.max(w / camera.aspect, h) / (2 * Math.tan((camera.fov * Math.PI) / 360));
    look.set(key([0.05, -0.05, 0, 0], p), key([0.85, 1.02, 0.75, 0.72], p), 0.3);
    camera.position.set(look.x + Math.sin(az) * dist, look.y + dist * key([0.1, 0.2, 0.1, 0.07], p), look.z + Math.cos(az) * dist);
    camera.lookAt(look);
    blob.quaternion.copy(camera.quaternion);
    blob.position.set(look.x - Math.sin(az) * 2.6, key([0.75, 0.75, 0.6, 0.6], p), look.z - Math.cos(az) * 2.6);
    wall.quaternion.copy(blob.quaternion);
    wall.position.copy(blob.position);
    // keep the notes inside the picture on narrow screens
    wall.translateX(Math.min(0, (dist + 2.6) * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect - 2.76));
    const bs = key([0.82, 0.78, 1.18, 1.18], p);
    blob.scale.set(bs, bs * key([1, 0.95, 0.86, 0.86], p), 1);
    const c = [0, 1, 2].map((i) => key(blobColours.map((v) => v.getComponent(i)), p));
    blobMat.color.setRGB(c[0], c[1], c[2]);
  }

  function tick(now: number) {
    frame = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    if (!paused) clock += dt;
    const before = p;
    p += (target - p) * (opts.still ? 1 : 1 - Math.exp(-dt * 6));
    if (Math.abs(target - p) < 0.001) p = target;
    if (!paused) {
      lx += (px - lx) * (1 - Math.exp(-dt * 7));
      ly += (py - ly) * (1 - Math.exp(-dt * 7));
      const step = Math.floor(clock * 5); // the outline is "redrawn" five times a second
      if (step !== boil) { boil = step; time.value = (step % 4) * 0.37; }
    }
    if (!paused || dirty || before !== p) {
      pose(clock);
      renderer.render(scene, camera);
      dirty = false;
      if (!ready) { ready = true; opts.onReady?.(); }
    }
    if (visible && (!paused || p !== target)) frame = requestAnimationFrame(tick);
  }
  const go = () => { if (!frame && visible) frame = requestAnimationFrame(tick); };
  const textureCheck = window.setInterval(() => { if (dirty) go(); }, 300);

  const api: ArjunScene = {
    setProgress(v) { target = clamp(v, 0, 3); if (opts.still) target = Math.round(target); go(); },
    setPointer(x, y) { px = clamp(x, -1, 1); py = clamp(y, -1, 1); },
    wave() { waveUntil = clock + 1.6; go(); },
    setPaused(v) { paused = v; last = performance.now(); go(); },
    setVisible(v) { visible = v; last = performance.now(); if (v) go(); else if (frame) { cancelAnimationFrame(frame); frame = 0; } },
    resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pixel.value = dpr;
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      dirty = true;
      go();
    },
    still(size = 1200) {
      // used by the project's own tools to save a picture of the scene
      const a = camera.aspect;
      renderer.setPixelRatio(1);
      renderer.setSize(size, Math.round(size / a), false);
      pixel.value = size / canvas.clientWidth;
      p = target;
      pose(clock);
      renderer.render(scene, camera);
      const url = canvas.toDataURL("image/png");
      api.resize();
      return url;
    },
    dispose() {
      cancelAnimationFrame(frame);
      clearInterval(textureCheck);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.material && !inkMaterials.has((m.material as THREE.ShaderMaterial).uniforms?.uW?.value)) (m.material as THREE.Material).dispose();
      });
      renderer.dispose();
    },
  };
  api.resize();
  return api;
}
