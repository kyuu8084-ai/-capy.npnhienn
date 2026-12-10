import * as THREE from 'three';

export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export interface Capybara3DRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  ears: {
    left: THREE.Group;
    right: THREE.Group;
  };
  orangeGroup: THREE.Group;
  fortuneCupGroup?: THREE.Group;
  sticksGroup?: THREE.Group;
  contactShadow: THREE.Mesh;
  dispose: () => void;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function smin(a: number, b: number, k: number): number {
  const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1);
  return b + (a - b) * h - k * h * (1 - h);
}

function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

function sdEllipsoid(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number
): number {
  const dx = px - cx;
  const dy = py - cy;
  const dz = pz - cz;
  const qx = dx / rx;
  const qy = dy / ry;
  const qz = dz / rz;
  const k0 = Math.hypot(qx, qy, qz);
  if (k0 < 1e-6) return -Math.min(rx, ry, rz);
  const k1 = Math.hypot(qx / rx, qy / ry, qz / rz);
  return (k0 * (k0 - 1)) / k1;
}

function sdRoundBox(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const qx = Math.abs(px - cx) - bx;
  const qy = Math.abs(py - cy) - by;
  const qz = Math.abs(pz - cz) - bz;
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  const oz = Math.max(qz, 0);
  return Math.hypot(ox, oy, oz) + Math.min(Math.max(qx, qy, qz), 0) - r;
}

function sdCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const pax = px - ax;
  const pay = py - ay;
  const paz = pz - az;
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const baLenSq = bax * bax + bay * bay + baz * baz;
  const h = baLenSq > 1e-6 ? clamp((pax * bax + pay * bay + paz * baz) / baLenSq, 0, 1) : 0;
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r;
}

/**
 * Signed Distance Field sculpting a plump, chubby, seamless clay Capybara
 * (inspired by Pop-Mart / Blender clay figurines): zero neck crease, soft rounded belly,
 * stubby legs melted cleanly into the chest, tucked hind haunches, pillowy muzzle,
 * and subtle lip cleft + nostril dimples.
 */
function capybaraSdf(x: number, y: number, z: number): number {
  const az = Math.abs(z);

  // 1. Plump rounded loaf body / haunches
  const body = sdEllipsoid(x, y, az, -0.18, 0.58, 0, 0.72, 0.55, 0.6);

  // 2. Thick seamless chest-to-neck bridge
  const chest = sdEllipsoid(x, y, az, 0.24, 0.76, 0, 0.48, 0.49, 0.49);
  let d = smin(body, chest, 0.28);

  // 3. Cute big chubby rounded Capybara head
  const head = sdEllipsoid(x, y, az, 0.52, 1.07, 0, 0.5, 0.43, 0.44);
  d = smin(d, head, 0.24);

  // 4. Pillowy rounded-square Capybara snout cushion
  const snout = sdRoundBox(x, y, az, 0.87, 0.99, 0, 0.14, 0.105, 0.125, 0.095);
  d = smin(d, snout, 0.08);

  // 5. Short chubby stubby front legs melted cleanly under the chest
  const frontLeg = sdCapsule(x, y, az, 0.34, 0.42, 0.23, 0.37, 0.12, 0.22, 0.145);
  d = smin(d, frontLeg, 0.09);

  // 6. Cozy tucked hind legs under the plump rump
  const backLeg = sdCapsule(x, y, az, -0.4, 0.27, 0.36, -0.18, 0.12, 0.36, 0.145);
  d = smin(d, backLeg, 0.09);

  // 7. Carve cute vertical muzzle cleft & soft nostril dimples directly into the clay
  const cleft = sdCapsule(x, y, az, 1.09, 0.85, 0, 1.07, 1.01, 0, 0.017);
  d = smax(d, -cleft, 0.016);

  const nostril = sdEllipsoid(x, y, az, 1.075, 1.035, 0.068, 0.032, 0.022, 0.028);
  d = smax(d, -nostril, 0.014);

  // 8. Flatten feet bottoms cleanly onto ground plane y = 0
  d = smax(d, -y + 0.01, 0.035);

  return d;
}

