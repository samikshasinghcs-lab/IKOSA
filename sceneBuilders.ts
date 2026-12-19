/**
 * IKOSA — Procedural 3D Scene Builders (Three.js)
 *
 * Builds a unique, living 3D scene for every element in the platform:
 * - 'earth-home': Pretty animated Earth with realistic stylized continents, night city lights, drifting clouds, glowing atmosphere halo, stars & orbital arcs
 * - 'water': Deep teal swirling liquid-ink plume + rising glass bubbles + shimmering ocean ripples (transferred from studio hero)
 * - 'forest': Multi-part swaying pine/broadleaf trees, mossy clearing, sunbeams, floating spores
 * - 'climate': Shaded atmosphere globe, drifting cloud ribbons, swirling wind streams
 * - 'wildlife': Articulated gliding manta/bird silhouettes swooping above sea-stack spires
 * - 'regeneration': Sprouting terraced living biosphere with breathing emerald leaf crown & seeds
 * - 'food': Rolling terraced golden farmland with wind-swaying wheat stalks & mist arc
 * - 'energy': Composite wind turbines with spinning blades, solar rings, flowing power pulses
 * - 'health': Rotating double-helix DNA sculpture with glowing base pairs & translucent cells
 * - 'circular': Interlocking TorusKnot recycling loop with continuously flowing material orbs
 * - 'jobs': Clean translucent architectural skyline linked by flowing curved commuter arcs
 * - 'education': Faceted crystal core inside 3 rotating golden astrolabe rings
 * - 'geography': Procedural shaded Earth globe with hydro-basin arcs & survey beacons
 * - 'graph': 3D knowledge-graph constellation with curved links and traveling signal pulses
 * - 'forecast': Multi-ribbon 3D trend wave terrain through glass time-horizon gates
 * - 'scenarios': Central decision prism splitting into 3 branching horizon pathways
 * - 'optimization': Undulating Pareto wave surface with gliding metallic equilibrium spheres
 * - 'data-hub': Vertical swirling column of translucent aqua prisms & light threads
 * - 'quality': Interlocking brushed-metal calibration gyroscope around faceted core
 * - 'privacy': Protective crystalline icosahedral shield lattice around luminous vault core
 * - 'impact': Kinetic balanced mobile with 5 gently oscillating dimensional spheres
 */

import * as THREE from 'three';
import { ElementSceneId } from './navigationCatalog';

export interface SceneInstance {
  update: (elapsed: number, dt: number, pointerX: number, pointerY: number) => void;
  dispose: () => void;
  cameraPosition: THREE.Vector3;
  cameraTarget: THREE.Vector3;
  backgroundHex: number;
  fogHex: number;
  fogDensity: number;
}

// Pre-allocated scratch helpers (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _vec3 = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _color = new THREE.Color();

/** Deterministic pseudo-random helper for stable, reproducible layouts. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Generate a soft radial glow sprite texture (100% procedural CanvasTexture). */
function createGlowTexture(innerHex: string, outerHex = 'rgba(0,0,0,0)'): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0, innerHex);
    grad.addColorStop(0.35, innerHex);
    grad.addColorStop(1, outerHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Convert lon/lat degrees to equirectangular canvas pixels. */
function lonLatToXY(lon: number, lat: number, w: number, h: number): [number, number] {
  return [((lon + 180) / 360) * w, ((90 - lat) / 180) * h];
}

/** Realistic stylized world continent polygons in [lon, lat] degrees. */
const WORLD_CONTINENTS: { name: string; biome: 'north' | 'south' | 'europe' | 'africa' | 'asia' | 'aus' | 'ice'; pts: [number, number][] }[] = [
  {
    name: 'north-america',
    biome: 'north',
    pts: [
      [-168, 66], [-152, 70], [-130, 70], [-108, 68], [-86, 68], [-74, 58], [-62, 52],
      [-55, 47], [-66, 44], [-72, 40], [-77, 35], [-81, 25], [-84, 30], [-92, 29],
      [-97, 25], [-95, 19], [-88, 21], [-83, 10], [-78, 8], [-84, 8], [-92, 14],
      [-104, 19], [-112, 26], [-118, 33], [-125, 42], [-130, 52], [-142, 60], [-162, 58]
    ]
  },
  {
    name: 'greenland',
    biome: 'ice',
    pts: [[-54, 60], [-42, 61], [-22, 70], [-18, 80], [-36, 83], [-58, 80], [-68, 72], [-56, 66]]
  },
  {
    name: 'south-america',
    biome: 'south',
    pts: [
      [-79, 10], [-68, 12], [-58, 7], [-49, 0], [-35, -7], [-38, -16], [-43, -24],
      [-52, -33], [-62, -40], [-66, -48], [-68, -55], [-74, -52], [-73, -38], [-71, -22],
      [-80, -6], [-80, 3]
    ]
  },
  {
    name: 'europe',
    biome: 'europe',
    pts: [
      [-9, 37], [-9, 43], [-2, 44], [-4, 49], [2, 51], [8, 55], [10, 58], [5, 62],
      [14, 68], [28, 71], [44, 68], [52, 64], [48, 56], [42, 46], [30, 46], [26, 40],
      [22, 37], [16, 40], [12, 44], [6, 43], [1, 41], [-5, 36]
    ]
  },
  {
    name: 'uk',
    biome: 'europe',
    pts: [[-6, 50], [2, 51], [1, 55], [-3, 58], [-6, 57], [-7, 53]]
  },
  {
    name: 'africa',
    biome: 'africa',
    pts: [
      [-17, 15], [-16, 22], [-10, 31], [-4, 35], [10, 37], [20, 32], [32, 31],
      [38, 22], [44, 12], [51, 11], [46, 2], [40, -10], [36, -22], [28, -33],
      [18, -34], [14, -22], [11, -6], [8, 4], [-2, 5], [-12, 8]
    ]
  },
  {
    name: 'madagascar',
    biome: 'africa',
    pts: [[44, -25], [47, -25], [50, -15], [48, -12], [44, -18]]
  },
  {
    name: 'asia',
    biome: 'asia',
    pts: [
      [28, 41], [35, 37], [46, 30], [56, 22], [60, 25], [68, 24], [74, 14], [77, 8],
      [84, 18], [92, 22], [99, 14], [103, 2], [108, 12], [110, 22], [122, 26], [122, 34],
      [129, 36], [134, 44], [142, 54], [160, 62], [176, 66], [170, 72], [140, 73], [108, 75],
      [78, 72], [52, 68], [42, 60], [40, 48], [32, 46]
    ]
  },
  {
    name: 'japan',
    biome: 'asia',
    pts: [[130, 31], [134, 34], [140, 36], [142, 41], [144, 44], [139, 41], [135, 36], [130, 33]]
  },
  {
    name: 'indonesia',
    biome: 'asia',
    pts: [[96, 4], [105, -6], [118, -8], [126, -6], [122, 0], [108, 2], [98, 5]]
  },
  {
    name: 'australia',
    biome: 'aus',
    pts: [
      [114, -22], [122, -16], [132, -12], [142, -11], [149, -20], [153, -28],
      [150, -37], [140, -38], [130, -32], [115, -34], [113, -26]
    ]
  },
  {
    name: 'newzealand',
    biome: 'aus',
    pts: [[167, -46], [172, -42], [178, -37], [175, -35], [171, -40], [166, -45]]
  },
  {
    name: 'antarctica',
    biome: 'ice',
    pts: [
      [-180, -76], [-140, -73], [-90, -72], [-56, -65], [-30, -72], [10, -70],
      [55, -68], [100, -68], [145, -70], [180, -74], [180, -90], [-180, -90]
    ]
  }
];

function drawContinentPath(ctx: CanvasRenderingContext2D, pts: [number, number][], w: number, h: number): void {
  if (pts.length === 0) return;
  ctx.beginPath();
  const [fx, fy] = lonLatToXY(pts[0][0], pts[0][1], w, h);
  ctx.moveTo(fx, fy);
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = lonLatToXY(pts[i][0], pts[i][1], w, h);
    const [px, py] = lonLatToXY(pts[i - 1][0], pts[i - 1][1], w, h);
    ctx.quadraticCurveTo(px, py, (px + x) * 0.5, (py + y) * 0.5);
  }
  ctx.closePath();
}

