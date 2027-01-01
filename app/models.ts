import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Model } from "./scene";

type Tick = (time: number, x: number, y: number) => void;
function box(
  group: T.Object3D,
  material: T.Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  r = 0.04,
) {
  const obj = new T.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), material);
  obj.position.set(x, y, z);
  group.add(obj);
  return obj;
}
const plastic = (color: string, metalness = 0.1) =>
  new T.MeshStandardMaterial({ color, metalness, roughness: 0.35 });
const bright = (color: string) => new T.MeshBasicMaterial({ color });

function processor(root: T.Group): Tick {
  const base = new T.Group(),
    die = new T.Group(),
    lid = new T.Group();
  root.add(base, die, lid);
  const metal = plastic("#898c97", 0.6),
    graphite = plastic("#282931", 0.45),
    carbon = plastic("#121216"),
    copper = plastic("#f96415", 0.32),
    led = bright("#ff8938");
  box(base, carbon, 0, 0, 0, 3.46, 0.18, 3.46, 0.07);
  box(base, metal, 0, 0.08, 0, 3.4, 0.065, 3.4);
  box(base, graphite, 0, 0.12, 0, 3.33, 0.04, 3.33);
  box(base, carbon, 0, 0.15, 0, 2.6, 0.06, 2.6);
  for (let side = 0; side < 4; side++) {
    const edge = new T.Group();
    edge.rotation.y = (side * Math.PI) / 2;
    base.add(edge);
    for (let i = -10; i <= 10; i++) {
      const x = i * 0.15;
      box(edge, copper, x, -0.04, 1.8, 0.067, 0.065, 0.38, 0.012);
      box(edge, metal, x, -0.14, 1.98, 0.066, 0.26, 0.06, 0.01);
      box(edge, led, x, 0.146, 1.47, 0.025, 0.01, 0.28, 0.004);
    }
  }
  box(die, copper, 0, 0, 0, 2.82, 0.11, 2.82);
  box(die, led, 0, 0.06, 0, 2.73, 0.045, 2.73);
  box(die, carbon, 0, 0.115, 0, 2.64, 0.07, 2.64);
  for (let x = -2; x <= 2; x++)
    for (let z = -2; z <= 2; z++)
      box(
        die,
        (x + z) % 3 === 0 ? metal : graphite,
        x * 0.49,
        0.175,
        z * 0.49,
        0.45,
        0.09,
        0.45,
      );
  box(lid, carbon, 0, 0, 0, 2.59, 0.15, 2.59);
  box(lid, metal, 0, 0.1, 0, 2.64, 0.13, 2.64, 0.05);
  box(lid, graphite, 0, 0.18, 0, 2.45, 0.045, 2.45);
  for (let i = 0; i < 8; i++)
    box(
      lid,
      i < 3 ? led : metal,
      -0.9 + i * 0.1,
      0.206,
      1,
      0.053,
      0.012,
      0.16,
      0.003,
    );
  // The monogram is printed directly on the heat spreader.
  const label = document.createElement("canvas");
  label.width = label.height = 512;
  const c = label.getContext("2d")!;
  c.fillStyle = "#fbf6ec";
  c.font = "bold 190px sans-serif";
  c.fillText("DR", 104, 300);
  c.fillStyle = "#ff7018";
  c.fillRect(393, 269, 32, 32);
  c.fillStyle = "#c4c3c2";
  c.font = "25px monospace";
  c.fillText("AI  /  SYSTEMS", 142, 354);
  const map = new T.CanvasTexture(label);
  map.colorSpace = T.SRGBColorSpace;
  const ink = new T.Mesh(
    new T.PlaneGeometry(2.45, 2.45),
    new T.MeshBasicMaterial({ map, transparent: true }),
  );
  ink.rotation.x = -Math.PI / 2;
  ink.position.y = 0.21;
  lid.add(ink);
  const glow = new T.PointLight(0xff5400, 8, 3.8);
  glow.position.set(0, 0.55, 1.5);
  root.add(glow);
  return (t, x, y) => {
    const rise = 0.12 * Math.sin(t * 1.6);
    root.position.y = 0.19;
    base.position.y = -1.22;
    die.position.y = -0.25 + rise;
    lid.position.y = 0.86 + rise * 1.55;
    root.rotation.set(
      0.54 + y * 0.28,
      0.68 + Math.sin(0.39 * t) * 0.23 + x * 0.63,
      0,
    );
    glow.intensity = 7 + 2 * Math.sin(t * 1.6);
  };
}

