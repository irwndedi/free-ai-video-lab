import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function homefront(T, scene) {
  const { Mesh, BoxGeometry, PlaneGeometry, CylinderGeometry, SphereGeometry, ShapeGeometry, Shape,
    MeshStandardMaterial, MeshBasicMaterial, CanvasTexture, SRGBColorSpace, Matrix4, Vector3,
    Quaternion, Euler, Float32BufferAttribute, DoubleSide } = T;

  const makeTex = (a, b, c) => {
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256;
    const g = cv.getContext('2d'), lg = g.createLinearGradient(0, 0, 0, 256);
    lg.addColorStop(0, a); lg.addColorStop(.55, b); lg.addColorStop(1, c);
    g.fillStyle = lg; g.fillRect(0, 0, 64, 256);
    const rg = g.createRadialGradient(32, 150, 2, 32, 150, 95);
    rg.addColorStop(0, 'rgba(255,255,225,.6)'); rg.addColorStop(1, 'rgba(255,200,80,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 64, 256);
    const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; return t;
  };
  const winTex = makeTex('#fff3c8', '#ffc95f', '#e98a1f');
  const doorTex = makeTex('#ffe3a3', '#f3a63c', '#8e4a12');

  const teakDark=new MeshStandardMaterial({color:0x542e24});
  const cream = new MeshStandardMaterial({ color: 0xf4e7c7, roughness: .92 });
  const teal = new MeshStandardMaterial({ color: 0x2f7f78, roughness: .72 });
  const tealDark = new MeshStandardMaterial({ color: 0x145b57, roughness: .8 });
  const trim = new MeshStandardMaterial({ color: 0xfff8e7, roughness: .8 });
  const teak = new MeshStandardMaterial({ color: 0x4a2b1b, roughness: .65 });
  const brass = new MeshStandardMaterial({ color: 0xd9a441, roughness: .35, metalness: .75 });
  const terra = new MeshStandardMaterial({ color: 0xb7522f, roughness: .88 });
  const terraDark = new MeshStandardMaterial({ color: 0x8f3d23, roughness: .9 });
  const tile = new MeshStandardMaterial({ color: 0xd9b48c, roughness: .85 });
  const tile2 = new MeshStandardMaterial({ color: 0xe4c6a1, roughness: .85 });
  const grout = new MeshStandardMaterial({ color: 0xb08a68, roughness: .95 });
  const curtain = new MeshStandardMaterial({ color: 0x3fb8ac, roughness: .8 });
  const shade = new MeshStandardMaterial({ color: 0x1d6f68, roughness: .6, side: DoubleSide });
  const silhouette = new MeshStandardMaterial({ color: 0x2a1a12, roughness: .9 });
  const coral = new MeshStandardMaterial({ color: 0xef6a5a, roughness: .7 });
  const yellow = new MeshStandardMaterial({ color: 0xf4c84a, roughness: .7 });
  const blue = new MeshStandardMaterial({ color: 0x4aa6d8, roughness: .7 });
  const gold = new MeshBasicMaterial({ fog:false, map: winTex, toneMapped: false });
  const doorGlow = new MeshBasicMaterial({ fog:false, map: doorTex, toneMapped: false });
  const bulb = new MeshBasicMaterial({ color: 0xffd98a, toneMapped: false });

  const pc = document.createElement('canvas'); pc.width = 128; pc.height = 96;
  const pg = pc.getContext('2d');
  pg.fillStyle = '#f7e9c9'; pg.fillRect(0, 0, 128, 96);
  pg.strokeStyle = '#1c5d58'; pg.lineWidth = 8; pg.strokeRect(4, 4, 120, 88);
  pg.fillStyle = '#1c5d58'; pg.font = 'bold 56px Georgia'; pg.textAlign = 'center';
  pg.textBaseline = 'middle'; pg.fillText('17', 64, 50);
  const plaqueTex = new CanvasTexture(pc); plaqueTex.colorSpace = SRGBColorSpace;
  const plaque = new MeshStandardMaterial({ map: plaqueTex, roughness: .7 });

  const buckets = new Map();
  const add = (g, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    g.applyMatrix4(new Matrix4().compose(new Vector3(x, y, z),
      new Quaternion().setFromEuler(new Euler(rx, ry, rz)), new Vector3(sx, sy, sz)));
    if (g.index) g = g.toNonIndexed();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) g.setAttribute('uv', new Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push(g);
  };
  const box = (w, h, d, m, x, y, z, rx = 0, ry = 0, rz = 0) => add(new BoxGeometry(w, h, d), m, x, y, z, rx, ry, rz);

  box(6, 3.05, .35, cream, 0, 1.525, -1.675);
  for(const s of [-1,1])box(2.28,.78,.05,teal,1.86*s,.39,-1.472);
  for (let x = -2.9; x <= 2.9; x += .2) if(Math.abs(x)>.67)box(.022, .7, .03, tealDark, x, .38, -1.444);
  for(const s of [-1,1])box(2.28,.1,.09,trim,1.86*s,.84,-1.44);
  box(6, .09, .09, trim, 0, .045, -1.45);
  box(.13, 3.05, .13, trim, -2.96, 1.525, -1.44);
  box(.13, 3.05, .13, trim, 2.96, 1.525, -1.44);

  add(new PlaneGeometry(1.32, 2.34), doorGlow, 0, 1.37, -1.49);
  box(.12, 2.46, .14, tealDark, -.72, 1.37, -1.44);
  box(.12, 2.46, .14, tealDark, .72, 1.37, -1.44);
  box(1.56, .12, .14, tealDark, 0, 2.6, -1.44);
  box(1.5, .06, .2, teak, 0, .23, -1.4);

  const a = 1.62, ca = Math.cos(a), sa = Math.sin(a), hx = .66, hz = -1.42;
  const dp = (lx, ly, lz) => ({ x: hx + lx * ca + lz * sa, y: 1.36 + ly, z: hz - lx * sa + lz * ca });
  const dc = dp(-.6, 0, 0);
  box(1.2, 2.3, .07, teak, dc.x, dc.y, dc.z, 0, a, 0);
  for (const f of [-1, 1]) for (const px of [-.32, -.88]) for (const py of [-.55, .55]) {
    const p = dp(px, py, .045 * f);
    box(.42, .8, .045, teakDark, p.x, p.y, p.z, 0, a, 0);
  }
  const kn = dp(-1.08, -.51, .075);
  add(new SphereGeometry(.04, 12, 8), brass, kn.x, kn.y, kn.z);

  const win = (cx) => {
    const w = 1.61, h = 1.48, cy = 1.63;
    box(w + .26, .12, .2, teak, cx, cy - h / 2 - .04, -1.43);
    box(w + .22, .1, .14, teak, cx, cy + h / 2 + .04, -1.43);
    box(.11, h + .18, .14, teak, cx - w / 2 - .05, cy, -1.43);
    box(.11, h + .18, .14, teak, cx + w / 2 + .05, cy, -1.43);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const pw = (w - .14) / 3, ph = (h - .14) / 2;
      add(new PlaneGeometry(pw - .03, ph - .03), gold, cx + (i - 1) * pw, cy + (j - .5) * ph, -1.472);
    }
    box(.055, h, .07, teak, cx, cy, -1.435);
    box(w, .055, .07, teak, cx, cy, -1.435);
    box(w + .34, .06, .07, teak, cx, cy + h / 2 + .12, -1.43);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++)
      box(.085, h - .16, .07, curtain, cx + s * (w / 2 - .13 + k * .025), cy - .06, -1.405, 0, 0, s * .035);
    for(let k=-2;k<=2;k++)add(new SphereGeometry(.055,10,7),tealDark,cx-.16+.073*k,cy-.316-.038*Math.abs(k),-1.435,0,0,-k*.48,1,2.8,1);
    add(new CylinderGeometry(.045, .085, .24, 8), silhouette, cx - .16, cy - .57, -1.462);
  };
  win(-1.81); win(1.81);

  const tri = new Shape(); tri.moveTo(-3, 3.05); tri.lineTo(3, 3.05); tri.lineTo(0, 4.3); tri.lineTo(-3, 3.05);
  add(new ShapeGeometry(tri), cream, 0, 0, -1.52);
  for (const s of [-1, 1]) box(3.74, .09, .1, trim, s * 1.73, 3.675, -1.47, 0, 0, -s * .343);
  for (const s of [-1, 1]) {
    box(.38, .32, .1, trim, s * 1.15, 3.48, -1.46);
    for (let k = -1; k <= 1; k++) box(.28, .05, .04, tealDark, s * 1.15, 3.48 + k * .08, -1.4);
  }

  for (const s of [-1, 1]) {
    box(3.74, .12, 2.3, terra, s * 1.76, 3.675, -2.2, 0, 0, -s * .343);
    for (let z = -3.15; z <= -1.15; z += .18)
      add(new CylinderGeometry(.035, .035, 3.5, 6), terraDark, s * 1.76, 3.68, z, 0, 0, -s * 1.912);
    box(3.74, .1, .12, trim, s * 1.76, 3.675, -1.08, 0, 0, -s * .343);
  }
  add(new CylinderGeometry(.09, .09, 2.4, 8), terraDark, 0, 4.3, -2.2, Math.PI / 2, 0, 0);
  box(6.2, .1, 2.25, terra, 0, 3.03, -.4, .03, 0, 0);
  box(6.3, .09, .1, trim, 0, 2.99, .68);
  for (const s of [-1, 1]) box(.1, .1, 2.2, teak, s * 2.76, 3.0, -.4);

  box(6, .2, 2.02, grout, 0, .1, -.49);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++)
    box(.46, .03, .46, (i + j) % 2 ? tile : tile2, -2.75 + i * .5, .215, -1.3 + j * .5);
  box(6.2, .1, .44, tile2, 0, .05, .72);
  box(6.2, .06, .08, teak, 0, .11, .94);

  for (const s of [-1, 1]) {
    const x = s * 2.76;
    box(.32, .08, .32, tealDark, x, .24, .28);
    box(.22, 2.6, .22, teal, x, 1.58, .28);
    box(.3, .08, .3, tealDark, x, 2.92, .28);
    box(.26, .06, .26, trim, x, 3.0, .28);
    box(.27, .035, .27, trim, x, 1.02, .28);
    box(.27, .035, .27, trim, x, 2.14, .28);
  }

  add(new CylinderGeometry(.012, .012, .18, 6), teak, 0, 3.02, 0);
  add(new CylinderGeometry(.07, .21, .2, 12, 1, true), shade, 0, 2.95, 0);
  add(new SphereGeometry(.07, 16, 12), bulb, 0, 2.84, 0);

  for (const s of [-1, 1]) {
    box(.13, .22, .05, teak, s * .9, 2.42, -1.44);
    box(.06, .05, .14, brass, s * .9, 2.45, -1.37);
    add(new SphereGeometry(.045, 10, 8), bulb, s * .9, 2.47, -1.29);
    add(new CylinderGeometry(.02, .09, .1, 8, 1, true), shade, s * .9, 2.54, -1.29);
  }

  box(.42, .34, .05, teak, 2.25, 2.55, -1.44);
  add(new PlaneGeometry(.34, .26), plaque, 2.25, 2.55, -1.41);

  const flip = (x, z, rot, m) => {
    add(new SphereGeometry(.13, 10, 8), m, x, .235, z, 0, rot, 0, 1, .14, 1.9);
    for (const s of [-1, 1]) {
      const lx = s * .06, lz = .02;
      box(.025, .018, .14, tealDark, x + lx * Math.cos(rot) + lz * Math.sin(rot), .252,
        z - lx * Math.sin(rot) + lz * Math.cos(rot), 0, rot + s * .45, 0);
    }
  };
  flip(2.18, .16, .4, coral); flip(2.45, .28, -.5, yellow);
  flip(2.68, .05, .9, blue); flip(2.3, .4, 1.8, curtain);

  for (const [mat, geos] of buckets) {
    const merged = mergeGeometries(geos, false);
    if (!merged) continue;
    const mesh = new Mesh(merged, mat);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
  }
  scene.updateMatrixWorld(true);
}
