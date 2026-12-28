import "./style.css";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const scene = new T.Scene();
const camera = new T.PerspectiveCamera(48, 1, 0.05, 160);
const renderer = new T.WebGLRenderer({
  canvas: document.querySelector("canvas"),
  antialias: true,
});
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan = false;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minDistance = 2;
controls.maxDistance = 42;
const sky = new T.HemisphereLight(0xfff8ee, 0x85978e, 1.7);
const sun = new T.DirectionalLight(0xffe2bb, 2.5);
sun.position.set(-14, 16, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -19,
  right: 19,
  bottom: -19,
  top: 19,
  near: 1,
  far: 60,
});
sun.shadow.normalBias = 0.025;
scene.add(sky, sun);
const paint = (color) => new T.MeshStandardMaterial({ color });
const stone = paint(0xe2d7bf),
  oak = paint(0x995934),
  trim = paint(0x282b2b),
  lawn = paint(0x617246);
const fabric = paint(0xe7ded0),
  teal = paint(0x25524d),
  paving = paint(0xb3a795);
const glow = new T.MeshBasicMaterial({ color: 0xffdc9d });
const glass = new T.MeshStandardMaterial({
  color: 0x7faeae,
  transparent: true,
  opacity: 0.19,
  depthWrite: false,
});
const batches = new Map();
function place(g, m, x, y, z, rx = 0, ry = 0, rz = 0) {
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z);
  if (!batches.has(m)) batches.set(m, []);
  batches.get(m).push(g);
}
function box(m, x, y, z, w, h, d, angle = 0) {
  place(new T.BoxGeometry(w, h, d), m, x, y, z, 0, angle);
}
function sphere(m, x, y, z, w, h, d) {
  place(new T.SphereGeometry(1, 10, 7).scale(w, h, d), m, x, y, z);
}
// Two offset floors with a recessed garden facade.
box(lawn, 0, -0.22, 0, 120, 0.4, 120);
for (let i = -8; i < 8; i++)
  for (let j = -4; j < 8; j++) {
    if (i >= -5 && i < 3 && j >= 3 && j < 6) continue;
    box(paving, 1.5 * i + 0.75, 0.05, 1.5 * j + 0.75, 1.49, 0.12, 1.49);
  }
function floor(x, y, w) {
  box(stone, x, y, 0, w, 0.36, 7.9);
  box(oak, x, y - 0.2, 0, w - 0.35, 0.06, 7.55);
  box(trim, x, y + 0.2, 0, w - 0.6, 0.05, 7.3);
  box(stone, x, y + 1.7, -3.35, w - 0.8, 3.2, 0.28);
  for (const side of [-1, 1])
    box(stone, x + side * (w / 2 - 0.55), y + 1.7, 0, 0.32, 3.2, 7.2);
  box(glass, x, y + 1.7, 2.8, w - 1.1, 3, 0.04);
  for (let i = 0; i <= 8; i++)
    box(trim, x + (i / 8 - 0.5) * (w - 1), y + 1.7, 2.83, 0.06, 3.12, 0.1);
  box(glow, x, y + 3.03, 2.5, w - 1, 0.04, 0.05);
  for (let i = 0; i < 19; i++)
    box(oak, x + w / 2 - 1 - i * 0.18, y + 1.7, 3.34, 0.075, 3.13, 0.36, -0.35);
}
floor(0, 0.32, 17);
floor(-1.5, 3.62, 14);
box(stone, -1.5, 6.92, 0, 14.4, 0.37, 8.15);
box(oak, -1.5, 6.7, 0, 14, 0.1, 8);
box(stone, 7, 3.62, 0, 3, 0.36, 7.9);
box(stone, -5.5, 3.6, 3.35, 2.5, 7.1, 1.28);
for (let i = 0; i < 20; i++)
  box(paving, -5.5, 0.25 + i * 0.35, 4, 2.5, 0.016, 0.03);