function handheld(root: T.Group): Tick {
  const pink = plastic("#ff658e"),
    edge = plastic("#ad2d72"),
    black = plastic("#201932"),
    cream = plastic("#fff2c8"),
    yellow = plastic("#ffcb39");
  box(root, edge, 0, 0, -0.15, 2.56, 3.86, 0.45, 0.21);
  box(root, pink, 0, 0, 0.075, 2.58, 3.89, 0.48, 0.22);
  box(root, black, 0, 0.67, 0.325, 2.24, 2.08, 0.16, 0.08);
  box(root, cream, 0, 0.68, 0.395, 2.025, 1.72, 0.06, 0.03);
  const panel = document.createElement("canvas");
  panel.width = 128;
  panel.height = 104;
  const c = panel.getContext("2d")!;
  const map = new T.CanvasTexture(panel);
  map.colorSpace = T.SRGBColorSpace;
  map.magFilter = T.NearestFilter;
  map.minFilter = T.NearestFilter;
  const lcd = new T.Mesh(
    new T.PlaneGeometry(1.935, 1.625),
    new T.MeshBasicMaterial({ map }),
  );
  lcd.position.set(0, 0.68, 0.43);
  root.add(lcd);
  // Original scrolling pixel landscape and jumping little robot.
  let last = -1;
  function paint(t: number) {
    const frame = Math.floor(t * 16);
    if (frame === last) return;
    last = frame;
    c.fillStyle = "#79d7ff";
    c.fillRect(0, 0, 128, 104);
    c.fillStyle = "#fff481";
    c.beginPath();
    c.arc(98, 24, 13, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#fffceb";
    for (let i = 0; i < 3; i++) {
      const x = 174 - ((i * 57 + frame) % 180),
        y = 14 + i * 10;
      c.fillRect(x - 24, y, 34, 5);
      c.fillRect(x - 15, y - 5, 12, 5);
    }
    for (let i = 0; i < 128; i += 3) {
      c.fillStyle = "#598eea";
      c.fillRect(i, Math.round(59 + 12 * Math.sin(i * 0.09 + t)), 3, 60);
      c.fillStyle = "#39ad9f";
      c.fillRect(i, Math.round(73 + 7 * Math.sin(i * 0.12 + t * 1.6)), 3, 45);
    }
    c.fillStyle = "#b4f04e";
    c.fillRect(0, 86, 128, 7);
    c.fillStyle = "#463278";
    c.fillRect(0, 93, 128, 12);
    c.fillStyle = "#8352bc";
    for (let i = 0; i < 12; i++)
      c.fillRect(i * 13 - ((frame * 2) % 13), 95, 8, 4);
    const y = 58 - Math.round(18 * Math.abs(Math.sin(t * 2)));
    c.fillStyle = "#231c48";
    c.fillRect(49, y, 30, 23);
    c.fillRect(52, y + 23, 7, 5);
    c.fillRect(69, y + 23, 7, 5);
    c.fillStyle = "#ffeddf";
    c.fillRect(51, y + 2, 26, 18);
    c.fillStyle = "#231c48";
    c.fillRect(57, y + 6, 18, 10);
    c.fillStyle = "#87f9ec";
    c.fillRect(61, y + 8, 3, 5);
    c.fillRect(69, y + 8, 3, 5);
    map.needsUpdate = true;
  }
  box(root, black, -0.67, -0.92, 0.36, 0.86, 0.31, 0.21, 0.05);
  box(root, black, -0.67, -0.92, 0.36, 0.31, 0.86, 0.21, 0.05);
  function button(x: number, y: number, r: number, material: T.Material) {
    const mesh = new T.Mesh(new T.CylinderGeometry(r, r, 0.16, 40), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, material === black ? 0.404 : 0.438);
    root.add(mesh);
  }
  button(0.48, -1.04, 0.214, black);
  button(0.94, -0.77, 0.214, black);
  button(0.48, -1.04, 0.172, cream);
  button(0.94, -0.77, 0.172, yellow);
  for (const x of [-0.22, 0.18])
    box(root, edge, x, -1.57, 0.34, 0.3, 0.1, 0.1).rotation.z = 0.22;
  for (let i = 0; i < 5; i++)
    box(
      root,
      edge,
      0.63 + i * 0.105,
      -1.52 + i * 0.04,
      0.314,
      0.046,
      0.28,
      0.025,
    ).rotation.z = 0.36;
  return (t, x, y) => {
    paint(t);
    root.rotation.set(
      -0.16 + y * 0.42,
      -0.38 + Math.sin(t * 0.9) * 0.13 + x * 0.67,
      -0.24 + Math.sin(t * 0.86) * 0.05,
    );
    root.position.y = Math.sin(t * 1.6) * 0.095;
  };
}

function planet(root: T.Group): Tick {
  const time = { value: 0 };
  const gas = new T.ShaderMaterial({
    uniforms: { time },
    vertexShader: `
 varying vec3 vPoint,vNormal;
 void main(){
   vPoint=position;vNormal=normalMatrix*normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
    fragmentShader: `
 varying vec3 vPoint,vNormal;
 uniform float time;
 float hash(vec2 p){
  vec3 a=fract(p.xyx*.1031);
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
 }
 float noise(vec2 p){
   vec2 f=fract(p),i=floor(p);
   f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 float fbm(vec2 p){
   float s=0.,k=.5;
   for(int i=0;i<6;i++){s+=k*noise(p);k*=.52;p=p*2.03+11.7;}
   return s;
 }
 void main(){
    vec3 n=normalize(vNormal);
    vec2 p=vPoint.xy;
    float turbulence=fbm(p*3.+time*.04);
    float y=p.y+turbulence*.14;
    float bands=fbm(vec2(p.x*1.4+time*.05,y*19.));
    float detail=fbm(vec2(p.x*4.,y*130.));
    vec3 blue=mix(vec3(.056,.10,.38),vec3(.34,.68,.98),smoothstep(.18,.85,bands));
    blue=mix(blue,vec3(.92,.86,1.),smoothstep(.52,.89,detail*.42+bands*.58));
    float light=smoothstep(-.17,.95,dot(n,normalize(vec3(-.64,.78,.13))));
    vec3 color=blue*(.075+light*1.24)+vec3(.014,.017,.063);
    color+=vec3(.28,.62,1.)*pow(1.-max(0.,n.z),3.)*(light+.25);
    gl_FragColor=vec4(color,1.);
 }`,
  });
  const globe = new T.Mesh(new T.SphereGeometry(1.35, 100, 72), gas);
  root.add(globe);
  const rings = new T.Mesh(
    new T.RingGeometry(1.61, 3.18, 240),
    new T.ShaderMaterial({
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec3 point;void main(){point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 point;
   void main(){
    float r=length(point.xy);
    float grain=fract(sin(floor(r*320.)*124.87)*4324.2);
    float a=.15+.36*grain+.14*sin(r*61.);
    a*=smoothstep(1.61,1.85,r)*(1.-smoothstep(2.38,3.18,r));
    if(r>2.33&&r<2.44)a*=.065;
    if(abs(r-2.22)<.018||abs(r-2.83)<.007||abs(r-3.11)<.004)a=.88;
    gl_FragColor=vec4(mix(vec3(.37,.61,.95),vec3(.95,.92,1.),smoothstep(1.77,2.42,r)),a);
   }`,
    }),
  );
  rings.rotation.x = Math.PI / 2;
  root.add(rings);
  const moon = new T.Mesh(
    new T.SphereGeometry(0.12, 32, 24),
    plastic("#abb8e3"),
  );
  root.add(moon);
  return (t, x, y) => {
    time.value = t;
    moon.position.set(
      2.46 + 0.2 * Math.sin(t * 0.31),
      -0.92 + 0.08 * Math.cos(t),
      0.8,
    );
    root.rotation.set(
      0.28 + y * 0.24,
      0.12 + x * 0.45,
      0.25 + Math.sin(t * 0.3) * 0.04,
      "ZXY",
    );
  };
}

export function draw(
  el: HTMLCanvasElement,
  running: { current: boolean },
  model: Model,
) {
  const renderer = new T.WebGLRenderer({
    canvas: el,
    alpha: true,
    antialias: true,
  });
  const world = new T.Scene(),
    root = new T.Group();
  world.add(root);
  const camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 50);
  camera.position.z = 12;
  world.add(new T.HemisphereLight(0xfffaff, 0xb68bcf, 1.6));
  function light(
    color: number,
    power: number,
    x: number,
    y: number,
    z: number,
  ) {
    const source = new T.DirectionalLight(color, power);
    source.position.set(x, y, z);
    world.add(source);
  }
  light(0xfff5df, 2.15, -4, 5, 4);
  light(model === "silicon" ? 0xff7c33 : 0x96b4ff, 2.7, 4, 2, -3);
  const tick =
    model === "orbit"
      ? planet(root)
      : model === "silicon"
        ? processor(root)
        : handheld(root);
  const [width, height] =
    model === "orbit"
      ? [6.85, 3.44]
      : model === "silicon"
        ? [5.85, 5.52]
        : [3.85, 4.95];
  let t = 0,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    frame = 0,
    last = 0,
    visible = true,
    dirty = true;
  function resize() {
    const w = el.clientWidth,
      h = el.clientHeight;
    if (!w || !h) return;
    const factor = Math.max(width / w, height / h) / 2;
    camera.left = -w * factor;
    camera.right = w * factor;
    camera.top = h * factor;
    camera.bottom = -h * factor;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(w, h, false);
    dirty = true;
  }
  function pointer(e: PointerEvent) {
    const r = el.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5;
    ty = (e.clientY - r.top) / r.height - 0.5;
  }
  function reset() {
    tx = ty = 0;
  }
  function render(now: number) {
    frame = requestAnimationFrame(render);
    if (!visible || (!dirty && (!running.current || now - last < 32))) return;
    if (running.current) {
      t += Math.min(55, now - last) / 1000;
      x += (tx - x) * 0.095;
      y += (ty - y) * 0.095;
    }
    tick(t, x, y);
    renderer.render(world, camera);
    last = now;
    dirty = false;
  }
  resize();
  render(0);
  const sizes = new ResizeObserver(resize),
    shown = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
  sizes.observe(el);
  shown.observe(el);
  el.addEventListener("pointermove", pointer);
  el.addEventListener("pointerleave", reset);
  return () => {
    sizes.disconnect();
    shown.disconnect();
    cancelAnimationFrame(frame);
    el.removeEventListener("pointermove", pointer);
    el.removeEventListener("pointerleave", reset);
    world.traverse((obj) => {
      if (obj instanceof T.Mesh) {
        obj.geometry.dispose();
        obj.material.map?.dispose();
        obj.material.dispose();
      }
    });
    renderer.dispose();
  };
}