/**
 * Extracts a smooth, watertight, Laplacian-smoothed clay mesh from capybaraSdf
 * using Naive Surface Nets, with vertex colors painting the coat, creamy muzzle patch,
 * nostril/cleft shadows, and rosy cheek blush.
 */
function createClayCapybaraBodyGeometry(): THREE.BufferGeometry {
  const minX = -1.05;
  const maxX = 1.25;
  const minY = -0.1;
  const maxY = 1.66;
  const minZ = -0.78;
  const maxZ = 0.78;

  const nx = 46;
  const ny = 38;
  const nz = 34;

  const dx = (maxX - minX) / (nx - 1);
  const dy = (maxY - minY) / (ny - 1);
  const dz = (maxZ - minZ) / (nz - 1);

  const values = new Float32Array(nx * ny * nz);
  const idx = (i: number, j: number, k: number) => i + nx * (j + ny * k);

  for (let k = 0; k < nz; k++) {
    const z = minZ + k * dz;
    for (let j = 0; j < ny; j++) {
      const y = minY + j * dy;
      for (let i = 0; i < nx; i++) {
        const x = minX + i * dx;
        values[idx(i, j, k)] = capybaraSdf(x, y, z);
      }
    }
  }

  const edgePairs: [number, number][] = [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
    [0, 2],
    [1, 3],
    [4, 6],
    [5, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];

  const cnx = nx - 1;
  const cny = ny - 1;
  const cnz = nz - 1;
  const cellToVert = new Int32Array(cnx * cny * cnz).fill(-1);
  const cellIdx = (i: number, j: number, k: number) => i + cnx * (j + cny * k);

  const verts: number[] = [];

  for (let k = 0; k < cnz; k++) {
    for (let j = 0; j < cny; j++) {
      for (let i = 0; i < cnx; i++) {
        const cVals = [
          values[idx(i, j, k)],
          values[idx(i + 1, j, k)],
          values[idx(i, j + 1, k)],
          values[idx(i + 1, j + 1, k)],
          values[idx(i, j, k + 1)],
          values[idx(i + 1, j, k + 1)],
          values[idx(i, j + 1, k + 1)],
          values[idx(i + 1, j + 1, k + 1)],
        ];

        let mask = 0;
        for (let c = 0; c < 8; c++) {
          if (cVals[c] < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;

        let sx = 0;
        let sy = 0;
        let sz = 0;
        let crossings = 0;

        for (let e = 0; e < 12; e++) {
          const [a, b] = edgePairs[e];
          const inA = (mask & (1 << a)) !== 0;
          const inB = (mask & (1 << b)) !== 0;
          if (inA === inB) continue;

          const va = cVals[a];
          const vb = cVals[b];
          const t = clamp(va / (va - vb), 0, 1);

          const ax = a & 1;
          const ay = (a >> 1) & 1;
          const az = (a >> 2) & 1;
          const bx = b & 1;
          const by = (b >> 1) & 1;
          const bz = (b >> 2) & 1;

          sx += ax + (bx - ax) * t;
          sy += ay + (by - ay) * t;
          sz += az + (bz - az) * t;
          crossings++;
        }

        if (crossings > 0) {
          const vIndex = verts.length / 3;
          cellToVert[cellIdx(i, j, k)] = vIndex;
          verts.push(
            minX + (i + sx / crossings) * dx,
            minY + (j + sy / crossings) * dy,
            minZ + (k + sz / crossings) * dz
          );
        }
      }
    }
  }

  const indices: number[] = [];

  // Emit quads along X-axis edges
  for (let k = 1; k < cnz; k++) {
    for (let j = 1; j < cny; j++) {
      for (let i = 0; i < cnx; i++) {
        const v0 = values[idx(i, j, k)];
        const v1 = values[idx(i + 1, j, k)];
        if ((v0 < 0) === (v1 < 0)) continue;
        const a = cellToVert[cellIdx(i, j - 1, k - 1)];
        const b = cellToVert[cellIdx(i, j, k - 1)];
        const c = cellToVert[cellIdx(i, j, k)];
        const d = cellToVert[cellIdx(i, j - 1, k)];
        if (a < 0 || b < 0 || c < 0 || d < 0) continue;
        if (v0 < 0) {
          indices.push(a, b, c, a, c, d);
        } else {
          indices.push(a, c, b, a, d, c);
        }
      }
    }
  }

  // Emit quads along Y-axis edges
  for (let k = 1; k < cnz; k++) {
    for (let j = 0; j < cny; j++) {
      for (let i = 1; i < cnx; i++) {
        const v0 = values[idx(i, j, k)];
        const v1 = values[idx(i, j + 1, k)];
        if ((v0 < 0) === (v1 < 0)) continue;
        const a = cellToVert[cellIdx(i - 1, j, k - 1)];
        const b = cellToVert[cellIdx(i - 1, j, k)];
        const c = cellToVert[cellIdx(i, j, k)];
        const d = cellToVert[cellIdx(i, j, k - 1)];
        if (a < 0 || b < 0 || c < 0 || d < 0) continue;
        if (v0 < 0) {
          indices.push(a, b, c, a, c, d);
        } else {
          indices.push(a, c, b, a, d, c);
        }
      }
    }
  }

  // Emit quads along Z-axis edges
  for (let k = 0; k < cnz; k++) {
    for (let j = 1; j < cny; j++) {
      for (let i = 1; i < cnx; i++) {
        const v0 = values[idx(i, j, k)];
        const v1 = values[idx(i, j, k + 1)];
        if ((v0 < 0) === (v1 < 0)) continue;
        const a = cellToVert[cellIdx(i - 1, j - 1, k)];
        const b = cellToVert[cellIdx(i, j - 1, k)];
        const c = cellToVert[cellIdx(i, j, k)];
        const d = cellToVert[cellIdx(i - 1, j, k)];
        if (a < 0 || b < 0 || c < 0 || d < 0) continue;
        if (v0 < 0) {
          indices.push(a, b, c, a, c, d);
        } else {
          indices.push(a, c, b, a, d, c);
        }
      }
    }
  }

  // Build vertex neighbor graph for 2-pass Laplacian smoothing (silky-smooth clay finish)
  const vertCount = verts.length / 3;
  const neighbors: number[][] = Array.from({ length: vertCount }, () => []);
  const addEdge = (u: number, v: number) => {
    if (!neighbors[u].includes(v)) neighbors[u].push(v);
    if (!neighbors[v].includes(u)) neighbors[v].push(u);
  };
  for (let t = 0; t < indices.length; t += 3) {
    const i0 = indices[t];
    const i1 = indices[t + 1];
    const i2 = indices[t + 2];
    addEdge(i0, i1);
    addEdge(i1, i2);
    addEdge(i2, i0);
  }

  let current = new Float32Array(verts);
  let next = new Float32Array(verts.length);
  const alpha = 0.36;

  for (let pass = 0; pass < 2; pass++) {
    for (let v = 0; v < vertCount; v++) {
      const nb = neighbors[v];
      if (nb.length === 0) {
        next[v * 3] = current[v * 3];
        next[v * 3 + 1] = current[v * 3 + 1];
        next[v * 3 + 2] = current[v * 3 + 2];
        continue;
      }
      let ax = 0;
      let ay = 0;
      let az = 0;
      for (let n = 0; n < nb.length; n++) {
        const ni = nb[n] * 3;
        ax += current[ni];
        ay += current[ni + 1];
        az += current[ni + 2];
      }
      const inv = 1 / nb.length;
      const vi = v * 3;
      next[vi] = current[vi] + (ax * inv - current[vi]) * alpha;
      next[vi + 1] = current[vi + 1] + (ay * inv - current[vi + 1]) * alpha;
      next[vi + 2] = current[vi + 2] + (az * inv - current[vi + 2]) * alpha;
    }
    const tmp = current;
    current = next;
    next = tmp;
  }

  // Paint soft pink clay vertex colors (pastel pink coat + cream-pink muzzle + dusty-rose cleft/nostril tint + rosy blush)
  const colors = new Float32Array(vertCount * 3);
  const coatColor = new THREE.Color(0xf4adc6);
  const bellyWarmColor = new THREE.Color(0xffd9e7);
  const muzzleColor = new THREE.Color(0xfff0f6);
  const creaseColor = new THREE.Color(0xa85574);
  const blushColor = new THREE.Color(0xff79a6);
  const tmpColor = new THREE.Color();

  for (let v = 0; v < vertCount; v++) {
    const x = current[v * 3];
    const y = current[v * 3 + 1];
    const z = current[v * 3 + 2];
    const az = Math.abs(z);

    // Subtle warm belly lightness
    const bellyFactor = smoothstep(0.45, 0.12, y) * smoothstep(0.65, -0.35, x) * 0.45;
    tmpColor.copy(coatColor).lerp(bellyWarmColor, bellyFactor);

    // Subtle rosy pink cheek blush right below eye line
    const blushDist = Math.hypot((x - 0.67) / 0.12, (y - 1.04) / 0.08, (az - 0.39) / 0.12);
    const blushMask = smoothstep(1.0, 0.2, blushDist) * 0.42;
    tmpColor.lerp(blushColor, blushMask);

    // Creamy tan rounded-square muzzle patch
    const mDist = sdRoundBox(x, y, az, 0.9, 0.99, 0, 0.13, 0.115, 0.145, 0.065);
    const muzzleMask = smoothstep(0.032, -0.012, mDist);
    tmpColor.lerp(muzzleColor, muzzleMask);

    // Darker mocha shading tucked inside the sculpted vertical cleft & nostril dimples
    const cleftD = sdCapsule(x, y, az, 1.09, 0.85, 0, 1.07, 1.01, 0, 0.022);
    const nostrilD = sdEllipsoid(x, y, az, 1.075, 1.035, 0.068, 0.04, 0.028, 0.034);
    const creaseMask =
      Math.max(smoothstep(0.022, -0.004, cleftD), smoothstep(0.02, -0.004, nostrilD)) * 0.78;
    tmpColor.lerp(creaseColor, creaseMask);

    colors[v * 3] = tmpColor.r;
    colors[v * 3 + 1] = tmpColor.g;
    colors[v * 3 + 2] = tmpColor.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(current, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Finds the exact clay surface point along a ray starting outside and stepping inward
 * so eyes, ears, and orange sit flush on the sculpted SDF with zero gap.
 */
function projectOntoSurface(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number
): THREE.Vector3 {
  let t = 0;
  for (let s = 0; s < 24; s++) {
    const d = capybaraSdf(ox + dx * t, oy + dy * t, oz + dz * t);
    t += d;
    if (Math.abs(d) < 0.001) break;
  }
  return new THREE.Vector3(ox + dx * t, oy + dy * t, oz + dz * t);
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.08,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(150, 82, 108, 0.38)');
    grad.addColorStop(0.55, 'rgba(205, 134, 162, 0.14)');
    grad.addColorStop(1, 'rgba(255, 245, 249, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCupEmblemTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#FFF7FA';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = '#C94F83';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 48, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#C94F83';
    ctx.font = 'bold 34px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Quẻ', size / 2, size / 2 + 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPinkCapybaraRig(options?: {
  withFortuneCup?: boolean;
  maxAnisotropy?: number;
}): Capybara3DRig {
  const withFortuneCup = Boolean(options?.withFortuneCup);
  const maxAnisotropy = options?.maxAnisotropy ?? 4;

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Soft matte pastel pink clay finish with vertex colors
  const clayBodyMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.72,
      metalness: 0.0,
      sheen: 0.34,
      sheenRoughness: 0.68,
      sheenColor: new THREE.Color(0xffedf4),
    })
  );

  const earOuterMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xee9fbe,
      roughness: 0.74,
      metalness: 0.0,
    })
  );

  const earInnerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb85e81,
      roughness: 0.78,
      metalness: 0.0,
    })
  );

  const eyeBeadMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x361c26,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    })
  );

  const tangerineMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xff8b24,
      roughness: 0.34,
      metalness: 0.0,
      clearcoat: 0.48,
      clearcoatRoughness: 0.25,
    })
  );

  const leafGreenMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x67b64a,
      roughness: 0.46,
      metalness: 0.0,
    })
  );

  const root = new THREE.Group();

  // Contact shadow disc grounded at y = 0.004
  const shadowTex = createContactShadowTexture();
  shadowTex.anisotropy = maxAnisotropy;
  textures.push(shadowTex);
  const contactShadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
    })
  );
  const contactShadow = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(2.4, 1.85)),
    contactShadowMat
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.004;
  root.add(contactShadow);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // 1. Sculpted Seamless Clay Body + Head + Legs + Snout
  const clayBodyGeo = trackGeo(createClayCapybaraBodyGeometry());
  const clayBodyMesh = new THREE.Mesh(clayBodyGeo, clayBodyMat);
  clayBodyMesh.castShadow = true;
  clayBodyMesh.receiveShadow = true;
  bodyGroup.add(clayBodyMesh);

  // 2. Cute Glossy Dark-Chocolate Bead Eyes projected directly onto cheek surface
  const eyeGeo = trackGeo(new THREE.SphereGeometry(0.056, 18, 16));
  const eyeSurf = projectOntoSurface(0.67, 1.2, 0.72, 0, 0, -1);

  const eyeL = new THREE.Mesh(eyeGeo, eyeBeadMat);
  eyeL.scale.set(0.95, 1.08, 0.56);
  eyeL.rotation.y = 0.42;
  eyeL.position.set(eyeSurf.x, eyeSurf.y, eyeSurf.z - 0.008);
  bodyGroup.add(eyeL);

  const eyeR = new THREE.Mesh(eyeGeo, eyeBeadMat);
  eyeR.scale.set(0.95, 1.08, 0.56);
  eyeR.rotation.y = -0.42;
  eyeR.position.set(eyeSurf.x, eyeSurf.y, -(eyeSurf.z - 0.008));
  bodyGroup.add(eyeR);

  // 3. Cute Rounded Cupped Ears on upper back corners of head
  const outerEarGeo = trackGeo(new THREE.SphereGeometry(0.118, 18, 16));
  const innerEarGeo = trackGeo(new THREE.SphereGeometry(0.072, 14, 12));
  const earSurf = projectOntoSurface(0.35, 1.65, 0.28, 0, -1, 0);

  const makeEar = (zSign: number) => {
    const ear = new THREE.Group();
    ear.position.set(earSurf.x, earSurf.y + 0.02, zSign * earSurf.z);
    ear.rotation.x = zSign * 0.42;
    ear.rotation.z = 0.16;

    const outer = new THREE.Mesh(outerEarGeo, earOuterMat);
    outer.scale.set(0.6, 1.04, 0.9);
    outer.castShadow = true;
    ear.add(outer);

    const inner = new THREE.Mesh(innerEarGeo, earInnerMat);
    inner.scale.set(0.42, 0.88, 0.76);
    inner.position.set(0.032, -0.008, zSign * 0.015);
    ear.add(inner);

    bodyGroup.add(ear);
    return ear;
  };
  const earL = makeEar(1);
  const earR = makeEar(-1);

  // 4. Glossy Tangerine Orange + Stem & Single Green Leaf perched on top crown
  const crownTop = projectOntoSurface(0.51, 1.8, 0, 0, -1, 0);
  const orangeGroup = new THREE.Group();
  orangeGroup.position.set(crownTop.x, crownTop.y + 0.125, 0);
  bodyGroup.add(orangeGroup);

  const orangeGeo = trackGeo(new THREE.SphereGeometry(0.165, 24, 20));
  const orangeMesh = new THREE.Mesh(orangeGeo, tangerineMat);
  orangeMesh.scale.set(1.06, 0.84, 1.06);
  orangeMesh.castShadow = true;
  orangeGroup.add(orangeMesh);

  const stemGeo = trackGeo(new THREE.CapsuleGeometry(0.018, 0.06, 8, 10));
  const stemMesh = new THREE.Mesh(stemGeo, leafGreenMat);
  stemMesh.position.set(0, 0.145, 0);
  stemMesh.rotation.z = 0.1;
  orangeGroup.add(stemMesh);

  const leafGeo = trackGeo(new THREE.SphereGeometry(0.072, 14, 12));
  const leafMesh = new THREE.Mesh(leafGeo, leafGreenMat);
  leafMesh.scale.set(1.42, 0.32, 0.68);
  leafMesh.position.set(0.076, 0.16, 0);
  leafMesh.rotation.z = 0.24;
  leafMesh.castShadow = true;
  orangeGroup.add(leafMesh);

  // 5. Optional 3D Pink & Gold Fortune Shaker Cup ("Ống quẻ") beside the Capybara
  let fortuneCupGroup: THREE.Group | undefined;
  let sticksGroup: THREE.Group | undefined;

  if (withFortuneCup) {
    fortuneCupGroup = new THREE.Group();
    fortuneCupGroup.position.set(0.76, 0.42, 0.62);
    fortuneCupGroup.rotation.z = -0.08;
    root.add(fortuneCupGroup);

    const cupBodyMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffe5ef,
        roughness: 0.38,
        metalness: 0.04,
        clearcoat: 0.3,
      })
    );
    const cupRimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf48eb5,
        roughness: 0.42,
        metalness: 0.06,
      })
    );
    const stickPinkMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf290b5,
        roughness: 0.5,
      })
    );
    const stickGoldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf7c35c,
        roughness: 0.32,
        metalness: 0.35,
      })
    );

    const cupCylinderGeo = trackGeo(new THREE.CylinderGeometry(0.22, 0.16, 0.6, 24));
    const cupMesh = new THREE.Mesh(cupCylinderGeo, cupBodyMat);
    cupMesh.castShadow = true;
    cupMesh.receiveShadow = true;
    fortuneCupGroup.add(cupMesh);

    const cupRimGeo = trackGeo(new THREE.TorusGeometry(0.225, 0.032, 12, 26));
    const cupRim = new THREE.Mesh(cupRimGeo, cupRimMat);
    cupRim.rotation.x = Math.PI / 2;
    cupRim.position.y = 0.29;
    fortuneCupGroup.add(cupRim);

    const emblemTex = createCupEmblemTexture();
    emblemTex.anisotropy = maxAnisotropy;
    textures.push(emblemTex);
    const emblemMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: emblemTex,
        roughness: 0.4,
      })
    );
    const emblemGeo = trackGeo(new THREE.CircleGeometry(0.12, 20));
    const emblemMesh = new THREE.Mesh(emblemGeo, emblemMat);
    emblemMesh.position.set(0, -0.02, 0.195);
    fortuneCupGroup.add(emblemMesh);

    sticksGroup = new THREE.Group();
    sticksGroup.position.y = 0.2;
    fortuneCupGroup.add(sticksGroup);

    const stickGeo = trackGeo(new THREE.CapsuleGeometry(0.022, 0.34, 6, 10));
    const stickConfigs = [
      { x: -0.07, z: 0.02, rz: 0.2, rx: 0.08, mat: stickPinkMat, y: 0.12 },
      { x: -0.01, z: -0.03, rz: 0.04, rx: -0.1, mat: stickGoldMat, y: 0.17 },
      { x: 0.05, z: 0.03, rz: -0.15, rx: 0.06, mat: stickPinkMat, y: 0.13 },
      { x: 0.09, z: -0.03, rz: -0.24, rx: -0.08, mat: stickGoldMat, y: 0.09 },
    ];
    for (const sc of stickConfigs) {
      const stick = new THREE.Mesh(stickGeo, sc.mat);
      stick.position.set(sc.x, sc.y, sc.z);
      stick.rotation.set(sc.rx, 0, sc.rz);
      stick.castShadow = true;
      sticksGroup.add(stick);
    }
  }

  return {
    root,
    bodyGroup,
    ears: { left: earL, right: earR },
    orangeGroup,
    fortuneCupGroup,
    sticksGroup,
    contactShadow,
    dispose: () => {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
    },
  };
}