box(glow, -4.51, 3.6, 4.02, 0.04, 6.45, 0.04);
// Lounge, dining area and upstairs bedroom.
function sofa(x, z) {
  box(oak, x, 0.74, z, 3.9, 0.33, 1.2);
  box(fabric, x, 1.23, z - 0.49, 3.9, 0.85, 0.27);
  for (let i = -1; i <= 1; i++)
    box(fabric, x + i * 1.24, 0.98, z, 1.21, 0.3, 1);
  for (let i of [-1, 1])
    box(teal, x + i * 1.46, 1.36, z - 0.13, 0.56, 0.53, 0.23, i * 0.24);
}
sofa(-1, -1.5);
box(fabric, -1, 0.56, 0.1, 5, 0.04, 3.6);
box(oak, -1, 0.82, 0.6, 2.25, 0.15, 1);
box(trim, -1, 0.68, 0.6, 1.6, 0.25, 0.75);
box(oak, -1, 2.15, -3.17, 2.9, 1.8, 0.08);
box(teal, -1, 2.15, -3.11, 2.77, 1.67, 0.06);
sphere(stone, -1.45, 2.35, -3.05, 0.48, 0.48, 0.04);
box(oak, 4.6, 1.3, 0, 2.9, 0.14, 1.25);
for (let x of [3.6, 5.6])
  for (let z of [-0.45, 0.45]) box(trim, x, 0.91, z, 0.09, 0.8, 0.09);
for (let x of [3.6, 4.6, 5.6]) {
  box(trim, x, 2.9, 0, 0.02, 1, 0.02);
  sphere(glow, x, 2.41, 0, 0.22, 0.18, 0.22);
  for (let z of [-1, 1]) {
    box(oak, x, 0.78, z, 0.48, 0.5, 0.5);
    box(oak, x, 1.22, z * 1.24, 0.48, 0.62, 0.08);
  }
}
box(oak, -2, 4.45, -2.87, 4.8, 1.4, 0.3);
box(fabric, -2, 4.15, -1.3, 3.8, 0.62, 3);
box(teal, -2, 4.48, -0.42, 3.84, 0.08, 1.25);
for (let x of [-3, -1]) box(stone, x, 4.6, -2.25, 1.4, 0.26, 0.63);
for (let x of [-4.6, 0.6]) {
  box(oak, x, 4.2, -2.36, 0.88, 0.69, 0.83);
  sphere(glow, x, 4.8, -2.4, 0.21, 0.21, 0.21);
}
// Pool and planted edges.
const water = paint(0x259d9f);
water.roughness = 0.17;
box(water, -1.5, 0.056, 6.75, 12, 0.08, 4.5);
for (let i = 0; i < 8; i++) box(stone, 7, 0.17, 5 + i * 0.93, 2, 0.15, 0.76);
let seed = 1234;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const leaves = [0x304d31, 0x446635, 0x668345, 0x354f33].map(paint);
function tree(x, z, h) {
  place(new T.CylinderGeometry(0.11, 0.23, h, 9), oak, x, h / 2, z);
  for (let j = 0; j < 17; j++) {
    const a = j * 2.4,
      r = rand() * 1.55;
    sphere(
      leaves[j % 4],
      x + r * Math.cos(a),
      h + rand() * 2,
      z + r * Math.sin(a),
      1.12,
      1.48,
      1.2,
    );
  }
}
for (let i = -16; i <= 16; i += 3) tree(i, -7 - rand() * 5, 4 + rand() * 4);
for (let side of [-1, 1]) {
  for (let i = -2; i < 15; i += 4)
    tree(side * (11 + rand() * 2), i, 3 + rand() * 4);
  for (let i = 0; i < 70; i++)
    sphere(
      leaves[i % 4],
      side * (9 + rand() * 2),
      0.3,
      rand() * 13,
      0.57,
      0.25 + rand() * 0.65,
      0.58,
    );
}
for (let i = 0; i < 38; i++)
  sphere(
    leaves[i % 4],
    -6.3 + rand() * 2,
    0.36,
    4.2,
    0.38,
    0.3 + rand() * 0.4,
    0.28,
  );
