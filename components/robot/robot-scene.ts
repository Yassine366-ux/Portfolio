/**
 * Original procedural robot, built for Yassine's portfolio.
 * No external models, textures, shaders, or OriginKit source are used.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type RobotScene = {
  greet: () => void;
  dispose: () => void;
};

type SceneOptions = {
  host: HTMLElement;
  onReady: () => void;
  onError: () => void;
};

/** A small, reusable texture for soft light halos and the floating contact shadow. */
function radialTexture(center: string, middle: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D unavailable");
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, center);
  gradient.addColorStop(.34, middle);
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const clamp = THREE.MathUtils.clamp;
const damp = THREE.MathUtils.damp;

export function createRobotScene({ host, onReady, onError }: SceneOptions): RobotScene {
  const canvas = document.createElement("canvas");
  // Check support before constructing the renderer, keeping failure silent.
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!context) throw new Error("WebGL2 unavailable");
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 40);
  camera.position.set(0.35, 0.63, 7.4);
  camera.lookAt(0, 0.04, 0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new RoomEnvironment();
  const environment = pmrem.fromScene(env);
  scene.environment = environment.texture;
  scene.environmentIntensity = .83;
  env.dispose();
  pmrem.dispose();

  // Studio-style key, cool fill, and soft crimson rim without external HDRIs.
  const hemi = new THREE.HemisphereLight(0xe3e6ed, 0x3e2830, 1.75);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff6ef, 3.25);
  key.position.set(-3.5, 5.2, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xb9cbe5, 1.35);
  fill.position.set(4, 2, 3);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xff3c52, 2.9);
  rim.position.set(2.6, 3.5, -4);
  scene.add(rim);
  const side = new THREE.DirectionalLight(0xf4ecf7, 1.1);
  side.position.set(-4.5, 1, -2.5);
  scene.add(side);

  const shell = new THREE.MeshStandardMaterial({ color: 0x292c32, roughness: .52, metalness: .24 });
  const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x34363c, roughness: .54, metalness: .22 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: .36, metalness: .46 });
  const brushed = new THREE.MeshStandardMaterial({ color: 0x666a72, roughness: .36, metalness: .65 });
  const visor = new THREE.MeshPhysicalMaterial({ color: 0x080a0f, metalness: .18, roughness: .16, clearcoat: 1, clearcoatRoughness: .15 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff3d54, toneMapped: false });
  const eyeCore = new THREE.MeshBasicMaterial({ color: 0xffadb5, toneMapped: false });
  const redAccent = new THREE.MeshStandardMaterial({ color: 0x9f142b, emissive: 0xe92b45, emissiveIntensity: 1.25, roughness: .39, metalness: .26 });
  const eyeGlow = radialTexture("rgba(255,45,68,.8)", "rgba(255,33,57,.25)");
  const groundGlow = radialTexture("rgba(0,0,0,.65)", "rgba(0,0,0,.25)");
  const geometryCache = new Map<string, THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>([shell, bodyMaterial, trim, brushed, visor, eyeMat, eyeCore, redAccent]);

  function box(parent: THREE.Object3D, size: [number, number, number], radius: number, material: THREE.Material, position: [number, number, number] = [0, 0, 0]) {
    const key = `box:${size.join(",")}:${radius}`;
    let g = geometryCache.get(key);
    if (!g) {
      g = new RoundedBoxGeometry(...size, 5, radius);
      geometryCache.set(key, g);
    }
    const mesh = new THREE.Mesh(g, material);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }

  function sphere(parent: THREE.Object3D, radius: number, material: THREE.Material, position: [number, number, number]) {
    const key = `sphere:${radius}`;
    let g = geometryCache.get(key);
    if (!g) {
      g = new THREE.SphereGeometry(radius, 24, 16);
      geometryCache.set(key, g);
    }
    const mesh = new THREE.Mesh(g, material);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }

  function cylinder(parent: THREE.Object3D, radius: number, length: number, material: THREE.Material, position: [number, number, number], sideways = false) {
    const key = `cylinder:${radius}:${length}`;
    let g = geometryCache.get(key);
    if (!g) {
      g = new THREE.CylinderGeometry(radius, radius, length, 32);
      geometryCache.set(key, g);
    }
    const mesh = new THREE.Mesh(g, material);
    mesh.position.set(...position);
    if (sideways) mesh.rotation.z = Math.PI / 2;
    parent.add(mesh);
    return mesh;
  }

  const robot = new THREE.Group();
  scene.add(robot);
  const body = new THREE.Group();
  robot.add(body);
  // Neck coupling and sculpted body.
  cylinder(body, .26, .24, brushed, [0, .20, 0]);
  cylinder(body, .31, .12, trim, [0, .29, 0]);
  box(body, [1.25, 1.17, .9], .32, bodyMaterial, [0, -.35, 0]);
  box(body, [1.06, .19, .77], .09, trim, [0, -.86, .015]);
  box(body, [.58, .34, .075], .155, trim, [0, -.28, .454]);
  box(body, [.40, .065, .07], .032, redAccent, [0, -.28, .50]);
  box(body, [.23, .03, .025], .015, eyeCore, [0, -.28, .543]);

  const head = new THREE.Group();
  head.position.set(0, .91, .025);
  robot.add(head);
  // Original wide helmet with bevelled shell and a recessed, panoramic faceplate.
  box(head, [1.94, 1.53, 1.37], .39, shell);
  box(head, [1.76, 1.04, .20], .29, trim, [0, -.065, .61]);
  box(head, [1.62, .92, .18], .28, visor, [0, -.065, .70]);
  // Fine crown and chin details.
  box(head, [.44, .045, .035], .021, brushed, [0, .62, .61]);
  box(head, [.65, .05, .04], .025, trim, [0, -.59, .57]);
  for (const sign of [-1, 1]) {
    cylinder(head, .31, .17, trim, [sign * .96, .02, -.04], true);
    cylinder(head, .24, .11, brushed, [sign * 1.055, .02, -.04], true);
    cylinder(head, .17, .12, shell, [sign * 1.1, .02, -.04], true);
    const torus = new THREE.TorusGeometry(.195, .018, 10, 40);
    geometryCache.set(`ear-ring-${sign}`, torus);
    const ring = new THREE.Mesh(torus, redAccent);
    ring.position.set(sign * 1.17, .02, -.04);
    ring.rotation.y = Math.PI / 2;
    head.add(ring);
  }
  const eyes: THREE.Group[] = [];
  for (const sign of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(sign * .405, -.04, .805);
    head.add(eye);
    box(eye, [.21, .43, .06], .029, eyeMat);
    box(eye, [.105, .29, .018], .008, eyeCore, [-.025, .025, .041]);
    const glowMat = new THREE.SpriteMaterial({ map: eyeGlow, color: 0xff4561, transparent: true, opacity: .6, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    materials.add(glowMat);
    const glow = new THREE.Sprite(glowMat);
    glow.position.set(0, 0, .045);
    glow.scale.set(.78, .79, 1);
    eye.add(glow);
    eyes.push(eye);
  }
  // A single, discreet LED under the visor (not a logo).
  sphere(head, .025, redAccent, [0, -.435, .795]);

  type Arm = { shoulder: THREE.Group; elbow: THREE.Group; sign: number };
  const arms: Arm[] = [];
  for (const sign of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(sign * .72, -.08, -.015);
    body.add(shoulder);
    sphere(shoulder, .22, trim, [0, 0, 0]);
    box(shoulder, [.34, .5, .38], .165, shell, [0, -.23, 0]);
    const elbow = new THREE.Group();
    elbow.position.set(0, -.45, .035);
    shoulder.add(elbow);
    sphere(elbow, .13, brushed, [0, 0, 0]);
    box(elbow, [.36, .43, .36], .17, bodyMaterial, [0, -.20, 0]);
    box(elbow, [.31, .23, .31], .11, trim, [0, -.43, .05]);
    box(elbow, [.13, .14, .15], .065, shell, [-sign * .15, -.4, .09]);
    arms.push({ shoulder, elbow, sign });
  }
  const legs: THREE.Mesh[] = [];
  for (const sign of [-1, 1]) {
    cylinder(body, .145, .31, trim, [sign * .32, -1.0, .015]);
    const foot = box(body, [.45, .37, .62], .16, shell, [sign * .32, -1.24, .13]);
    box(foot, [.40, .06, .55], .026, trim, [0, -.18, .01]);
    legs.push(foot);
  }
  const shadowMat = new THREE.MeshBasicMaterial({ map: groundGlow, transparent: true, opacity: .55, depthWrite: false, toneMapped: false });
  materials.add(shadowMat);
  const shadowGeometry = new THREE.PlaneGeometry(3.3, 2.2);
  geometryCache.set("shadow", shadowGeometry);
  const shadow = new THREE.Mesh(shadowGeometry, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -1.66, 0);
  scene.add(shadow);

  // Lightweight lifecycle: no polling or React re-renders per frame.
  const reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hero = host.closest("#home") ?? host;
  let reduced = reducedMedia.matches;
  let disposed = false;
  let failed = false;
  let visible = true;
  let hovering = false;
  let pointerX = 0;
  let pointerY = 0;
  let frame = 0;
  let lastTime = 0;
  let elapsed = 0;
  let greetingAt = -100;
  let nextBlink = 2.8;
  let blinkAt = -10;
  let quality = 1;
  let slowFrames = 0;
  let dark = true;

  function updateTheme() {
    dark = document.documentElement.dataset.theme !== "light";
    // Stay black/charcoal in both themes; a little more fill defines dark surfaces on light.
    renderer.toneMappingExposure = dark ? 1.12 : 1.04;
    hemi.intensity = dark ? 1.75 : 2.2;
    fill.intensity = dark ? 1.35 : 1.65;
    rim.intensity = dark ? 2.9 : 1.65;
    scene.environmentIntensity = dark ? .83 : 1;
    shadowMat.opacity = dark ? .65 : .36;
    schedule();
  }

  function resize() {
    if (disposed || failed) return;
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    const maxDpr = width < 460 ? 1.35 : 1.65;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr) * quality);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Vertical framing remains constant; narrow viewports pull back a little.
    camera.position.z = 7.4 * Math.max(1, .89 / camera.aspect);
    camera.lookAt(0, .04, 0);
    camera.updateProjectionMatrix();
    schedule();
  }

  function pointerMove(event: PointerEvent) {
    if (event.pointerType === "touch" || reduced) return;
    const h = hero.getBoundingClientRect();
    const r = host.getBoundingClientRect();
    if (event.clientX < h.left || event.clientX > h.right || event.clientY < h.top || event.clientY > h.bottom) {
      pointerX = pointerY = 0;
      hovering = false;
      return;
    }
    pointerX = clamp((event.clientX - (r.left + r.width / 2)) / (r.width * .64), -1, 1);
    pointerY = clamp((event.clientY - (r.top + r.height / 2)) / (r.height * .54), -1, 1);
    hovering = event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom;
  }

  const pointerLeave = () => { pointerX = pointerY = 0; hovering = false; };
  const onContextLost = (event: Event) => {
    event.preventDefault();
    failed = true;
    cancelAnimationFrame(frame);
    frame = 0;
    onError();
  };

  function render(time: number) {
    frame = 0;
    if (disposed || failed || !visible || document.hidden) return;
    const rawDt = lastTime ? (time - lastTime) / 1000 : 1 / 60;
    const dt = clamp(rawDt, 1 / 240, 1 / 18);
    lastTime = time;
    elapsed += reduced ? 0 : Math.min(rawDt, .15);
    const t = elapsed;
    if (!reduced && rawDt > .05) slowFrames += 1;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames > 45 && quality > .67) {
      quality = Math.max(.67, quality - .13);
      slowFrames = 0;
      resize();
    }

    const greetingTime = t - greetingAt;
    const waving = !reduced && greetingTime >= 0 && greetingTime < 1.8;
    const envelope = waving ? Math.min(1, greetingTime / .22, (1.8 - greetingTime) / .38) : 0;
    const hover = !reduced && hovering;
    const idle = reduced ? 0 : Math.sin(t * 1.65);
    robot.position.y = reduced ? .07 : .10 + idle * .055 + Math.sin(Math.PI * clamp(greetingTime / .72, 0, 1)) * (waving ? .15 : 0);
    // Smooth directional tracking: pupils lead, neck follows, body slightly lags.
    const aimX = reduced ? 0 : pointerX;
    const aimY = reduced ? 0 : pointerY;
    robot.rotation.y = reduced ? .02 : damp(robot.rotation.y, aimX * .075 + .02, 4, dt);
    robot.rotation.z = reduced ? 0 : damp(robot.rotation.z, hover ? aimX * -.045 : 0, 5, dt);
    head.rotation.y = reduced ? -.04 : damp(head.rotation.y, aimX * .29 - .04, 6.8, dt);
    head.rotation.x = reduced ? .025 : damp(head.rotation.x, aimY * .20 + .025, 7, dt);
    head.rotation.z = reduced ? 0 : damp(head.rotation.z, (hover ? -aimX * .075 : 0) + envelope * -.06, 6, dt);
    body.scale.y = reduced ? 1 : 1 + Math.sin(t * 2.1) * .012;
    head.position.y = .91 + (body.scale.y - 1) * .45;
    if (!reduced && t >= nextBlink) {
      blinkAt = t;
      nextBlink = t + 3.4 + Math.random() * 2.6;
    }
    const blinkPhase = (t - blinkAt) / .17;
    const blink = !reduced && blinkPhase >= 0 && blinkPhase <= 1 ? 1 - .94 * Math.sin(blinkPhase * Math.PI) : 1;
    eyes.forEach((eye, index) => {
      const sign = index === 0 ? -1 : 1;
      eye.position.x = damp(eye.position.x, sign * .405 + aimX * .105, reduced ? 100 : 12, dt);
      eye.position.y = damp(eye.position.y, -.04 - aimY * .065, reduced ? 100 : 12, dt);
      eye.scale.y = reduced ? 1 : blink * (1 - envelope * .12);
    });
    for (const { shoulder, elbow, sign } of arms) {
      const wave = sign === 1 ? envelope : 0;
      const armTarget = sign * (.13 + idle * .025 + (hover ? .07 : 0)) + wave * (1.99 + Math.sin(greetingTime * 13) * .14);
      const elbowTarget = sign * .06 + wave * (.35 + Math.sin(greetingTime * 15) * .28);
      shoulder.rotation.z = reduced ? sign * .13 : damp(shoulder.rotation.z, armTarget, 12, dt);
      shoulder.rotation.x = reduced ? 0 : damp(shoulder.rotation.x, -wave * .28, 10, dt);
      elbow.rotation.z = reduced ? sign * .06 : damp(elbow.rotation.z, elbowTarget, 13, dt);
    }
    legs.forEach((leg, i) => { leg.rotation.x = reduced ? 0 : Math.sin(t * 1.65 + i * .7) * .03; });
    shadow.scale.setScalar(reduced ? 1 : 1 - idle * .035 - envelope * .045);
    shadowMat.opacity = (dark ? .65 : .36) * (1 - envelope * .13);
    renderer.render(scene, camera);
    if (!reduced) schedule();
  }

  function schedule() {
    if (!frame && !disposed && !failed && visible && !document.hidden) frame = requestAnimationFrame(render);
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
  }
  const onVisibility = () => { if (document.hidden) pause(); else schedule(); };
  const onReduced = () => {
    reduced = reducedMedia.matches;
    pause();
    pointerLeave();
    schedule();
  };
  const visibilityObserver = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) schedule(); else pause();
  }, { rootMargin: "80px" });
  const resizeObserver = new ResizeObserver(resize);
  const themeObserver = new MutationObserver(updateTheme);
  visibilityObserver.observe(host);
  resizeObserver.observe(host);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("pointermove", pointerMove, { passive: true });
  hero.addEventListener("pointerleave", pointerLeave);
  window.addEventListener("blur", pointerLeave);
  document.addEventListener("visibilitychange", onVisibility);
  reducedMedia.addEventListener("change", onReduced);
  canvas.addEventListener("webglcontextlost", onContextLost);

  // First frame draws before the CSS entrance so there is no flash of an empty canvas.
  updateTheme();
  resize();
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  render(performance.now());
  onReady();

  return {
    greet() {
      if (disposed || failed || reduced) return;
      greetingAt = elapsed;
      schedule();
    },
    dispose() {
      disposed = true;
      pause();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", pointerMove);
      hero.removeEventListener("pointerleave", pointerLeave);
      window.removeEventListener("blur", pointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMedia.removeEventListener("change", onReduced);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      scene.clear();
      for (const geometry of geometryCache.values()) geometry.dispose();
      for (const material of materials) material.dispose();
      eyeGlow.dispose();
      groundGlow.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    }
  };
}