/** Generate high-detail procedural Earth albedo, ocean mask, night city lights, and swirling clouds. */
function createPrettyEarthMaps(isSoftwareGl: boolean): {
  albedo: THREE.CanvasTexture;
  oceanMask: THREE.CanvasTexture;
  nightLights: THREE.CanvasTexture;
  clouds: THREE.CanvasTexture;
} {
  const w = isSoftwareGl ? 512 : 1024;
  const h = isSoftwareGl ? 256 : 512;
  const rand = mulberry32(2026);

  // 1. Albedo + Ocean Mask
  const aCanvas = document.createElement('canvas');
  aCanvas.width = w;
  aCanvas.height = h;
  const aCtx = aCanvas.getContext('2d')!;

  const mCanvas = document.createElement('canvas');
  mCanvas.width = w;
  mCanvas.height = h;
  const mCtx = mCanvas.getContext('2d')!;

  const oceanGrad = aCtx.createLinearGradient(0, 0, 0, h);
  oceanGrad.addColorStop(0.0, '#104970');
  oceanGrad.addColorStop(0.22, '#09436e');
  oceanGrad.addColorStop(0.5, '#075882');
  oceanGrad.addColorStop(0.78, '#083f69');
  oceanGrad.addColorStop(1.0, '#0f3f66');
  aCtx.fillStyle = oceanGrad;
  aCtx.fillRect(0, 0, w, h);

  // Subtle bathymetric teal swirls in the oceans
  for (let i = 0; i < 45; i++) {
    const cx = rand() * w;
    const cy = h * (0.14 + rand() * 0.72);
    const r = (18 + rand() * 48) * (w / 512);
    const g = aCtx.createRadialGradient(cx, cy, 1, cx, cy, r);
    g.addColorStop(0, 'rgba(34, 211, 238, 0.14)');
    g.addColorStop(1, 'rgba(7, 59, 86, 0)');
    aCtx.fillStyle = g;
    aCtx.beginPath();
    aCtx.arc(cx, cy, r, 0, Math.PI * 2);
    aCtx.fill();
  }

  // White = ocean (for glossy sunlight glint), Black = land (matte)
  mCtx.fillStyle = '#ffffff';
  mCtx.fillRect(0, 0, w, h);

  for (const c of WORLD_CONTINENTS) {
    // Shallow glowing turquoise continental shelf halo
    drawContinentPath(aCtx, c.pts, w, h);
    aCtx.save();
    aCtx.strokeStyle = c.biome === 'ice' ? 'rgba(186,230,253,0.45)' : 'rgba(56, 189, 248, 0.42)';
    aCtx.lineWidth = (c.biome === 'ice' ? 4 : 7) * (w / 512);
    aCtx.lineJoin = 'round';
    aCtx.stroke();
    aCtx.restore();

    // Base continent biome gradient
    drawContinentPath(aCtx, c.pts, w, h);
    const grad = aCtx.createLinearGradient(0, h * 0.1, 0, h * 0.9);
    if (c.biome === 'ice') {
      grad.addColorStop(0, '#eef7fc');
      grad.addColorStop(1, '#cbe4f5');
    } else if (c.biome === 'africa' || c.biome === 'aus') {
      grad.addColorStop(0, '#c8a96e');
      grad.addColorStop(0.4, '#248f5a');
      grad.addColorStop(0.75, '#b89452');
      grad.addColorStop(1, '#3b8c58');
    } else if (c.biome === 'south') {
      grad.addColorStop(0, '#10995c');
      grad.addColorStop(0.45, '#198754');
      grad.addColorStop(0.82, '#5a9454');
      grad.addColorStop(1, '#8fb0a4');
    } else if (c.biome === 'asia') {
      grad.addColorStop(0, '#5a8f6a');
      grad.addColorStop(0.35, '#2b8a5c');
      grad.addColorStop(0.65, '#c2a367');
      grad.addColorStop(1, '#189660');
    } else {
      grad.addColorStop(0, '#7baea0');
      grad.addColorStop(0.35, '#2f9660');
      grad.addColorStop(0.75, '#207a52');
      grad.addColorStop(1, '#79a867');
    }
    aCtx.fillStyle = grad;
    aCtx.fill();

    // Clip to add painterly biome texture (rainforests, warm highlands, desert glow)
    aCtx.save();
    drawContinentPath(aCtx, c.pts, w, h);
    aCtx.clip();
    for (let j = 0; j < 26; j++) {
      const px = rand() * w;
      const py = rand() * h;
      const pr = (8 + rand() * 24) * (w / 512);
      const pg = aCtx.createRadialGradient(px, py, 1, px, py, pr);
      if (c.biome === 'ice') {
        pg.addColorStop(0, 'rgba(255,255,255,0.45)');
      } else if (j % 3 === 0) {
        pg.addColorStop(0, 'rgba(214, 182, 114, 0.35)');
      } else if (j % 3 === 1) {
        pg.addColorStop(0, 'rgba(16, 185, 129, 0.38)');
      } else {
        pg.addColorStop(0, 'rgba(6, 95, 70, 0.32)');
      }
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      aCtx.fillStyle = pg;
      aCtx.beginPath();
      aCtx.arc(px, py, pr, 0, Math.PI * 2);
      aCtx.fill();
    }
    aCtx.restore();

    // Mark land as non-reflective in oceanMask
    drawContinentPath(mCtx, c.pts, w, h);
    mCtx.fillStyle = '#000000';
    mCtx.fill();
  }

  // 2. Warm golden night-side city lights
  const nCanvas = document.createElement('canvas');
  nCanvas.width = w;
  nCanvas.height = h;
  const nCtx = nCanvas.getContext('2d')!;
  nCtx.fillStyle = '#000000';
  nCtx.fillRect(0, 0, w, h);

  const cityHubs: [number, number, number][] = [
    [-74, 41, 14], [-88, 41, 10], [-118, 34, 12], [-96, 32, 9],
    [-46, -23, 10], [-58, -34, 8], [0, 51, 12], [8, 49, 14],
    [14, 42, 10], [31, 30, 12], [3, 7, 7], [28, -26, 7],
    [72, 19, 14], [77, 28, 15], [88, 22, 12], [114, 22, 16],
    [121, 31, 15], [116, 40, 14], [139, 36, 14], [103, 1, 8],
    [151, -33, 8]
  ];
  for (const [lon, lat, spread] of cityHubs) {
    const [hx, hy] = lonLatToXY(lon, lat, w, h);
    const s = spread * (w / 512);
    const glow = nCtx.createRadialGradient(hx, hy, 0.5, hx, hy, s);
    glow.addColorStop(0, 'rgba(255, 214, 130, 0.95)');
    glow.addColorStop(0.45, 'rgba(251, 172, 74, 0.42)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    nCtx.fillStyle = glow;
    nCtx.beginPath();
    nCtx.arc(hx, hy, s, 0, Math.PI * 2);
    nCtx.fill();

    for (let k = 0; k < 14; k++) {
      const dx = (rand() - 0.5) * s * 2.1;
      const dy = (rand() - 0.5) * s * 1.6;
      const dr = (0.7 + rand() * 1.6) * (w / 512);
      nCtx.fillStyle = k % 3 === 0 ? '#fef3c7' : '#fbbf24';
      nCtx.beginPath();
      nCtx.arc(hx + dx, hy + dy, dr, 0, Math.PI * 2);
      nCtx.fill();
    }
  }

  // 3. Delicate organic wispy cloud clusters (avoiding heavy horizontal streaks)
  const cCanvas = document.createElement('canvas');
  cCanvas.width = w;
  cCanvas.height = h;
  const cCtx = cCanvas.getContext('2d')!;
  cCtx.clearRect(0, 0, w, h);
  for (let i = 0; i < 140; i++) {
    const cx = rand() * w;
    const cy = h * (0.08 + rand() * 0.84);
    const rx = (10 + rand() * 28) * (w / 512);
    const ry = (5 + rand() * 14) * (h / 256);
    cCtx.save();
    cCtx.translate(cx, cy);
    cCtx.rotate((rand() - 0.5) * 1.1);
    const cg = cCtx.createRadialGradient(0, 0, 1, 0, 0, rx);
    cg.addColorStop(0, `rgba(255,255,255,${0.2 + rand() * 0.24})`);
    cg.addColorStop(0.55, `rgba(224,242,254,${0.08 + rand() * 0.1})`);
    cg.addColorStop(1, 'rgba(255,255,255,0)');
    cCtx.scale(1, ry / rx);
    cCtx.fillStyle = cg;
    cCtx.beginPath();
    cCtx.arc(0, 0, rx, 0, Math.PI * 2);
    cCtx.fill();
    cCtx.restore();
  }

  const finalize = (cv: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  };

  return {
    albedo: finalize(aCanvas, true),
    oceanMask: finalize(mCanvas, false),
    nightLights: finalize(nCanvas, true),
    clouds: finalize(cCanvas, true)
  };
}

/** Generate a soft stylized Earth texture for secondary globe scenes (climate/geography). */
function createEarthTexture(): THREE.CanvasTexture {
  return createPrettyEarthMaps(true).albedo;
}

/** Add balanced warm/cool 3-point lighting rig (<= 1 shadow caster). */
function addStudioLights(
  group: THREE.Group,
  keyColor: number,
  keyIntensity: number,
  skyColor: number,
  groundColor: number,
  rimColor: number,
  isSoftwareGl: boolean
): void {
  const hemi = new THREE.HemisphereLight(skyColor, groundColor, 1.15);
  group.add(hemi);

  const key = new THREE.DirectionalLight(keyColor, keyIntensity);
  key.position.set(7, 10, 6);
  if (!isSoftwareGl) {
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 35;
    key.shadow.camera.left = -10;
    key.shadow.camera.right = 10;
    key.shadow.camera.top = 10;
    key.shadow.camera.bottom = -10;
    key.shadow.bias = -0.0005;
  }
  group.add(key);

  const rim = new THREE.DirectionalLight(rimColor, 1.1);
  rim.position.set(-7, 4, -8);
  group.add(rim);
}

/** Build reusable crisp glossy soap/glass rising bubbles using a Fresnel ShaderMaterial. */
function createRisingBubbles(
  count: number,
  spreadX: number,
  spreadY: number,
  spreadZ: number,
  tintHex: number,
  isSoftwareGl: boolean,
  seed = 101
): {
  mesh: THREE.InstancedMesh;
  update: (elapsed: number) => void;
} {
  const rand = mulberry32(seed);
  const geo = new THREE.SphereGeometry(0.18, isSoftwareGl ? 14 : 22, isSoftwareGl ? 12 : 18);
  const tint = new THREE.Color(tintHex);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: tint },
      uLightDir: { value: new THREE.Vector3(0.55, 0.72, 0.42).normalize() }
    },
    vertexShader: `
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform vec3 uLightDir;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 N = normalize(vNormalView);
        vec3 V = normalize(vViewPos);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.6);
        vec3 H = normalize(uLightDir + V);
        float spec = pow(clamp(dot(N, H), 0.0, 1.0), 42.0);
        float spec2 = pow(clamp(dot(N, normalize(vec3(-0.6, -0.5, 0.5) + V)), 0.0, 1.0), 16.0);
        vec3 col = mix(uColor * 0.4, vec3(0.78, 0.98, 1.0), fresnel);
        col += vec3(1.0) * spec * 1.15 + uColor * spec2 * 0.45;
        float alpha = clamp(0.08 + fresnel * 0.82 + spec * 0.95, 0.0, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false
  });

  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;

  const data = Array.from({ length: count }, () => ({
    x: (rand() - 0.5) * spreadX,
    y: (rand() - 0.5) * spreadY,
    z: (rand() - 0.5) * spreadZ,
    r: 0.35 + rand() * 1.55,
    speed: 0.35 + rand() * 0.75,
    phase: rand() * Math.PI * 2,
    drift: 0.14 + rand() * 0.32
  }));

  const update = (elapsed: number) => {
    for (let i = 0; i < count; i++) {
      const b = data[i];
      const yRange = spreadY;
      const yPos = ((((b.y + spreadY * 0.5 + elapsed * b.speed) % yRange) + yRange) % yRange) - spreadY * 0.5;
      _dummy.position.set(
        b.x + Math.sin(elapsed * 0.8 + b.phase) * b.drift,
        yPos,
        b.z + Math.cos(elapsed * 0.65 + b.phase) * b.drift * 0.6
      );
      const pulse = 1 + Math.sin(elapsed * 2.1 + b.phase) * 0.06;
      _dummy.scale.setScalar(b.r * pulse);
      _dummy.rotation.set(0, 0, 0);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  update(0);
  return { mesh, update };
}

/** Add a soft luminous radial glow backdrop plane for atmospheric depth. */
function createGlowBackdrop(
  x: number,
  y: number,
  z: number,
  size: number,
  centerRgba: string,
  midRgba: string
): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
    grad.addColorStop(0, centerRgba);
    grad.addColorStop(0.42, midRgba);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false })
  );
  mesh.position.set(x, y, z);
  return mesh;
}

/** Build a soft organic particle field (spores, dust, energy motes). */
function createParticleField(
  count: number,
  spreadX: number,
  spreadY: number,
  spreadZ: number,
  colorHex: number,
  size: number,
  seed = 77
): { points: THREE.Points; update: (elapsed: number) => void } {
  const rand = mulberry32(seed);
  const positions = new Float32Array(count * 3);
  const base = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const x = (rand() - 0.5) * spreadX;
    const y = (rand() - 0.5) * spreadY;
    const z = (rand() - 0.5) * spreadZ;
    positions[i * 3] = base[i * 3] = x;
    positions[i * 3 + 1] = base[i * 3 + 1] = y;
    positions[i * 3 + 2] = base[i * 3 + 2] = z;
    phases[i] = rand() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const tex = createGlowTexture('#ffffff');
  const mat = new THREE.PointsMaterial({
    color: colorHex,
    size,
    map: tex,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const points = new THREE.Points(geo, mat);

  const update = (elapsed: number) => {
    const attr = geo.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const ph = phases[i];
      arr[i * 3] = base[i * 3] + Math.sin(elapsed * 0.45 + ph) * 0.25;
      arr[i * 3 + 1] = base[i * 3 + 1] + Math.cos(elapsed * 0.55 + ph * 1.3) * 0.22;
      arr[i * 3 + 2] = base[i * 3 + 2] + Math.sin(elapsed * 0.35 + ph * 0.7) * 0.18;
    }
    attr.needsUpdate = true;
  };
  return { points, update };
}

/** Dispose all geometries, materials, and textures attached to a group. */
function disposeGroup(group: THREE.Group): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh | THREE.Points | THREE.Line;
    if (mesh.geometry) geometries.add(mesh.geometry);
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        materials.add(m);
        const std = m as THREE.MeshStandardMaterial & { map?: THREE.Texture };
        if (std.map) textures.add(std.map);
        if (std.bumpMap) textures.add(std.bumpMap);
        if (std.normalMap) textures.add(std.normalMap);
        if (std.roughnessMap) textures.add(std.roughnessMap);
      }
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
}

/** Main factory: creates the tailored 3D animated scene for any IKOSA element. */
export function buildElementScene(
  sceneId: ElementSceneId,
  scene: THREE.Scene,
  isSoftwareGl: boolean
): SceneInstance {
  const root = new THREE.Group();
  scene.add(root);

  let cameraPosition = new THREE.Vector3(0, 1.2, 8.2);
  let cameraTarget = new THREE.Vector3(0, 0, 0);
  let backgroundHex = 0x022938;
  let fogHex = 0x022938;
  let fogDensity = 0.045;
  let onUpdate: (elapsed: number, dt: number, px: number, py: number) => void = () => {};

  switch (sceneId) {
    /* 1. HOMEPAGE HERO: Pretty Animated Earth with Atmosphere Halo, Clouds, City Lights & Stars */
    case 'earth-home': {
      backgroundHex = 0x020b18;
      fogHex = 0x020b18;
      fogDensity = 0.012;
      cameraPosition.set(-0.35, 0.38, 8.6);
      cameraTarget.set(0.35, 0.0, 0);

      // Soft cosmic nebula backdrop glows behind Earth
      root.add(createGlowBackdrop(1.35, 0.35, -7.8, 22, 'rgba(14, 165, 233, 0.36)', 'rgba(8, 51, 92, 0.16)'));
      root.add(createGlowBackdrop(-3.4, -1.6, -8.8, 18, 'rgba(20, 184, 166, 0.16)', 'rgba(2, 20, 44, 0.05)'));

      // Multi-layered twinkling cosmic starfield
      const starFieldFar = createParticleField(isSoftwareGl ? 220 : 420, 34, 24, 16, 0xe0f2fe, 0.095, 901);
      starFieldFar.points.position.z = -6;
      root.add(starFieldFar.points);
      const starFieldWarm = createParticleField(isSoftwareGl ? 80 : 150, 30, 20, 12, 0xfef3c7, 0.12, 902);
      starFieldWarm.points.position.z = -4.5;
      root.add(starFieldWarm.points);

      const earthGroup = new THREE.Group();
      earthGroup.position.set(1.25, 0.0, 0);
      earthGroup.rotation.z = 0.22; // Realistic ~23° axial tilt
      root.add(earthGroup);

      const maps = createPrettyEarthMaps(isSoftwareGl);
      const sunDir = new THREE.Vector3(0.58, 0.36, 0.72).normalize();

      // Custom day/night Earth shader with specular ocean glints, twilight terminator & golden city lights
      const earthMat = new THREE.ShaderMaterial({
        uniforms: {
          uAlbedo: { value: maps.albedo },
          uOceanMask: { value: maps.oceanMask },
          uNightLights: { value: maps.nightLights },
          uSunDir: { value: sunDir }
        },
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vWorldNormal;
          varying vec3 vWorldPos;
          void main() {
            vUv = uv;
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vWorldPos = worldPos.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: `
          uniform sampler2D uAlbedo;
          uniform sampler2D uOceanMask;
          uniform sampler2D uNightLights;
          uniform vec3 uSunDir;
          varying vec2 vUv;
          varying vec3 vWorldNormal;
          varying vec3 vWorldPos;
          void main() {
            vec3 N = normalize(vWorldNormal);
            vec3 V = normalize(cameraPosition - vWorldPos);
            vec3 L = normalize(uSunDir);

            vec3 albedo = texture2D(uAlbedo, vUv).rgb;
            float ocean = texture2D(uOceanMask, vUv).r;
            vec3 lights = texture2D(uNightLights, vUv).rgb;

            float ndotl = dot(N, L);
            float dayFactor = smoothstep(-0.34, 0.26, ndotl);
            float nightFactor = 1.0 - smoothstep(-0.38, 0.06, ndotl);

            // Soft ocean sun glint
            vec3 H = normalize(L + V);
            float spec = pow(max(dot(N, H), 0.0), 36.0) * ocean * max(ndotl, 0.0);

            // Subtle warm-cyan twilight terminator band
            float twilight = exp(-pow((ndotl + 0.04) * 5.8, 2.0));
            vec3 twilightColor = vec3(0.22, 0.72, 1.0) * twilight * 0.24;

            // Inner atmospheric Fresnel scatter (hugging the planet rim softly)
            float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
            vec3 atmoRim = vec3(0.32, 0.82, 1.0) * fresnel * (0.42 + 0.58 * dayFactor) * 0.92;

            vec3 dayCol = albedo * (0.42 + 0.98 * max(ndotl, 0.0)) + vec3(0.84, 0.96, 1.0) * spec * 0.55;
            vec3 nightCol = albedo * 0.16 + lights * 1.4 * nightFactor;

            vec3 finalCol = mix(nightCol, dayCol, dayFactor) + twilightColor + atmoRim;
            gl_FragColor = vec4(finalCol, 1.0);
          }
        `
      });

      const earthMesh = new THREE.Mesh(
        new THREE.SphereGeometry(2.1, isSoftwareGl ? 36 : 64, isSoftwareGl ? 28 : 48),
        earthMat
      );
      earthGroup.add(earthMesh);

      // Soft wispy cloud sphere rotating slightly faster than the surface
      const cloudMat = new THREE.MeshBasicMaterial({
        map: maps.clouds,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
      });
      const cloudMesh = new THREE.Mesh(
        new THREE.SphereGeometry(2.15, isSoftwareGl ? 32 : 56, isSoftwareGl ? 24 : 40),
        cloudMat
      );
      earthGroup.add(cloudMesh);

      // Silky BackSide atmospheric glow (0.0 exactly at outer sphere edge — zero hard ring cutout!)
      const haloMat = new THREE.ShaderMaterial({
        uniforms: {
          uSunDir: { value: sunDir }
        },
        vertexShader: `
          varying vec3 vNormalWorld;
          varying vec3 vViewDir;
          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vNormalWorld = normalize(mat3(modelMatrix) * normal);
            vViewDir = normalize(cameraPosition - worldPos.xyz);
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: `
          uniform vec3 uSunDir;
          varying vec3 vNormalWorld;
          varying vec3 vViewDir;
          void main() {
            // On BackSide, dot(N, V) is 0 at the outer silhouette and -1 behind Earth's center.
            float inward = clamp(-dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0, 1.0);
            float glow = pow(inward, 3.6);
            float sunSide = 0.58 + 0.42 * clamp(dot(normalize(vNormalWorld), -uSunDir), -0.25, 1.0);
            vec3 glowCol = mix(vec3(0.06, 0.52, 0.96), vec3(0.42, 0.92, 1.0), glow);
            gl_FragColor = vec4(glowCol * glow * sunSide * 1.15, glow * 0.85);
          }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false
      });
      const haloMesh = new THREE.Mesh(
        new THREE.SphereGeometry(2.72, isSoftwareGl ? 28 : 48, isSoftwareGl ? 22 : 36),
        haloMat
      );
      earthGroup.add(haloMesh);

      // Delicate tilted orbital arcs & gliding tiny luminous beacons
      const orbitDefs = [
        { rx: 0.48, ry: 0.2, rz: 0.35, r: 2.68, color: 0x38bdf8, speed: 0.52 },
        { rx: -0.62, ry: 0.8, rz: -0.2, r: 2.95, color: 0x5eead4, speed: -0.38 },
        { rx: 1.05, ry: -0.3, rz: 0.12, r: 3.18, color: 0xfde68a, speed: 0.29 }
      ];
      const satGroups: { orb: THREE.Mesh; radius: number; speed: number; phase: number; parent: THREE.Group }[] = [];
      orbitDefs.forEach((od, i) => {
        const ringGroup = new THREE.Group();
        ringGroup.rotation.set(od.rx, od.ry, od.rz);
        earthGroup.add(ringGroup);

        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(od.r, 0.01, 6, 96),
          new THREE.MeshBasicMaterial({ color: od.color, transparent: true, opacity: 0.24 })
        );
        ring.rotation.x = Math.PI / 2;
        ringGroup.add(ring);

        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 12, 10),
          new THREE.MeshBasicMaterial({ color: od.color })
        );
        ringGroup.add(orb);
        satGroups.push({ orb, radius: od.r, speed: od.speed, phase: i * 2.1, parent: ringGroup });
      });

      onUpdate = (elapsed, _dt, px, py) => {
        // Negative offset frames Africa, Europe, Atlantic, and South America vibrantly right on first paint
        earthMesh.rotation.y = elapsed * 0.09 - 1.35;
        cloudMesh.rotation.y = elapsed * 0.12 - 0.85;
        earthGroup.rotation.y = px * 0.2;
        earthGroup.rotation.x = py * 0.1;
        earthGroup.position.y = Math.sin(elapsed * 0.45) * 0.05;

        for (const s of satGroups) {
          const ang = elapsed * s.speed + s.phase;
          s.orb.position.set(Math.cos(ang) * s.radius, 0, Math.sin(ang) * s.radius);
        }
        starFieldFar.update(elapsed * 0.15);
        starFieldWarm.update(elapsed * 0.2);
      };
      break;
    }

    /* 2. WATER INTELLIGENCE: Full Swirling Teal Ink Plume, Glossy Glass Bubbles & Shimmering Waves */
    case 'water': {
      backgroundHex = 0x024452;
      fogHex = 0x023846;
      fogDensity = 0.032;
      cameraPosition.set(-0.4, 0.35, 8.2);
      cameraTarget.set(0.35, 0.0, 0);

      addStudioLights(root, 0x99f6e4, 2.4, 0x2dd4bf, 0x022c2b, 0x06b6d4, isSoftwareGl);

      // Luminous turquoise ocean glow directly behind the ink plume (transferred from the hero)
      root.add(createGlowBackdrop(0.8, 1.3, -4.5, 22, 'rgba(20, 224, 200, 0.65)', 'rgba(6, 148, 136, 0.26)'));
      root.add(createGlowBackdrop(-3.5, -1.8, -5.2, 18, 'rgba(2, 108, 138, 0.38)', 'rgba(2, 60, 82, 0.09)'));

      // Sculptural swirling liquid-ink plume (right-center, lush glowing aqua-teal)
      const plumeGroup = new THREE.Group();
      plumeGroup.position.set(1.15, 0.1, -0.35);
      root.add(plumeGroup);

      const plumeMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColorDeep: { value: new THREE.Color('#024e59') },
          uColorMid: { value: new THREE.Color('#0cb8a6') },
          uColorBright: { value: new THREE.Color('#5efce8') }
        },
        vertexShader: `
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          varying float vNoise;
          void main() {
            vec3 p = position;
            float n1 = sin(p.y * 2.1 + uTime * 0.85) * cos(p.x * 2.6 - uTime * 0.6);
            float n2 = sin(p.z * 3.8 + p.y * 3.4 - uTime * 1.15) * cos(p.x * 4.2 + uTime * 0.7);
            float billow = n1 * 0.3 + n2 * 0.18;
            float curl = sin(p.y * 1.3 + uTime * 0.75) * 0.22;
            p += normal * billow;
            p.x += curl;
            p.z += cos(p.y * 1.15 - uTime * 0.65) * 0.16;
            vNoise = clamp(0.5 + n1 * 0.38 + n2 * 0.32, 0.0, 1.0);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vViewPos = -mv.xyz;
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform vec3 uColorDeep;
          uniform vec3 uColorMid;
          uniform vec3 uColorBright;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          varying float vNoise;
          void main() {
            vec3 V = normalize(vViewPos);
            vec3 N = normalize(vNormal);
            float ndotv = abs(dot(N, V));
            float fresnel = pow(1.0 - ndotv, 1.85);
            vec3 col = mix(uColorDeep, uColorMid, vNoise);
            col = mix(col, uColorBright, clamp(fresnel * 0.72 + vNoise * 0.28, 0.0, 1.0));
            float alpha = clamp(0.45 + vNoise * 0.42 + fresnel * 0.3, 0.0, 0.94);
            gl_FragColor = vec4(col, alpha);
          }
        `,
        transparent: true,
        depthWrite: true
      });

      const plumeDefs = [
        { y: -2.4, r: 0.72, sx: 0.98, sy: 1.25, sz: 0.88 },
        { y: -1.3, r: 1.06, sx: 1.08, sy: 1.15, sz: 0.92 },
        { y: -0.15, r: 1.32, sx: 1.18, sy: 1.12, sz: 1.02 },
        { y: 1.0, r: 1.18, sx: 1.16, sy: 1.2, sz: 0.9 },
        { y: 2.15, r: 0.92, sx: 1.02, sy: 1.25, sz: 0.86 },
        { y: 3.15, r: 0.65, sx: 0.92, sy: 1.35, sz: 0.78 },
        { x: -0.68, y: 0.35, r: 0.7, sx: 1.0, sy: 1.15, sz: 0.85 },
        { x: 0.75, y: 1.35, r: 0.65, sx: 1.05, sy: 1.2, sz: 0.82 }
      ];
      const lobeDetail = isSoftwareGl ? 3 : 4;
      const lobeMeshes: THREE.Mesh[] = [];
      for (const d of plumeDefs) {
        const m = new THREE.Mesh(new THREE.IcosahedronGeometry(d.r, lobeDetail), plumeMat);
        m.position.set(d.x ?? 0, d.y, 0);
        m.scale.set(d.sx, d.sy, d.sz);
        plumeGroup.add(m);
        lobeMeshes.push(m);
      }

      // Fine delicate glowing aqua filament wisps
      for (let i = 0; i < 4; i++) {
        const pts: THREE.Vector3[] = [];
        for (let t = 0; t <= 32; t++) {
          const u = t / 32;
          const ang = u * Math.PI * 3.2 + (i * Math.PI * 2) / 4;
          const rad = 0.75 + Math.sin(u * Math.PI) * 1.15;
          pts.push(new THREE.Vector3(Math.cos(ang) * rad, (u - 0.5) * 6.8, Math.sin(ang) * rad * 0.65));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        plumeGroup.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(curve, 64, 0.018, 6, false),
            new THREE.MeshBasicMaterial({
              color: 0x7efce8,
              transparent: true,
              opacity: 0.38
            })
          )
        );
      }

      // Subtle rippling water surface far beneath the plume
      const wSeg = isSoftwareGl ? 28 : 42;
      const waterGeo = new THREE.PlaneGeometry(28, 18, wSeg, wSeg);
      waterGeo.rotateX(-Math.PI / 2);
      const waterPos = waterGeo.getAttribute('position') as THREE.BufferAttribute;
      const baseWaterXZ = new Float32Array(waterPos.count * 2);
      for (let i = 0; i < waterPos.count; i++) {
        baseWaterXZ[i * 2] = waterPos.getX(i);
        baseWaterXZ[i * 2 + 1] = waterPos.getZ(i);
      }
      const oceanFloor = new THREE.Mesh(
        waterGeo,
        new THREE.MeshStandardMaterial({
          color: 0x056b7e,
          emissive: 0x033c4f,
          emissiveIntensity: 0.65,
          roughness: 0.2,
          metalness: 0.25,
          envMapIntensity: 0.4,
          transparent: true,
          opacity: 0.55
        })
      );
      oceanFloor.position.y = -3.35;
      root.add(oceanFloor);

      const bubbles = createRisingBubbles(isSoftwareGl ? 38 : 64, 14, 10.5, 6, 0x5eead4, isSoftwareGl, 19);
      root.add(bubbles.mesh);

      const dust = createParticleField(160, 15, 9.5, 7, 0x99f6e4, 0.11, 23);
      root.add(dust.points);

      onUpdate = (elapsed, _dt, px, py) => {
        plumeMat.uniforms.uTime.value = elapsed;
        plumeGroup.rotation.y = elapsed * 0.14 + px * 0.25;
        plumeGroup.rotation.x = py * 0.1;
        lobeMeshes.forEach((m, i) => {
          m.rotation.y = elapsed * (0.16 + i * 0.025);
          m.position.x = (plumeDefs[i].x ?? 0) + Math.sin(elapsed * 0.65 + i * 0.9) * 0.14;
        });
        for (let i = 0; i < waterPos.count; i++) {
          const x = baseWaterXZ[i * 2];
          const z = baseWaterXZ[i * 2 + 1];
          waterPos.setY(
            i,
            Math.sin(x * 0.6 + elapsed * 1.25) * 0.22 +
              Math.cos(z * 0.68 - elapsed * 1.05) * 0.18
          );
        }
        waterPos.needsUpdate = true;
        waterGeo.computeVertexNormals();
        bubbles.update(elapsed);
        dust.update(elapsed);
      };
      break;
    }

    /* 3. FOREST: Deep Misty Living Swaying Forest Clearing + Warm Sun Glow + Fireflies */
    case 'forest': {
      backgroundHex = 0x05241b;
      fogHex = 0x062d22;
      fogDensity = 0.06;
      cameraPosition.set(0, 2.4, 9.6);
      cameraTarget.set(0.6, 1.0, 0);

      addStudioLights(root, 0xfef08a, 1.9, 0x10b981, 0x031a12, 0x34d399, isSoftwareGl);
      root.add(createGlowBackdrop(1.6, 2.4, -6.5, 18, 'rgba(74, 222, 128, 0.32)', 'rgba(16, 185, 129, 0.12)'));

      const gGeo = new THREE.PlaneGeometry(36, 30, 32, 26);
      gGeo.rotateX(-Math.PI / 2);
      const gPos = gGeo.getAttribute('position') as THREE.BufferAttribute;
      const heightAt = (x: number, z: number) =>
        Math.sin(x * 0.25) * 0.35 + Math.cos(z * 0.28) * 0.3 - Math.exp(-(x * x + z * z) * 0.04) * 0.35;
      for (let i = 0; i < gPos.count; i++) {
        gPos.setY(i, heightAt(gPos.getX(i), gPos.getZ(i)));
      }
      gGeo.computeVertexNormals();
      const ground = new THREE.Mesh(
        gGeo,
        new THREE.MeshStandardMaterial({ color: 0x0a3024, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.25 })
      );
      ground.position.y = -1.6;
      ground.receiveShadow = !isSoftwareGl;
      root.add(ground);

      // Deeper, richer emerald-pine foliage with low envMapIntensity so cones look lush, not chalky
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.95, metalness: 0.0, envMapIntensity: 0.2 });
      const leafColors = [0x094d34, 0x0c6343, 0x107a52, 0x158f61];
      const leafMats = leafColors.map(
        (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, metalness: 0.02, envMapIntensity: 0.25 })
      );

      const rand = mulberry32(905);
      const trees: { group: THREE.Group; phase: number; sway: number }[] = [];
      const treeCoords: [number, number, number][] = [];

      for (let i = 0; i < 28; i++) {
        const angle = (i / 28) * Math.PI * 2 + (rand() - 0.5) * 0.25;
        const dist = 3.2 + rand() * 6.0;
        const tx = Math.cos(angle) * dist * 1.4 + 1.0;
        const tz = Math.sin(angle) * dist - 1.4;
        if (tz > 4.2 && Math.abs(tx) < 3.6) continue;
        treeCoords.push([tx, tz, 0.78 + rand() * 0.72]);
      }
      treeCoords.push([2.5, -0.8, 1.32], [4.1, 0.4, 1.12], [-0.4, -2.4, 1.18]);

      for (const [tx, tz, sc] of treeCoords) {
        const tGroup = new THREE.Group();
        tGroup.position.set(tx, -1.6 + heightAt(tx, tz), tz);
        tGroup.scale.setScalar(sc);

        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 2.3, 8), trunkMat);
        trunk.position.y = 1.15;
        trunk.castShadow = !isSoftwareGl;
        tGroup.add(trunk);

        const flare = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.45, 7), trunkMat);
        flare.position.y = 0.22;
        tGroup.add(flare);

        for (let tier = 0; tier < 3; tier++) {
          const mat = leafMats[(tier + Math.floor(rand() * 2)) % leafMats.length];
          const cone = new THREE.Mesh(
            new THREE.ConeGeometry(1.12 - tier * 0.26, 1.55 - tier * 0.2, 8),
            mat
          );
          cone.position.y = 2.0 + tier * 0.9;
          cone.rotation.y = rand() * Math.PI;
          cone.castShadow = !isSoftwareGl;
          tGroup.add(cone);
        }

        root.add(tGroup);
        trees.push({ group: tGroup, phase: rand() * Math.PI * 2, sway: 0.025 + rand() * 0.022 });
      }

      const rockMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.95, metalness: 0.04, envMapIntensity: 0.2 });
      for (let i = 0; i < 8; i++) {
        const rx = -3.5 + rand() * 9.5;
        const rz = -3 + rand() * 6;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 + rand() * 0.35, 0), rockMat);
        rock.position.set(rx, -1.52 + heightAt(rx, rz), rz);
        rock.scale.set(1.2, 0.65, 1.0);
        rock.rotation.set(rand(), rand(), rand());
        root.add(rock);
      }

      const spores = createParticleField(120, 14, 7, 10, 0xbef264, 0.16, 404);
      root.add(spores.points);

      onUpdate = (elapsed, _dt, px) => {
        for (const t of trees) {
          t.group.rotation.z = Math.sin(elapsed * 0.9 + t.phase) * t.sway;
          t.group.rotation.x = Math.cos(elapsed * 0.65 + t.phase) * t.sway * 0.6;
        }
        root.rotation.y = px * 0.08;
        spores.update(elapsed);
      };
      break;
    }

    /* 4. CLIMATE: Atmosphere Globe + Swirling Cloud Ribbons + Wind Streams */
    case 'climate': {
      backgroundHex = 0x052038;
      fogHex = 0x052038;
      fogDensity = 0.04;
      cameraPosition.set(-0.5, 1.0, 7.6);
      cameraTarget.set(0.9, 0, 0);
      addStudioLights(root, 0xfde68a, 2.5, 0x38bdf8, 0x0c243d, 0x22d3ee, isSoftwareGl);

      const globeGroup = new THREE.Group();
      globeGroup.position.set(1.5, 0, 0);
      root.add(globeGroup);

      const earthTex = createEarthTexture();
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(2.05, 40, 32),
        new THREE.MeshStandardMaterial({ map: earthTex, color: 0xffffff, roughness: 0.55, metalness: 0.08 })
      );
      globeGroup.add(core);

      const atmo = new THREE.Mesh(
        new THREE.SphereGeometry(2.26, 36, 28),
        new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: 0.24,
          depthWrite: false,
          roughness: 0.2
        })
      );
      globeGroup.add(atmo);

      const winds: THREE.Mesh[] = [];
      for (let i = 0; i < 6; i++) {
        const pts: THREE.Vector3[] = [];
        const lat = -0.8 + i * 0.32;
        const r = 2.42 + (i % 2) * 0.22;
        for (let t = 0; t <= 24; t++) {
          const ang = (t / 24) * Math.PI * 1.4;
          pts.push(
            new THREE.Vector3(
              Math.cos(ang) * Math.cos(lat) * r,
              Math.sin(lat) * r + Math.sin(ang * 3) * 0.08,
              Math.sin(ang) * Math.cos(lat) * r
            )
          );
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const w = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 48, 0.038, 6, false),
          new THREE.MeshBasicMaterial({
            color: i % 2 === 0 ? 0x7dd3fc : 0xfcd34d,
            transparent: true,
            opacity: 0.72
          })
        );
        w.rotation.y = i * 1.1;
        globeGroup.add(w);
        winds.push(w);
      }

      const motes = createParticleField(100, 12, 8, 7, 0xbae6fd, 0.11, 55);
      root.add(motes.points);

      onUpdate = (elapsed, _dt, px, py) => {
        core.rotation.y = elapsed * 0.16;
        globeGroup.rotation.y = px * 0.35;
        globeGroup.rotation.x = py * 0.18;
        winds.forEach((w, idx) => {
          w.rotation.y = idx * 1.1 + elapsed * (0.28 + idx * 0.05);
        });
        motes.update(elapsed);
      };
      break;
    }

    /* 5. WILDLIFE: Articulated Gliding Manta/Bird Silhouettes + Sea Spires */
    case 'wildlife': {
      backgroundHex = 0x042b36;
      fogHex = 0x042b36;
      fogDensity = 0.05;
      cameraPosition.set(0, 1.4, 8.6);
      cameraTarget.set(0.8, 0.1, 0);
      addStudioLights(root, 0x99f6e4, 2.2, 0x2dd4bf, 0x042f2e, 0x38bdf8, isSoftwareGl);

      // Sculpted reef/rock spires
      const spireMat = new THREE.MeshStandardMaterial({ color: 0x0f3d44, roughness: 0.88, metalness: 0.08 });
      const spirePositions = [
        [2.4, -2.5, -2.2, 1.1, 3.5],
        [4.2, -2.6, -0.5, 0.8, 2.8],
        [-0.8, -2.6, -3.5, 1.3, 4.1]
      ];
      for (const [x, y, z, r, h] of spirePositions) {
        const spire = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), spireMat);
        spire.position.set(x, y + h * 0.5, z);
        root.add(spire);
      }

      // Articulated flapping gliders
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: 0x5eead4,
        emissive: 0x0f766e,
        emissiveIntensity: 0.4,
        roughness: 0.25,
        metalness: 0.25,
        clearcoat: 0.8
      });
      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, 0.35);
      wingShape.quadraticCurveTo(0.85, 0.18, 1.25, -0.25);
      wingShape.quadraticCurveTo(0.55, -0.18, 0, -0.35);
      const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1 });
      wingGeo.rotateX(-Math.PI / 2);

      const gliders: { group: THREE.Group; left: THREE.Mesh; right: THREE.Mesh; phase: number; r: number; yOff: number; spd: number }[] = [];
      for (let i = 0; i < 6; i++) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.9, 6), bodyMat);
        body.rotation.x = Math.PI / 2;
        g.add(body);

        const right = new THREE.Mesh(wingGeo, bodyMat);
        g.add(right);

        const left = new THREE.Mesh(wingGeo, bodyMat);
        left.scale.x = -1;
        g.add(left);

        const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.04, 1.2, 6), bodyMat);
        tail.rotation.x = Math.PI / 2;
        tail.position.z = -0.85;
        g.add(tail);

        const sc = 0.6 + (i % 3) * 0.28;
        g.scale.setScalar(sc);
        root.add(g);
        gliders.push({ group: g, left, right, phase: i * 1.05, r: 2.0 + (i % 3) * 0.95, yOff: (i - 2.5) * 0.65, spd: 0.45 + i * 0.05 });
      }

      const bubbles = createRisingBubbles(30, 12, 8, 6, 0x99f6e4, isSoftwareGl, 88);
      root.add(bubbles.mesh);

      onUpdate = (elapsed) => {
        for (const f of gliders) {
          const t = elapsed * f.spd + f.phase;
          const x = 1.2 + Math.cos(t) * f.r;
          const z = Math.sin(t * 2) * 1.4;
          const y = f.yOff + Math.sin(t * 1.3) * 0.45;
          const nx = 1.2 + Math.cos(t + 0.05) * f.r;
          const nz = Math.sin((t + 0.05) * 2) * 1.4;
          const ny = f.yOff + Math.sin((t + 0.05) * 1.3) * 0.45;
          f.group.position.set(x, y, z);
          f.group.lookAt(nx, ny, nz);
          const flap = Math.sin(elapsed * 2.8 + f.phase * 2) * 0.36;
          f.right.rotation.z = flap;
          f.left.rotation.z = -flap;
        }
        bubbles.update(elapsed);
      };
      break;
    }

    /* 6. REGENERATION: Sprouting Living Biosphere Island */
    case 'regeneration': {
      backgroundHex = 0x05281c;
      fogHex = 0x05281c;
      fogDensity = 0.048;
      cameraPosition.set(-0.4, 2.0, 8.0);
      cameraTarget.set(1.0, 0.4, 0);
      addStudioLights(root, 0xfef08a, 2.3, 0x4ade80, 0x052e16, 0x2dd4bf, isSoftwareGl);

      const island = new THREE.Group();
      island.position.set(1.4, -0.4, 0);
      root.add(island);

      // Tapered floating earth island underside + mossy top cap
      const earth = new THREE.Mesh(
        new THREE.ConeGeometry(2.15, 1.9, 10),
        new THREE.MeshStandardMaterial({ color: 0x4a3728, roughness: 0.94 })
      );
      earth.rotation.x = Math.PI;
      earth.position.y = -0.95;
      island.add(earth);

      const grass = new THREE.Mesh(
        new THREE.CylinderGeometry(2.18, 2.15, 0.28, 12),
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.78 })
      );
      grass.position.y = 0.06;
      island.add(grass);

      // Central sprouting sapling
      const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.15, 0),
        new THREE.Vector3(0.15, 1.1, 0.05),
        new THREE.Vector3(-0.08, 2.0, -0.05),
        new THREE.Vector3(0.05, 2.75, 0)
      ]);
      const stem = new THREE.Mesh(
        new THREE.TubeGeometry(stemCurve, 24, 0.12, 8, false),
        new THREE.MeshStandardMaterial({ color: 0x6b4f35, roughness: 0.85 })
      );
      island.add(stem);

      const leafMat = new THREE.MeshStandardMaterial({
        color: 0x4ade80,
        emissive: 0x065f46,
        emissiveIntensity: 0.35,
        roughness: 0.45
      });
      const crowns: THREE.Mesh[] = [];
      for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.62 - (i % 2) * 0.15, 14, 12), leafMat);
        leaf.scale.set(1.3, 0.55, 0.8);
        leaf.position.set(Math.cos(ang) * 0.85, 2.35 + (i % 3) * 0.3, Math.sin(ang) * 0.85);
        leaf.rotation.y = ang;
        island.add(leaf);
        crowns.push(leaf);
      }

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.7, 0.035, 10, 64),
        new THREE.MeshBasicMaterial({ color: 0x6ee7b7, transparent: true, opacity: 0.55 })
      );
      ring.rotation.x = Math.PI / 2.2;
      island.add(ring);

      const seeds = createParticleField(85, 9, 7, 7, 0x86efac, 0.16, 121);
      root.add(seeds.points);

      onUpdate = (elapsed) => {
        island.rotation.y = elapsed * 0.2;
        island.position.y = -0.35 + Math.sin(elapsed * 1.1) * 0.18;
        crowns.forEach((c, i) => {
          const b = 1 + Math.sin(elapsed * 1.8 + i) * 0.07;
          c.scale.set(1.3 * b, 0.55 * b, 0.8 * b);
        });
        ring.rotation.z = elapsed * 0.4;
        seeds.update(elapsed);
      };
      break;
    }

    /* 7. FOOD: Lush Rolling Terraced Farmland, Dense Golden Wheat & Farm Windmill */
    case 'food': {
      backgroundHex = 0x162410;
      fogHex = 0x162410;
      fogDensity = 0.048;
      cameraPosition.set(0, 2.5, 8.8);
      cameraTarget.set(1.0, 0.35, 0);
      addStudioLights(root, 0xfde047, 2.3, 0x84cc16, 0x1a2e05, 0x2dd4bf, isSoftwareGl);
      root.add(createGlowBackdrop(2.2, 2.5, -5.8, 16, 'rgba(250, 204, 21, 0.28)', 'rgba(132, 204, 22, 0.1)'));

      // Deep rich terraced farmland layers
      const stepColors = [0x2f4e10, 0x3a6113, 0x4b7917, 0x2a450e];
      for (let i = 0; i < 4; i++) {
        const terrace = new THREE.Mesh(
          new THREE.CylinderGeometry(5.6 - i * 0.95, 5.95 - i * 0.95, 0.55, 32),
          new THREE.MeshStandardMaterial({ color: stepColors[i], roughness: 0.94, envMapIntensity: 0.2 })
        );
        terrace.position.set(1.5, -1.8 + i * 0.5, -1.2);
        root.add(terrace);
      }

      // Dense thin golden wheat stalks swaying in a passing breeze
      const stalkGeo = new THREE.ConeGeometry(0.032, 0.95, 4);
      stalkGeo.translate(0, 0.48, 0);
      const stalkMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0x78350f,
        emissiveIntensity: 0.28,
        roughness: 0.65,
        envMapIntensity: 0.25
      });
      const count = 240;
      const wheat = new THREE.InstancedMesh(stalkGeo, stalkMat, count);
      wheat.frustumCulled = false;
      const rand = mulberry32(303);
      const stalks = Array.from({ length: count }, (_, i) => {
        const row = i % 4;
        const rad = 1.25 + row * 1.05 + (rand() - 0.5) * 0.7;
        const ang = rand() * Math.PI * 2;
        return {
          x: 1.5 + Math.cos(ang) * rad,
          y: -1.55 + (3 - row) * 0.5,
          z: -1.2 + Math.sin(ang) * rad,
          s: 0.72 + rand() * 0.72,
          phase: ang
        };
      });
      root.add(wheat);

      // Composite rustic farm windmill crowning the upper terrace
      const mill = new THREE.Group();
      mill.position.set(1.5, -0.05, -1.2);
      const millBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.52, 1.85, 8),
        new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.85, envMapIntensity: 0.3 })
      );
      millBody.position.y = 0.92;
      mill.add(millBody);
      const millRoof = new THREE.Mesh(
        new THREE.ConeGeometry(0.42, 0.48, 8),
        new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.82 })
      );
      millRoof.position.y = 2.02;
      mill.add(millRoof);
      const sails = new THREE.Group();
      sails.position.set(0, 1.65, 0.36);
      const sailMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 });
      for (let i = 0; i < 4; i++) {
        const arm = new THREE.Group();
        arm.rotation.z = (i * Math.PI) / 2;
        const plank = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.05, 0.03), sailMat);
        plank.position.y = 0.56;
        arm.add(plank);
        sails.add(arm);
      }
      mill.add(sails);
      root.add(mill);

      const mist = createParticleField(90, 12, 5.5, 8, 0xfef08a, 0.13, 304);
      root.add(mist.points);

      onUpdate = (elapsed) => {
        sails.rotation.z = -elapsed * 0.9;
        for (let i = 0; i < count; i++) {
          const st = stalks[i];
          _dummy.position.set(st.x, st.y, st.z);
          _dummy.rotation.set(Math.sin(elapsed * 1.9 + st.x * 0.85) * 0.24, 0, Math.cos(elapsed * 1.6 + st.z * 0.75) * 0.22);
          _dummy.scale.set(1, st.s, 1);
          _dummy.updateMatrix();
          wheat.setMatrixAt(i, _dummy.matrix);
        }
        wheat.instanceMatrix.needsUpdate = true;
        mist.update(elapsed);
      };
      break;
    }

    /* 8. ENERGY: Composite Wind Turbines + Solar Collector Ring + Flowing Energy Pulses */
    case 'energy': {
      backgroundHex = 0x062134;
      fogHex = 0x062134;
      fogDensity = 0.045;
      cameraPosition.set(-0.3, 1.9, 9.2);
      cameraTarget.set(1.1, 0.8, 0);
      addStudioLights(root, 0xfde68a, 2.4, 0x38bdf8, 0x082f49, 0xfbbf24, isSoftwareGl);

      const towerMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.65 });
      const accentMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xd97706,
        emissiveIntensity: 0.6,
        roughness: 0.25,
        metalness: 0.5
      });

      const rotors: THREE.Group[] = [];
      const turbineDefs = [
        { x: 1.5, z: 0, s: 1.15 },
        { x: 3.7, z: -1.8, s: 0.88 },
        { x: -0.7, z: -2.2, s: 0.78 }
      ];
      for (const td of turbineDefs) {
        const g = new THREE.Group();
        g.position.set(td.x, -1.8, td.z);
        g.scale.setScalar(td.s);

        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 0.25, 16), accentMat);
        base.position.y = 0.12;
        g.add(base);

        const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 3.8, 12), towerMat);
        tower.position.y = 2.0;
        g.add(tower);

        const nacelle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.62), towerMat);
        nacelle.position.set(0, 3.9, 0.05);
        g.add(nacelle);

        const rotor = new THREE.Group();
        rotor.position.set(0, 3.9, 0.38);
        const hub = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 12), accentMat);
        hub.rotation.x = Math.PI / 2;
        rotor.add(hub);

        for (let b = 0; b < 3; b++) {
          const bladePivot = new THREE.Group();
          bladePivot.rotation.z = (b * Math.PI * 2) / 3;
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.85, 0.04), towerMat);
          blade.position.y = 0.96;
          blade.rotation.y = 0.18;
          bladePivot.add(blade);
          rotor.add(bladePivot);
        }
        g.add(rotor);
        root.add(g);
        rotors.push(rotor);
      }

      // Ground solar array disc
      const solar = new THREE.Mesh(
        new THREE.TorusGeometry(2.6, 0.06, 10, 64),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 })
      );
      solar.rotation.x = Math.PI / 2;
      solar.position.set(1.5, -1.75, 0);
      root.add(solar);

      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(12, 40),
        new THREE.MeshStandardMaterial({ color: 0x07263a, roughness: 0.7, metalness: 0.3 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -1.82;
      root.add(floor);

      const sparks = createParticleField(80, 11, 7, 7, 0xfde68a, 0.13, 707);
      root.add(sparks.points);

      onUpdate = (elapsed) => {
        rotors.forEach((r, idx) => {
          r.rotation.z = -elapsed * (1.2 + idx * 0.22) + idx;
        });
        sparks.update(elapsed);
      };
      break;
    }

    /* 9. HEALTH: Rotating Double-Helix DNA Sculpture & Cellular Spheres */
    case 'health': {
      backgroundHex = 0x052d36;
      fogHex = 0x052d36;
      fogDensity = 0.045;
      cameraPosition.set(-0.4, 0.6, 8.2);
      cameraTarget.set(1.0, 0, 0);
      addStudioLights(root, 0x99f6e4, 2.2, 0x2dd4bf, 0x042f2e, 0x38bdf8, isSoftwareGl);

      const helix = new THREE.Group();
      helix.position.set(1.4, 0, 0);
      root.add(helix);

      const matA = new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, emissive: 0x0f766e, emissiveIntensity: 0.5, roughness: 0.2, metalness: 0.2, clearcoat: 1 });
      const matB = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, emissive: 0x0369a1, emissiveIntensity: 0.5, roughness: 0.2, metalness: 0.2, clearcoat: 1 });
      const rungMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.35, metalness: 0.4 });

      const ptsA: THREE.Vector3[] = [];
      const ptsB: THREE.Vector3[] = [];
      const steps = 22;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const y = (u - 0.5) * 6.0;
        const a = u * Math.PI * 3.2;
        const pa = new THREE.Vector3(Math.cos(a) * 1.15, y, Math.sin(a) * 1.15);
        const pb = new THREE.Vector3(Math.cos(a + Math.PI) * 1.15, y, Math.sin(a + Math.PI) * 1.15);
        ptsA.push(pa);
        ptsB.push(pb);

        if (i % 2 === 0) {
          const dist = pa.distanceTo(pb);
          const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, dist, 8), rungMat);
          rung.position.copy(pa).add(pb).multiplyScalar(0.5);
          rung.lookAt(pb);
          rung.rotateX(Math.PI / 2);
          helix.add(rung);

          const nodeA = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), matA);
          nodeA.position.copy(pa);
          helix.add(nodeA);

          const nodeB = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), matB);
          nodeB.position.copy(pb);
          helix.add(nodeB);
        }
      }
      helix.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsA), 60, 0.085, 8, false), matA));
      helix.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsB), 60, 0.085, 8, false), matB));

      const cells = createRisingBubbles(24, 11, 8, 6, 0x5eead4, isSoftwareGl, 808);
      root.add(cells.mesh);

      onUpdate = (elapsed) => {
        helix.rotation.y = elapsed * 0.55;
        helix.rotation.z = 0.25 + Math.sin(elapsed * 0.6) * 0.08;
        cells.update(elapsed);
      };
      break;
    }

    /* 10. CIRCULAR: Interlocking TorusKnot Loop with Flowing Material Orbs */
    case 'circular': {
      backgroundHex = 0x052a29;
      fogHex = 0x052a29;
      fogDensity = 0.045;
      cameraPosition.set(-0.3, 0.6, 8.2);
      cameraTarget.set(1.2, 0, 0);
      addStudioLights(root, 0x6ee7b7, 2.3, 0x10b981, 0x022c22, 0x38bdf8, isSoftwareGl);

      const knotGroup = new THREE.Group();
      knotGroup.position.set(1.4, 0, 0);
      root.add(knotGroup);

      const knotGeo = new THREE.TorusKnotGeometry(1.65, 0.28, isSoftwareGl ? 64 : 112, 16, 2, 3);
      const knot = new THREE.Mesh(
        knotGeo,
        new THREE.MeshPhysicalMaterial({
          color: 0x10b981,
          roughness: 0.22,
          metalness: 0.72,
          clearcoat: 0.9,
          emissive: 0x064e3b,
          emissiveIntensity: 0.4
        })
      );
      knotGroup.add(knot);

      const outerRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.75, 0.035, 10, 64),
        new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.5 })
      );
      knotGroup.add(outerRing);

      const orbGeo = new THREE.SphereGeometry(0.14, 12, 10);
      const orbMat = new THREE.MeshBasicMaterial({ color: 0xa7f3d0 });
      const orbs: THREE.Mesh[] = [];
      for (let i = 0; i < 16; i++) {
        const o = new THREE.Mesh(orbGeo, orbMat);
        knotGroup.add(o);
        orbs.push(o);
      }

      onUpdate = (elapsed) => {
        knotGroup.rotation.y = elapsed * 0.35;
        knotGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.25;
        outerRing.rotation.x = elapsed * 0.5;
        orbs.forEach((o, i) => {
          const t = (elapsed * 0.22 + i / orbs.length) * Math.PI * 2;
          const r = 2.75;
          o.position.set(Math.cos(t) * r, Math.sin(t) * r, 0);
        });
      };
      break;
    }

    /* 11. JOBS: Clean Architectural Skyline Linked by Curved Commuter Arcs */
    case 'jobs': {
      backgroundHex = 0x06233a;
      fogHex = 0x06233a;
      fogDensity = 0.046;
      cameraPosition.set(-1.5, 2.8, 9.0);
      cameraTarget.set(1.2, 0.5, 0);
      addStudioLights(root, 0xbae6fd, 2.2, 0x60a5fa, 0x082f49, 0x2dd4bf, isSoftwareGl);

      const city = new THREE.Group();
      city.position.set(1.4, -1.6, 0);
      root.add(city);

      const towerMat = new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        roughness: 0.2,
        metalness: 0.55,
        transparent: true,
        opacity: 0.72,
        clearcoat: 0.8
      });
      const capMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
      const tops: THREE.Vector3[] = [];
      const rand = mulberry32(1212);
      for (let i = 0; i < 16; i++) {
        const h = 1.1 + rand() * 3.1;
        const w = 0.42 + rand() * 0.35;
        const x = (rand() - 0.5) * 6.5;
        const z = (rand() - 0.5) * 5.0;
        const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), towerMat);
        box.position.set(x, h * 0.5, z);
        city.add(box);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.04, 0.06, w * 1.04), capMat);
        cap.position.set(x, h + 0.02, z);
        city.add(cap);
        if (tops.length < 7) tops.push(new THREE.Vector3(x, h, z));
      }

      const arcCurves: THREE.QuadraticBezierCurve3[] = [];
      const arcBeads: THREE.Mesh[] = [];
      for (let i = 0; i < tops.length - 1; i++) {
        const a = tops[i];
        const b = tops[i + 1];
        const mid = a.clone().add(b).multiplyScalar(0.5);
        mid.y += 1.4;
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
        arcCurves.push(curve);
        city.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(curve, 24, 0.025, 6, false),
            new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
          )
        );
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
        city.add(bead);
        arcBeads.push(bead);
      }

      onUpdate = (elapsed) => {
        city.rotation.y = elapsed * 0.12;
        arcBeads.forEach((b, i) => {
          const t = (elapsed * 0.4 + i * 0.25) % 1;
          arcCurves[i].getPoint(t, _vec3);
          b.position.copy(_vec3);
        });
      };
      break;
    }

    /* 12. EDUCATION: Faceted Crystal Core & 3 Rotating Golden Astrolabe Rings */
    case 'education': {
      backgroundHex = 0x07213e;
      fogHex = 0x07213e;
      fogDensity = 0.044;
      cameraPosition.set(-0.4, 0.7, 7.8);
      cameraTarget.set(1.1, 0, 0);
      addStudioLights(root, 0xfef08a, 2.5, 0x38bdf8, 0x0f172a, 0x2dd4bf, isSoftwareGl);

      const astro = new THREE.Group();
      astro.position.set(1.3, 0, 0);
      root.add(astro);

      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.05, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.55,
          roughness: 0.08,
          metalness: 0.25,
          clearcoat: 1.0,
          transparent: true,
          opacity: 0.9
        })
      );
      astro.add(crystal);

      const ringMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.9 });
      const rings: THREE.Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const r = new THREE.Mesh(new THREE.TorusGeometry(1.55 + i * 0.46, 0.045, 10, 64), ringMat);
        astro.add(r);
        rings.push(r);
      }

      const sparks = createParticleField(90, 10, 7, 7, 0x7dd3fc, 0.13, 1313);
      root.add(sparks.points);

      onUpdate = (elapsed) => {
        crystal.rotation.y = elapsed * 0.55;
        crystal.rotation.x = elapsed * 0.3;
        rings[0].rotation.set(elapsed * 0.42, elapsed * 0.22, 0);
        rings[1].rotation.set(Math.PI / 3, -elapsed * 0.38, elapsed * 0.25);
        rings[2].rotation.set(-elapsed * 0.24, Math.PI / 4, elapsed * 0.34);
        sparks.update(elapsed);
      };
      break;
    }

    /* 13. GEOGRAPHY: Shaded Earth Globe + Basin Arcs */
    case 'geography': {
      backgroundHex = 0x042838;
      fogHex = 0x042838;
      fogDensity = 0.04;
      cameraPosition.set(-0.5, 0.9, 7.6);
      cameraTarget.set(1.0, 0, 0);
      addStudioLights(root, 0x99f6e4, 2.3, 0x38bdf8, 0x042f2e, 0x34d399, isSoftwareGl);

      const gGroup = new THREE.Group();
      gGroup.position.set(1.5, 0, 0);
      root.add(gGroup);

      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(2.1, 44, 34),
        new THREE.MeshStandardMaterial({ map: createEarthTexture(), color: 0xffffff, roughness: 0.52, metalness: 0.1 })
      );
      gGroup.add(earth);

      const wire = new THREE.Mesh(
        new THREE.SphereGeometry(2.22, 18, 12),
        new THREE.MeshBasicMaterial({ color: 0x5eead4, wireframe: true, transparent: true, opacity: 0.16 })
      );
      gGroup.add(wire);

      const arcMat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.85 });
      const beaconCoords: [number, number][] = [
        [0.4, 0.2],
        [1.1, 1.5],
        [-0.3, 2.6],
        [0.6, 3.8],
        [-0.5, 4.9]
      ];
      for (let i = 0; i < beaconCoords.length; i++) {
        const [lat1, lon1] = beaconCoords[i];
        const [lat2, lon2] = beaconCoords[(i + 1) % beaconCoords.length];
        const p1 = new THREE.Vector3().setFromSphericalCoords(2.15, Math.PI / 2 - lat1, lon1);
        const p2 = new THREE.Vector3().setFromSphericalCoords(2.15, Math.PI / 2 - lat2, lon2);
        const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(3.15);
        const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
        earth.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.028, 6, false), arcMat));
      }

      onUpdate = (elapsed, _dt, px, py) => {
        earth.rotation.y = elapsed * 0.22 + px * 0.3;
        gGroup.rotation.x = py * 0.18;
      };
      break;
    }

    /* 14. GRAPH: 3D Knowledge Graph Constellation with Traveling Signal Pulses */
    case 'graph': {
      backgroundHex = 0x052033;
      fogHex = 0x052033;
      fogDensity = 0.045;
      cameraPosition.set(-0.4, 0.6, 8.2);
      cameraTarget.set(1.1, 0, 0);
      addStudioLights(root, 0x7dd3fc, 2.2, 0x22d3ee, 0x082f49, 0x2dd4bf, isSoftwareGl);

      const net = new THREE.Group();
      net.position.set(1.2, 0, 0);
      root.add(net);

      const rand = mulberry32(1414);
      const nodes: THREE.Vector3[] = [];
      const nodeColors = [0x22d3ee, 0x34d399, 0xfbbf24, 0x60a5fa, 0x5eead4];
      for (let i = 0; i < 16; i++) {
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = i === 0 ? 0 : 1.5 + rand() * 1.45;
        const p = new THREE.Vector3().setFromSphericalCoords(r, phi, theta);
        nodes.push(p);
        const nMesh = new THREE.Mesh(
          new THREE.SphereGeometry(i === 0 ? 0.34 : 0.18 + rand() * 0.09, 16, 12),
          new THREE.MeshStandardMaterial({
            color: nodeColors[i % nodeColors.length],
            emissive: nodeColors[i % nodeColors.length],
            emissiveIntensity: 0.6,
            roughness: 0.25,
            metalness: 0.4
          })
        );
        nMesh.position.copy(p);
        net.add(nMesh);
      }

      const curves: THREE.QuadraticBezierCurve3[] = [];
      const pulses: THREE.Mesh[] = [];
      const lineMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.38 });
      const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      for (let i = 1; i < nodes.length; i++) {
        const targets = [0, (i * 3) % nodes.length];
        for (const t of targets) {
          if (t === i) continue;
          const mid = nodes[i].clone().add(nodes[t]).multiplyScalar(0.5);
          mid.y += 0.35;
          const curve = new THREE.QuadraticBezierCurve3(nodes[i], mid, nodes[t]);
          curves.push(curve);
          net.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.018, 5, false), lineMat));
          if (pulses.length < 12) {
            const p = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), pulseMat);
            net.add(p);
            pulses.push(p);
          }
        }
      }

      onUpdate = (elapsed) => {
        net.rotation.y = elapsed * 0.2;
        net.rotation.x = Math.sin(elapsed * 0.3) * 0.15;
        pulses.forEach((p, idx) => {
          const u = (elapsed * 0.35 + idx * 0.19) % 1;
          curves[idx].getPoint(u, _vec3B);
          p.position.copy(_vec3B);
        });
      };
      break;
    }

    /* 15. FORECAST: Multi-Ribbon 3D Trend Waves Through Glass Gates */
    case 'forecast': {
      backgroundHex = 0x042934;
      fogHex = 0x042934;
      fogDensity = 0.048;
      cameraPosition.set(-0.5, 1.8, 8.4);
      cameraTarget.set(1.0, 0.1, 0);
      addStudioLights(root, 0x6ee7b7, 2.2, 0x2dd4bf, 0x042f2e, 0x38bdf8, isSoftwareGl);

      const waveGroup = new THREE.Group();
      waveGroup.position.set(1.1, -0.4, 0);
      root.add(waveGroup);

      const ribbons: { geo: THREE.PlaneGeometry; baseX: Float32Array; offset: number }[] = [];
      const rColors = [0x34d399, 0x22d3ee, 0x38bdf8];
      for (let i = 0; i < 3; i++) {
        const geo = new THREE.PlaneGeometry(8.5, 0.6, 48, 2);
        const pos = geo.getAttribute('position') as THREE.BufferAttribute;
        const baseX = new Float32Array(pos.count);
        for (let k = 0; k < pos.count; k++) baseX[k] = pos.getX(k);
        const mesh = new THREE.Mesh(
          geo,
          new THREE.MeshBasicMaterial({ color: rColors[i], side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
        );
        mesh.position.z = (i - 1) * 1.1;
        mesh.rotation.x = -0.35;
        waveGroup.add(mesh);
        ribbons.push({ geo, baseX, offset: i * 1.15 });
      }

      for (let g = 0; g < 4; g++) {
        const gate = new THREE.Mesh(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(0.05, 3.2, 3.4)),
          new THREE.LineBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.32 })
        );
        gate.position.x = -2.8 + g * 1.9;
        waveGroup.add(gate);
      }

      onUpdate = (elapsed) => {
        for (const r of ribbons) {
          const pos = r.geo.getAttribute('position') as THREE.BufferAttribute;
          for (let k = 0; k < pos.count; k++) {
            const x = r.baseX[k];
            const y = Math.sin(x * 0.75 + elapsed * 1.3 + r.offset) * 0.75 + x * 0.14;
            pos.setY(k, pos.getY(k) * 0 + y + (k >= pos.count / 2 ? -0.3 : 0.3));
          }
          pos.needsUpdate = true;
        }
        waveGroup.rotation.y = Math.sin(elapsed * 0.28) * 0.18;
      };
      break;
    }

    /* 16. SCENARIOS: Branching Decision Pathways & Portal Rings */
    case 'scenarios': {
      backgroundHex = 0x062533;
      fogHex = 0x062533;
      fogDensity = 0.046;
      cameraPosition.set(-0.8, 2.0, 8.6);
      cameraTarget.set(1.2, 0.2, 0);
      addStudioLights(root, 0xfde68a, 2.3, 0x38bdf8, 0x082f49, 0x2dd4bf, isSoftwareGl);

      const sg = new THREE.Group();
      sg.position.set(0.8, -0.3, 0);
      root.add(sg);

      const origin = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.55, 0),
        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x38bdf8, emissiveIntensity: 0.65, roughness: 0.15, metalness: 0.4 })
      );
      origin.position.set(-2.4, 0, 0);
      sg.add(origin);

      const branchColors = [0x34d399, 0xfbbf24, 0x38bdf8];
      const portals: THREE.Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const yEnd = (i - 1) * 1.55;
        const zEnd = (i - 1) * 1.1;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-2.4, 0, 0),
          new THREE.Vector3(-0.3, yEnd * 0.25, zEnd * 0.35),
          new THREE.Vector3(1.8, yEnd * 0.78, zEnd * 0.8),
          new THREE.Vector3(3.6, yEnd, zEnd)
        ]);
        sg.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(curve, 36, 0.08, 10, false),
            new THREE.MeshStandardMaterial({ color: branchColors[i], emissive: branchColors[i], emissiveIntensity: 0.4, roughness: 0.25 })
          )
        );
        const portal = new THREE.Mesh(
          new THREE.TorusGeometry(0.58, 0.05, 10, 32),
          new THREE.MeshBasicMaterial({ color: branchColors[i] })
        );
        portal.position.set(3.6, yEnd, zEnd);
        portal.rotation.y = Math.PI / 2;
        sg.add(portal);
        portals.push(portal);
      }

      onUpdate = (elapsed) => {
        origin.rotation.y = elapsed * 0.8;
        origin.rotation.x = elapsed * 0.5;
        portals.forEach((p, idx) => {
          p.rotation.z = elapsed * (0.6 + idx * 0.15);
          p.scale.setScalar(1 + Math.sin(elapsed * 2 + idx) * 0.07);
        });
      };
      break;
    }

    /* 17. OPTIMIZATION: Undulating Pareto Wave Surface + Gliding Equilibrium Spheres */
    case 'optimization': {
      backgroundHex = 0x042834;
      fogHex = 0x042834;
      fogDensity = 0.048;
      cameraPosition.set(-0.5, 2.3, 8.2);
      cameraTarget.set(1.0, 0, 0);
      addStudioLights(root, 0x99f6e4, 2.2, 0x2dd4bf, 0x042f2e, 0xfbbf24, isSoftwareGl);

      const sGeo = new THREE.PlaneGeometry(7.2, 7.2, 28, 28);
      sGeo.rotateX(-Math.PI / 2);
      const sPos = sGeo.getAttribute('position') as THREE.BufferAttribute;
      const surface = new THREE.Mesh(
        sGeo,
        new THREE.MeshStandardMaterial({ color: 0x0f766e, wireframe: true, transparent: true, opacity: 0.55 })
      );
      surface.position.set(1.3, -0.5, 0);
      root.add(surface);

      const spheres: THREE.Mesh[] = [];
      for (let i = 0; i < 8; i++) {
        const sp = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 16, 12),
          new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xfbbf24 : 0x5eead4, metalness: 0.8, roughness: 0.18 })
        );
        surface.add(sp);
        spheres.push(sp);
      }

      onUpdate = (elapsed) => {
        for (let i = 0; i < sPos.count; i++) {
          const x = sPos.getX(i);
          const z = sPos.getZ(i);
          sPos.setY(i, Math.sin(x * 0.9 + elapsed * 1.1) * Math.cos(z * 0.9 - elapsed * 0.9) * 0.85);
        }
        sPos.needsUpdate = true;
        spheres.forEach((sp, i) => {
          const x = -2.2 + i * 0.62;
          const z = Math.sin(elapsed * 0.7 + i) * 1.4;
          sp.position.set(x, Math.sin(x * 0.9 + elapsed * 1.1) * Math.cos(z * 0.9 - elapsed * 0.9) * 0.85 + 0.2, z);
        });
        surface.rotation.y = elapsed * 0.12;
      };
      break;
    }

    /* 18. DATA HUB: Vertical Swirling Column of Translucent Aqua Prisms */
    case 'data-hub': {
      backgroundHex = 0x022f3d;
      fogHex = 0x022f3d;
      fogDensity = 0.044;
      cameraPosition.set(-0.6, 0.4, 8.2);
      cameraTarget.set(1.0, 0, 0);
      addStudioLights(root, 0x99f6e4, 2.3, 0x22d3ee, 0x042f2e, 0x38bdf8, isSoftwareGl);

      const prismGeo = new THREE.BoxGeometry(0.28, 0.52, 0.28);
      const prismMat = new THREE.MeshPhysicalMaterial({
        color: 0x2dd4bf,
        emissive: 0x0e7490,
        emissiveIntensity: 0.35,
        roughness: 0.15,
        metalness: 0.45,
        transparent: true,
        opacity: 0.78
      });
      const count = 48;
      const column = new THREE.InstancedMesh(prismGeo, prismMat, count);
      column.frustumCulled = false;
      const rand = mulberry32(1010);
      const items = Array.from({ length: count }, (_, i) => ({
        ang: (i / count) * Math.PI * 6,
        y: (i / count - 0.5) * 7.2,
        r: 0.6 + (rand() - 0.5) * 1.15,
        s: 0.65 + rand() * 0.9
      }));
      root.add(column);

      const bubbles = createRisingBubbles(24, 10, 8, 5, 0x67e8f9, isSoftwareGl, 111);
      root.add(bubbles.mesh);

      onUpdate = (elapsed) => {
        for (let i = 0; i < count; i++) {
          const it = items[i];
          const a = it.ang + elapsed * 0.45;
          const y = ((((it.y + 3.6 + elapsed * 0.65) % 7.2) + 7.2) % 7.2) - 3.6;
          _dummy.position.set(1.3 + Math.cos(a) * it.r, y, Math.sin(a) * it.r);
          _dummy.rotation.set(elapsed * 0.6 + i, a, 0);
          _dummy.scale.setScalar(it.s);
          _dummy.updateMatrix();
          column.setMatrixAt(i, _dummy.matrix);
        }
        column.instanceMatrix.needsUpdate = true;
        bubbles.update(elapsed);
      };
      break;
    }

    /* 19. QUALITY: Precision Interlocking Gyroscope Around Faceted Core */
    case 'quality': {
      backgroundHex = 0x042834;
      fogHex = 0x042834;
      fogDensity = 0.044;
      cameraPosition.set(-0.4, 0.5, 7.6);
      cameraTarget.set(1.1, 0, 0);
      addStudioLights(root, 0xa7f3d0, 2.3, 0x34d399, 0x022c22, 0x22d3ee, isSoftwareGl);

      const gyro = new THREE.Group();
      gyro.position.set(1.3, 0, 0);
      root.add(gyro);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.75, 0),
        new THREE.MeshPhysicalMaterial({ color: 0x34d399, emissive: 0x047857, emissiveIntensity: 0.5, roughness: 0.1, metalness: 0.3, clearcoat: 1 })
      );
      gyro.add(core);

      const rMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.18 });
      const rings = [
        new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.055, 10, 56), rMat),
        new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.045, 10, 64), rMat),
        new THREE.Mesh(new THREE.TorusGeometry(2.32, 0.04, 10, 72), new THREE.MeshStandardMaterial({ color: 0x2dd4bf, metalness: 0.7, roughness: 0.25 }))
      ];
      rings.forEach((r) => gyro.add(r));

      onUpdate = (elapsed) => {
        core.rotation.y = elapsed * 0.7;
        rings[0].rotation.set(elapsed * 0.55, elapsed * 0.3, 0);
        rings[1].rotation.set(-elapsed * 0.35, elapsed * 0.52, 0);
        rings[2].rotation.set(0, elapsed * 0.28, elapsed * 0.44);
      };
      break;
    }

    /* 20. PRIVACY: Concentric Protective Shield Lattice */
    case 'privacy': {
      backgroundHex = 0x052137;
      fogHex = 0x052137;
      fogDensity = 0.044;
      cameraPosition.set(-0.4, 0.6, 7.6);
      cameraTarget.set(1.1, 0, 0);
      addStudioLights(root, 0x7dd3fc, 2.2, 0x38bdf8, 0x082f49, 0x2dd4bf, isSoftwareGl);

      const vault = new THREE.Group();
      vault.position.set(1.3, 0, 0);
      root.add(vault);

      const innerCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.85, 28, 22),
        new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, emissive: 0x0369a1, emissiveIntensity: 0.65, roughness: 0.15, metalness: 0.2 })
      );
      vault.add(innerCore);

      const shieldA = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.75, 1),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.48 })
      );
      vault.add(shieldA);

      const shieldB = new THREE.Mesh(
        new THREE.DodecahedronGeometry(2.35, 0),
        new THREE.MeshBasicMaterial({ color: 0x5eead4, wireframe: true, transparent: true, opacity: 0.3 })
      );
      vault.add(shieldB);

      onUpdate = (elapsed) => {
        const s = 1 + Math.sin(elapsed * 1.6) * 0.05;
        innerCore.scale.setScalar(s);
        shieldA.rotation.y = elapsed * 0.25;
        shieldA.rotation.x = elapsed * 0.14;
        shieldB.rotation.y = -elapsed * 0.18;
      };
      break;
    }

    /* 21. IMPACT: Sculptural 5-Dimensional Kinetic Equilibrium Mobile */
    case 'impact': {
      backgroundHex = 0x042632;
      fogHex = 0x042632;
      fogDensity = 0.044;
      cameraPosition.set(-0.4, 0.8, 8.2);
      cameraTarget.set(1.2, 0.1, 0);
      addStudioLights(root, 0x99f6e4, 2.3, 0x5eead4, 0x042f2e, 0xfbbf24, isSoftwareGl);

      const mobile = new THREE.Group();
      mobile.position.set(1.3, 0.2, 0);
      root.add(mobile);

      const armMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.88, roughness: 0.2 });
      const dimColors = [0x38bdf8, 0x34d399, 0x2dd4bf, 0xfbbf24, 0x60a5fa];
      const hub = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.04, 10, 64), armMat);
      hub.rotation.x = Math.PI / 2;
      mobile.add(hub);

      const pends: THREE.Group[] = [];
      for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const pGroup = new THREE.Group();
        pGroup.position.set(Math.cos(ang) * 2.2, 0, Math.sin(ang) * 2.2);

        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 6), armMat);
        cord.position.y = -0.7;
        pGroup.add(cord);

        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 20, 16),
          new THREE.MeshPhysicalMaterial({
            color: dimColors[i],
            emissive: dimColors[i],
            emissiveIntensity: 0.35,
            roughness: 0.14,
            metalness: 0.35,
            clearcoat: 1
          })
        );
        orb.position.y = -1.4;
        pGroup.add(orb);
        mobile.add(pGroup);
        pends.push(pGroup);
      }

      onUpdate = (elapsed) => {
        mobile.rotation.y = elapsed * 0.28;
        mobile.rotation.z = Math.sin(elapsed * 0.7) * 0.06;
        pends.forEach((p, idx) => {
          p.position.y = Math.sin(elapsed * 1.3 + idx * 1.2) * 0.25;
        });
      };
      break;
    }
  }

  // Silence unused _color warning if optimized
  void _color;

  return {
    update: onUpdate,
    dispose: () => {
      disposeGroup(root);
      scene.remove(root);
    },
    cameraPosition,
    cameraTarget,
    backgroundHex,
    fogHex,
    fogDensity
  };
}