for (const [m, gs] of batches) {
  const mesh = new T.Mesh(mergeGeometries(gs), m);
  mesh.castShadow = m !== glass;
  mesh.receiveShadow = true;
  scene.add(mesh);
  gs.forEach((g) => g.dispose());
}
batches.clear();
renderer.shadowMap.needsUpdate = true;
const lamps = [
  [-1, 2.7, 0],
  [4, 2.7, 0],
  [-2, 6, 0],
  [-5, 2, 5],
  [6, 2, 5],
].map((pos) => {
  const l = new T.PointLight(0xffb366, 4, 8);
  l.position.set(...pos);
  scene.add(l);
  return l;
});
const views = [
  [
    "Villa",
    "Villa Amara",
    "Courtyard residence　 ·　 Concept study",
    [12, 6.3, 21],
    [0, 2.45, 1],
  ],
  [
    "Pool",
    "The courtyard",
    "Poolside　 ·　 South terrace",
    [-7, 1.7, 10],
    [0.5, 2.1, 2],
  ],
  [
    "Lounge",
    "Living room",
    "Ground floor　 ·　 Open plan",
    [2.5, 2, 2.6],
    [-1.2, 1.45, -1],
  ],
  [
    "Suite",
    "Garden suite",
    "Upper floor　 ·　 Bedroom",
    [1.3, 5.32, 2.5],
    [-2.15, 4.8, -1],
  ],
];
let current = 0,
  night = false;
const el = (q) => document.querySelector(q);
function draw() {
  renderer.render(scene, camera);
}
function lighting() {
  scene.background = new T.Color(night ? 0x142541 : 0xabcedd);
  scene.fog = new T.FogExp2(scene.background, night ? 0.021 : 0.014);
  sky.intensity = night ? 0.32 : 1.8;
  sun.intensity = night ? 0.23 : 2.35;
  lamps.forEach((l) => (l.intensity = night ? 28 : 4));
  water.emissive.set(night ? 0x0a585d : 0x001012);
  el("#light").textContent = night ? "☀　Day" : "☾　Night";
  draw();
}
function view(i) {
  current = i;
  const [, name, desc, pos, target] = views[i];
  el("h1").textContent = name;
  el("#detail").textContent = desc;
  el("#index").textContent = "0" + (i + 1) + "　/　04";
  document
    .querySelectorAll("nav button")
    .forEach((b, j) => b.setAttribute("aria-current", String(i === j)));
  camera.position.fromArray(pos);
  controls.target.fromArray(target);
  controls.maxDistance = i > 1 ? 6 : 42;
  if (i > 1) {
    controls.minAzimuthAngle = -Infinity;
    controls.maxAzimuthAngle = Infinity;
    controls.update();
    const center = controls.getAzimuthalAngle();
    controls.minAzimuthAngle = center - 0.42;
    controls.maxAzimuthAngle = center + 0.42;
    controls.minPolarAngle = 1.31;
    controls.maxDistance = 5;
  } else {
    controls.minAzimuthAngle = -Infinity;
    controls.maxAzimuthAngle = Infinity;
    controls.minPolarAngle = 0.18;
  }
  controls.update();
  draw();
}
views.forEach(([label], i) => {
  const b = document.createElement("button");
  b.textContent = label;
  b.onclick = () => view(i);
  el("nav").append(b);
});
el("#light").onclick = () => {
  night = !night;
  lighting();
};
el("#reset").onclick = () => view(current);
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 0.8 ? 74 : 48;
  camera.updateProjectionMatrix();
  renderer.shadowMap.needsUpdate = true;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  draw();
}
controls.addEventListener("change", draw);
window.addEventListener("resize", resize);
resize();
lighting();
view(0);
