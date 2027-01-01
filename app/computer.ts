import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// An orthographic miniature. The CRT, keyboard and mouse share a pivot
// so that pointer movement changes the view without moving the UI.
export function draw(el: HTMLCanvasElement, running: { current: boolean }) {
  const renderer = new THREE.WebGLRenderer({
    canvas: el,
    antialias: true,
    alpha: true,
  });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3, 3, 3, -3, 0.1, 60);
  camera.position.z = 14;
  const desk = new THREE.Group();
  scene.add(desk);
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  const shapes = new Map<string, RoundedBoxGeometry>();
  function box(
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r: number,
    color: string,
  ) {
    const key = [w, h, d, r].join();
    if (!shapes.has(key))
      shapes.set(key, new RoundedBoxGeometry(w, h, d, r > 0.06 ? 5 : 2, r));
    if (!materials.has(color))
      materials.set(
        color,
        new THREE.MeshStandardMaterial({ color, roughness: 0.42 }),
      );
    const mesh = new THREE.Mesh(shapes.get(key)!, materials.get(color)!);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  const shell = "#b9c4ff",
    shade = "#6e7ab8",
    dark = "#1f2342",
    violet = "#6366f1";
  const pc = new THREE.Group();
  pc.position.set(-0.12, -1.29, -0.65);
  desk.add(pc);
  box(pc, 0, 0.12, 0, 2.21, 0.24, 1.86, 0.07, shade);
  box(pc, 0, 0.235, 0, 2.24, 0.09, 1.91, 0.04, dark);
  box(pc, 0, 1.55, -0.21, 2.36, 2.61, 1.66, 0.18, "#929ee0");
  box(pc, 0, 1.55, 0.59, 2.38, 2.63, 0.11, 0.05, dark);
  box(pc, 0, 1.55, 0.84, 2.45, 2.68, 0.5, 0.14, shell);
  // Recessed display and shadow lip
  box(pc, 0, 1.82, 1.076, 2.15, 1.77, 0.12, 0.06, shade);
  box(pc, 0, 1.82, 1.121, 2.07, 1.69, 0.15, 0.07, dark);
  box(pc, 0, 1.82, 1.18, 1.98, 1.61, 0.15, 0.075, "#101127");
  const panel = document.createElement("canvas");
  panel.width = 480;
  panel.height = 384;
  const ctx = panel.getContext("2d")!;
  const texture = new THREE.CanvasTexture(panel);
  texture.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.88, 1.5),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true }),
  );
  screen.position.set(0, 1.82, 1.256);
  pc.add(screen);
  const screenLines = [
    "> Dharmendra R",
    "> IIITDM Kancheepuram",
    "> Dual Degree (B.Tech+M.Tech)",
    "> Computer Science & Engg.",
  ];
  const fullTyped = screenLines.join("\n");
  let lastScreenKey = "";
  function drawBackdrop() {
    const bg = ctx.createRadialGradient(240, 170, 10, 240, 170, 270);
    bg.addColorStop(0, "#2b3b96");
    bg.addColorStop(1, "#0b1029");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 480, 384);
  }
  function drawScanlines() {
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#03051f30";
    for (let y = 0; y < 384; y += 5) ctx.fillRect(0, y, 480, 2);
  }
  function face(closed: boolean) {
    const key = closed ? "face:closed" : "face:open";
    if (lastScreenKey === key) return;
    lastScreenKey = key;
    drawBackdrop();
    ctx.shadowColor = "#7c96ff";
    ctx.shadowBlur = 26;
    ctx.fillStyle = "#dce6ff";
    for (const x of [158, 292])
      ctx.fillRect(x, closed ? 168 : 122, 30, closed ? 12 : 58);
    for (const [x, y, w] of [
      [176, 218, 16],
      [192, 234, 16],
      [208, 250, 64],
      [272, 234, 16],
      [288, 218, 16],
    ])
      ctx.fillRect(x, y, w, 16);
    ctx.fillStyle = "#ff97d5";
    ctx.fillRect(108, 201, 44, 13);
    ctx.fillRect(328, 201, 44, 13);
    drawScanlines();
    texture.needsUpdate = true;
  }
  function drawTerminal(chars: number, cursorOn: boolean) {
    const key = `term:${chars}:${cursorOn ? 1 : 0}`;
    if (lastScreenKey === key) return;
    lastScreenKey = key;
    drawBackdrop();
    ctx.shadowColor = "#7c96ff";
    ctx.shadowBlur = 12;
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    ctx.textBaseline = "top";
    const slice = fullTyped.slice(0, chars);
    const lines = slice.split("\n");
    const startY = 82;
    const lineH = 54;
    lines.forEach((line, idx) => {
      const y = startY + idx * lineH;
      if (line.startsWith(">")) {
        ctx.fillStyle = "#83ffce";
        ctx.fillText(">", 34, y);
        ctx.fillStyle = "#e4ecff";
        ctx.fillText(line.slice(1), 50, y);
      } else {
        ctx.fillStyle = "#e4ecff";
        ctx.fillText(line, 34, y);
      }
      if (idx === lines.length - 1 && cursorOn) {
        const w = ctx.measureText(line).width;
        ctx.fillStyle = "#83ffce";
        ctx.fillRect(38 + w, y + 2, 13, 24);
      }
    });
    drawScanlines();
    texture.needsUpdate = true;
  }
  function updateScreen(t: number) {
    const cycle = t % 13.5;
    if (cycle < 5) {
      const blinking =
        (cycle > 1.75 && cycle < 1.97) || (cycle > 3.85 && cycle < 4.07);
      face(blinking);
    } else {
      const elapsed = cycle - 5;
      const chars = Math.min(fullTyped.length, Math.floor(elapsed * 18));
      const cursorOn = Math.floor(elapsed * 2.4) % 2 === 0;
      drawTerminal(chars, cursorOn);
    }
  }
  // Disk drive, status LED, side vents and raised badge
  box(pc, 0.45, 0.65, 1.09, 1.06, 0.115, 0.04, 0.02, shade);
  box(pc, 0.45, 0.65, 1.11, 0.98, 0.058, 0.02, 0.01, dark);
  box(pc, -0.88, 0.625, 1.09, 0.31, 0.31, 0.05, 0.025, violet);
  box(pc, -0.88, 0.625, 1.12, 0.17, 0.05, 0.02, 0.01, shell);
  box(
    pc,
    -0.56,
    0.63,
    1.1,
    0.08,
    0.08,
    0.03,
    0.015,
    "#83ffce",
  ).material.emissive.set("#42ffad");
  for (let i = 0; i < 10; i++)
    box(pc, 1.179, 2.27, 0.25 - i * 0.115, 0.016, 0.57, 0.051, 0.008, dark);
  for (let i = 0; i < 7; i++)
    box(pc, 1.179, 0.61, 0.25 - i * 0.115, 0.02, 0.34, 0.05, 0.008, "#504578");
  // Keyboard rows and wider modifiers
  const keyboard = new THREE.Group();
  keyboard.position.set(-0.24, -1.185, 1.33);
  keyboard.rotation.x = 0.09;
  desk.add(keyboard);
  box(keyboard, 0, 0, 0, 2.85, 0.17, 1.02, 0.07, shell);
  box(keyboard, 0, 0.081, 0, 2.69, 0.03, 0.86, 0.015, dark);
  for (let row = 0; row < 4; row++) {
    const units =
      row === 3
        ? [1, 1, 1, 6, 1, 1, 2]
        : row === 2
          ? [2, 1, 1, 1, 1, 1, 1, 1, 1, 2]
          : Array(13).fill(1);
    let left = -1.3;
    for (const [i, len] of units.entries()) {
      const color =
        len === 6 || (row === 0 && i === 0)
          ? violet
          : len === 2
            ? "#8fa5ff"
            : "#e4ebff";
      box(
        keyboard,
        left + len * 0.1,
        0.145,
        row * 0.207 - 0.31,
        len * 0.2 - 0.023,
        0.122,
        0.18,
        0.025,
        color,
      );
      left += len * 0.2;
    }
  }
  const mouse = new THREE.Group();
  mouse.position.set(1.63, -1.19, 1.05);
  mouse.rotation.y = -0.18;
  desk.add(mouse);
  box(mouse, 0, 0, 0, 0.46, 0.19, 0.69, 0.09, shell);
  box(mouse, 0, 0.09, -0.12, 0.068, 0.055, 0.16, 0.026, dark);
  const cord = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.68, -1.2, 0.8),
    new THREE.Vector3(1.86, -1.2, -0.05),
    new THREE.Vector3(1.53, -1.2, -0.65),
    new THREE.Vector3(0.94, -1.2, -0.42),
  ]);
  desk.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(cord, 32, 0.021, 8),
      materials.get(shade),
    ),
  );
  // Contact shadows soften into the transparent page background.
  const shadow = document.createElement("canvas");
  shadow.width = shadow.height = 128;
  const s = shadow.getContext("2d")!,
    g = s.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#000");
  g.addColorStop(0.56, "#000b");
  g.addColorStop(1, "#0000");
  s.fillStyle = g;
  s.fillRect(0, 0, 128, 128);
  const shadowMap = new THREE.CanvasTexture(shadow);
  for (const [x, z, w, d] of [
    [-0.12, -0.65, 4.5, 3.6],
    [-0.24, 1.33, 4.5, 1.78],
    [1.63, 1.05, 0.99, 1.3],
  ]) {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({
        map: shadowMap,
        transparent: true,
        depthWrite: false,
      }),
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(x, -1.33, z);
    desk.add(plane);
  }
  scene.add(new THREE.HemisphereLight(0xf0f6ff, 0x5c68ff, 1.4));
  function light(
    color: number,
    power: number,
    x: number,
    y: number,
    z: number,
  ) {
    const lamp = new THREE.DirectionalLight(color, power);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  }
  light(0xf4f7ff, 2.05, -4, 6, 4);
  light(0x7c5cff, 2.15, 4, 1, -4);
  light(0x4ea8ff, 2.3, -5, 3, -5);
  let time = 0,
    last = 0,
    id = 0,
    visible = true,
    dirty = true,
    tx = 0,
    ty = 0,
    rx = 0,
    ry = 0;
  function resize() {
    const w = el.clientWidth,
      h = el.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(w, h, false);
    const scale = Math.max(5.45 / w, 5.18 / h) / 2;
    camera.left = -w * scale;
    camera.right = w * scale;
    camera.top = h * scale;
    camera.bottom = -h * scale;
    camera.updateProjectionMatrix();
    dirty = true;
  }
  function move(e: PointerEvent) {
    const rect = el.getBoundingClientRect();
    tx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
    ty = ((e.clientY - rect.top) / rect.height - 0.5) * 0.44;
  }
  function reset() {
    tx = ty = 0;
  }
  function render(now: number) {
    id = requestAnimationFrame(render);
    if (!visible || (!dirty && (!running.current || now - last < 32))) return;
    dirty = false;
    if (running.current) time += Math.min(50, now - last) / 1000;
    last = now;
    rx += (tx - rx) * 0.09;
    ry += (ty - ry) * 0.09;
    desk.rotation.set(0.33 + ry, -0.51 + rx + Math.sin(time * 0.77) * 0.065, 0);
    desk.position.x = 0.18;
    desk.position.y = Math.sin(time * 1.4) * 0.044;
    updateScreen(time);
    renderer.render(scene, camera);
  }
  resize();
  render(0);
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(el);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  observer.observe(el);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", reset);
  return () => {
    cancelAnimationFrame(id);
    observer.disconnect();
    sizeObserver.disconnect();
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", reset);
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        obj.material.dispose();
      }
    });
    shadowMap.dispose();
    texture.dispose();
    renderer.dispose();
  };
}
