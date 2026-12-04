/* ════════════════════════════════════════════════════════════════════
 *  scene.js  –  Christmas Paper Pop-Up Book   (Three.js r170+)
 *
 *  Fully procedural craft-style scene module.
 *  Imports:  bare "three" (resolved by import-map)
 *            ./lib/paperkit-3d.js  (optional – FlapSpring swap-in)
 *
 *  API:  createVillage(canvas) → { setOpen, orbit, resize, draw, dispose }
 *        draw(seconds, dt)  – seconds elapsed from page init; owns render.
 *        Created initially FOLDED; caller sets open when ready.
 *
 *  Mood-cycle period: 180 s per segment × 4 = 720 s full loop.
 *  Segments: Warm-Sunset → Candle-Evening → Starry-Night → Rosy-Dawn
 * ════════════════════════════════════════════════════════════════════ */
import * as THREE from 'three';
import { FlapSpring } from './lib/paper-motion.js';
import { paperTextures } from './lib/paperkit-3d.js';

/* ================================================================
 *  §1  CONSTANTS & COLOUR PALETTE
 * ================================================================ */
function pointPrint(kind){
  const c=document.createElement('canvas');c.width=c.height=40;const ctx=c.getContext('2d');
  if(kind==='flake'){
    ctx.fillStyle='rgba(255,250,238,.92)';ctx.beginPath();ctx.arc(20,20,11,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(255,250,238,.8)';ctx.lineCap='round';ctx.lineWidth=4;
    for(let i=0;i<6;i++){let a=i*Math.PI/3;ctx.beginPath();ctx.moveTo(20,20);ctx.lineTo(20+17*Math.cos(a),20+17*Math.sin(a));ctx.stroke();}
  }else{
    const g=ctx.createRadialGradient(20,20,1,20,20,19);
    g.addColorStop(0,kind==='shadow'?'rgba(103,67,105,.48)':'rgba(255,220,193,.96)');g.addColorStop(1,'rgba(255,230,210,0)');ctx.fillStyle=g;ctx.fillRect(0,0,40,40);
  }
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;return map;
}
const PAPER    = 0.014;          // single-sheet thickness
const PAGE_W   = 3.3;           // half-width of one page
const PAGE_D   = 4.2;           // page depth (z-extent)
const LAYERS   = 7;             // visible stacked-leaf edges
const MOOD_SEG = 180;           // seconds per mood segment
const MOOD_CYC = MOOD_SEG * 4;  // full cycle 720 s

const P = {
  /* pages */
  pageFront: 0xfff8e7, pageEdge: 0xf0dbb8, pageBack: 0xeee0c8,
  crease: 0xe8d0a8, pageLine: 0xddc8a0,
  /* tree */
  treeA: 0x26612a, treeB: 0x358738, treeC: 0x48a04a, treeD: 0x5aad55,
  treeSnow: 0xeef4fa, trunk: 0x6b3a1f,
  star: 0xffd700,
  /* ornaments */
  ornRed: 0xcc2244, ornGold: 0xd4a017, ornBlue: 0x3366bb,
  ornSilver: 0xc8c8d4, ornWhite: 0xf8f0e8,
  /* santa */
  santaRed: 0xcc1818, santaWhite: 0xf8f4ee, santaSkin: 0xffc8a0,
  santaCheek: 0xff9999, santaBelt: 0x1a1a1a, santaBuckle: 0xd4a017,
  santaBoot: 0x2a1a0a, sack: 0x8b6b2a,
  /* snowman */
  snowBody: 0xf2f6ff, coal: 0x1a1a1a, carrot: 0xff7722,
  hatBlack: 0x1a1a1a, scarf: 0xcc2244, scarfStripe: 0x228844,
  /* cottage */
  wall: 0xa07840, roofTile: 0x8b3a1a, door: 0x5a3010,
  winGlow: 0xffcc44, chimney: 0x884422, roofSnow: 0xeef4fa,
  /* gifts */
  giftR: 0xdd2244, giftG: 0x228844, giftB: 0x2244bb,
  giftGold: 0xddaa22, ribbon: 0xf8f0e0,
  /* particles */
  snow: 0xf0f4ff, smoke: 0xd8d8d8,
};

/* ================================================================
 *  §2  MATERIAL & GEOMETRY HELPERS
 * ================================================================ */
const _mc = new Map();
function mt(hex, o = {}) {
  const k = `${hex}|${o.ri||''}${o.em||0}${o.mt||0}${o.si||''}${o.tr||''}`;
  if (_mc.has(k)) return _mc.get(k);
  const m = new THREE.MeshStandardMaterial({
    color: hex,
    roughness : o.ri  ?? 0.92,
    metalness : o.mt  ?? 0.0,
    flatShading: true,
    side: o.si === 2 ? THREE.DoubleSide : THREE.FrontSide,
    emissive: o.em ?? 0x000000,
    emissiveIntensity: o.ei ?? 0,
    transparent: !!o.tr,
    opacity: o.op ?? 1,
  });
  _mc.set(k, m);
  return m;
}

function bx(w, h, d, c, o) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mt(c, o)); }
function cy(rt, rb, h, s, c, o) { return new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, s), mt(c, o)); }
function cn(r, h, s, c, o) { return new THREE.Mesh(new THREE.ConeGeometry(r, h, s), mt(c, o)); }
function sp(r, ws, hs, c, o) { return new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), mt(c, o)); }

function place(mesh,opts){mesh.position.copy(opts.position);return mesh;}
function grp(...ch) { const g = new THREE.Group(); ch.forEach(c => g.add(c)); return g; }

/** Extruded 5-point star */
function starGeo(R, r, depth) {
  const sh = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    i === 0 ? sh.moveTo(Math.cos(a) * rad, Math.sin(a) * rad)
            : sh.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  sh.closePath();
  return new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false });
}

/* ================================================================
 *  §3  FLAPSPRING  (fold physics – paperkit-3d swap point)
 * ================================================================ */
/* ================================================================
 *  §4  BOOK BASE  (layered pages, spine, border deco)
 * ================================================================ */
function buildBook() {
  const root = new THREE.Group();
  const rPiv = new THREE.Group();      // right-page pivot at x = 0
  const lPiv = new THREE.Group();      // left-page pivot

  /* stacked leaf layers */
  for (let i = 0; i < LAYERS; i++) {
    const sh = i * 0.012;
    const w = PAGE_W - sh;
    const d = PAGE_D - sh * 0.5;
    const y = -i * PAPER;
    const c = i === 0 ? P.pageFront : P.pageEdge;

    const rp = bx(w, PAPER, d, c, { si: 2 });
    rp.position.set(w / 2, y, 0);
    rPiv.add(rp);

    const lp = bx(w, PAPER, d, c, { si: 2 });
    lp.position.set(-w / 2, y, 0);
    lPiv.add(lp);
  }

  /* decorative border line on top pages */

  for (const [pivot, sign] of [[rPiv, 1], [lPiv, -1]]) {
    const lineMat=mt(0xb98389); const w=PAGE_W-.34, d=PAGE_D-.34, x=sign*PAGE_W/2;
    const horizontal=new THREE.BoxGeometry(w,.003,.025),vertical=new THREE.BoxGeometry(.025,.003,d);
    for(const side of [-1,1]){
      const h=new THREE.Mesh(horizontal,lineMat);h.position.set(x,.017,side*d/2);pivot.add(h);
      const v=new THREE.Mesh(vertical,lineMat);v.position.set(x+side*w/2,.017,0);pivot.add(v);
    }

    /* holly sprigs at outer corners */
    for (const zs of [-1, 1]) {
      const hol = buildHolly();
      hol.scale.setScalar(0.6);
      hol.position.set(sign * (PAGE_W - 0.35), PAPER * 0.5, zs * (PAGE_D / 2 - 0.35));
      hol.rotation.y = sign * zs * 0.6;
      pivot.add(hol);
    }
  }

  /* spine ridge */
  const spine = bx(0.09, PAPER * LAYERS * 1.4, PAGE_D + 0.08, P.crease, { si: 2 });
  spine.position.y = -PAPER * LAYERS * 0.5;
  root.add(spine);

  root.add(rPiv, lPiv);
  return { root, rPiv, lPiv };
}

/** tiny holly decoration */
function buildHolly() {
  const g = new THREE.Group();
  const lf1 = sp(0.06, 4, 3, P.treeA);
  lf1.scale.set(1, 0.35, 2.2); lf1.rotation.z = 0.3;
  const lf2 = sp(0.06, 4, 3, P.treeB);
  lf2.scale.set(1, 0.35, 2.2); lf2.rotation.z = -0.3; lf2.position.x = 0.045;
  const b1 = sp(0.022, 4, 3, P.ornRed);
  b1.position.set(0.02, 0.01, 0.04);
  const b2 = sp(0.018, 4, 3, P.ornRed);
  b2.position.set(0.04, 0.01, 0.02);
  g.add(lf1, lf2, b1, b2);
  return g;
}

/* ================================================================
 *  §5  CHRISTMAS TREE  (4 cone tiers, ornaments, garland, star)
 * ================================================================ */
function buildTree() {
  const g = new THREE.Group(); const lights=[];
  const trunk=bx(.25,.54,.22,0x81564a);trunk.position.y=.27;g.add(trunk);
  const tiers=[[.99,.52,1.12,0x226656],[.80,1.04,.96,0x2e8062],[.59,1.5,.85,0x42987a],[.37,1.93,.73,0x69ac82]];
  const twig=(w,h)=>{const s=new THREE.Shape();s.moveTo(0,h);s.bezierCurveTo(.27*w,.68*h,.44*w,.40*h,.90*w,.17*h);s.quadraticCurveTo(1.13*w,.03*h,.95*w,0);s.quadraticCurveTo(.75*w,-.08*h,.59*w,.032*h);s.quadraticCurveTo(.4*w,-.15*h,.19*w,-.025*h);s.quadraticCurveTo(0,-.165*h,-.19*w,-.025*h);s.quadraticCurveTo(-.4*w,-.15*h,-.59*w,.032*h);s.quadraticCurveTo(-.75*w,-.08*h,-.95*w,0);s.quadraticCurveTo(-1.13*w,.03*h,-.90*w,.17*h);s.bezierCurveTo(-.44*w,.40*h,-.27*w,.68*h,0,h);return s;};
  function cut(s,hex,depth=.036){const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:6}),[mt(hex),mt(0x365448)]);return mesh;}
  const inks=[0xe85d68,0xf0bd59,0x84c7ce,0xf4d1b1,0xc695c0];
  for(const [angle,k] of [[-.14,0],[1.39,1],[3.0,2],[4.54,3]]){
    const side=new THREE.Group();side.rotation.y=angle;g.add(side);
    tiers.forEach(([w,y,h,c],j)=>{
      const z=.07+(3-j)*.051; const t=cut(twig(w,h),c);t.position.set(0,y,z);side.add(t);
      const snowShape=new THREE.Shape();snowShape.moveTo(-.89*w,y+.052);snowShape.quadraticCurveTo(-.45*w,y-.01,0,y+.08);snowShape.quadraticCurveTo(.52*w,y+.167,.89*w,y+.065);snowShape.quadraticCurveTo(.72*w,y-.07,.53*w,y+.005);snowShape.quadraticCurveTo(.22*w,y-.101,0,y-.023);snowShape.quadraticCurveTo(-.43*w,y-.085,-.89*w,y+.012);snowShape.closePath();const edge=cut(snowShape,0xffecd7,.018);edge.position.z=z+.03;side.add(edge);
      const count=j===3?3:5;
      for(let i=0;i<count;i++){
        const f=i/(count-1), x=(f*2-1)*w*.71,hy=y+.14+Math.sin(f*Math.PI)*h*.31, rr=(j===3?.043:.058)*(1+.12*Math.cos(i*7));
        const col=inks[(i*3+j+k)%inks.length];const glow=new THREE.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:.1});
        const bulb=new THREE.Mesh(new THREE.CylinderGeometry(rr,rr,.032,i%3===1?4:10),glow);bulb.rotation.x=Math.PI/2;bulb.rotation.y=(i%3===1?.2:0);bulb.position.set(x,hy,z+.087);side.add(bulb);lights.push(glow);
        const cap=bx(.027,.027,.023,0xf6d98e);cap.position.set(x,hy+rr+.009,z+.089);side.add(cap);
        const fleck=bx(.022,.013,.009,0xfff2d1);fleck.rotation.z=.36;fleck.position.set(x-.015,hy+.015,z+.107);side.add(fleck);
      }
    });
  }
  const star=new THREE.Mesh(starGeo(.24,.105,.055),new THREE.MeshLambertMaterial({color:0xffd473,emissive:0xf7ac43,emissiveIntensity:.45}));star.rotation.z=Math.PI/5;star.rotation.y=-.12;star.position.set(0,2.79,.16);g.add(star);
  g.userData.twinkle=(t)=>{lights.forEach((m,i)=>{m.emissiveIntensity=.10+.37*(.5+.5*Math.sin(t*(1.02+i%5*.13)+i*1.66));});star.material.emissiveIntensity=.54+.16*Math.sin(t*1.65);};
  g.position.set(0,0,-.27);return g;
}

/* ================================================================
 *  §6  SANTA CLAUS  (kind, visible eyes & beard, sack, waving)
 * ================================================================ */
function buildSanta() {
  const g = new THREE.Group();

  /* boots */
  const mkBoot = x => { const b = bx(0.14, 0.12, 0.2, P.santaBoot); b.position.set(x, 0.06, 0.04); return b; };
  g.add(mkBoot(-0.09), mkBoot(0.09));

  /* legs */
  for (const x of [-0.09, 0.09]) {
    const l = cy(0.055, 0.065, 0.24, 6, P.santaRed);
    l.position.set(x, 0.24, 0); g.add(l);
  }

  /* body */
  const body = cy(0.22, 0.26, 0.5, 8, P.santaRed);
  body.position.y = 0.64; g.add(body);

  /* coat trim bottom */
  const trim = cy(0.27, 0.27, 0.05, 8, P.santaWhite);
  trim.position.y = 0.42; g.add(trim);

  /* belt */
  const belt = cy(0.265, 0.265, 0.055, 8, P.santaBelt);
  belt.position.y = 0.52; g.add(belt);
  const buckle = bx(0.075, 0.055, 0.03, P.santaBuckle, { mt: 0.55 });
  buckle.position.set(0, 0.52, 0.265); g.add(buckle);

  /* coat trim top */
  const trimT = cy(0.23, 0.23, 0.04, 8, P.santaWhite);
  trimT.position.y = 0.88; g.add(trimT);

  /* head */
  const head = sp(0.19, 8, 6, P.santaSkin);
  head.position.y = 1.08; g.add(head);

  /* eye whites */
  for (const x of [-0.065, 0.065]) {
    const ew = sp(0.038, 5, 4, 0xffffff);
    ew.position.set(x, 1.12, 0.14); g.add(ew);
  }
  /* pupils */
  for (const x of [-0.065, 0.065]) {
    const ep = sp(0.022, 4, 4, P.coal);
    ep.position.set(x, 1.12, 0.165); g.add(ep);
    /* pupil gleam */
    const gl = sp(0.008, 3, 3, 0xffffff);
    gl.position.set(x + 0.01, 1.135, 0.18); g.add(gl);
  }

  /* cheeks */
  for (const x of [-0.1, 0.1]) {
    const ch = sp(0.032, 4, 4, P.santaCheek, { tr: true, op: 0.45 });
    ch.position.set(x, 1.06, 0.15); g.add(ch);
  }

  /* nose */
  const nose = sp(0.032, 5, 4, 0xffaa88);
  nose.position.set(0, 1.08, 0.18); g.add(nose);

  /* smile */
  const smilePts = [];
  for (let i = 0; i <= 8; i++) {
    const a = -0.5 + (i / 8) * 1.0;
    smilePts.push(new THREE.Vector3(Math.sin(a) * 0.06, 1.015 - Math.cos(a) * 0.015, 0.17));
  }
  g.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(smilePts),
    new THREE.LineBasicMaterial({ color: P.santaCheek })
  ));

  /* beard */
  const beard = cn(0.19, 0.32, 6, P.santaWhite);
  beard.rotation.x = Math.PI; beard.position.set(0, 0.88, 0.06); g.add(beard);
  /* beard volume (layered) */
  const beard2 = sp(0.16, 6, 4, P.santaWhite);
  beard2.scale.set(1.2, 0.8, 0.6); beard2.position.set(0, 0.96, 0.1); g.add(beard2);

  /* moustache */
  for (const x of [-0.055, 0.055]) {
    const mu = sp(0.045, 4, 3, P.santaWhite);
    mu.scale.set(1, 0.5, 0.65); mu.position.set(x, 1.02, 0.155); g.add(mu);
  }

  /* hat */
  const hatBrim = cy(0.21, 0.21, 0.035, 8, P.santaWhite);
  hatBrim.position.y = 1.22; g.add(hatBrim);
  const hatBody = cn(0.17, 0.38, 8, P.santaRed);
  hatBody.position.set(0.02, 1.43, 0); hatBody.rotation.z = 0.18; g.add(hatBody);
  const pompom = sp(0.055, 6, 4, P.santaWhite);
  pompom.position.set(0.08, 1.6, 0); g.add(pompom);

  /* left arm – holds sack (lowered) */
  const armL = cy(0.055, 0.045, 0.34, 6, P.santaRed);
  armL.position.set(-0.32, 0.7, 0); armL.rotation.z = 0.35; g.add(armL);
  const mitL = sp(0.05, 4, 4, P.santaWhite);
  mitL.position.set(-0.46, 0.55, 0); g.add(mitL);

  /* sack */
  const sackM = sp(0.22, 6, 5, P.sack);
  sackM.scale.set(1, 1.3, 0.75); sackM.position.set(-0.52, 0.6, 0); g.add(sackM);
  /* sack tie */
  const tie = cy(0.08, 0.08, 0.025, 6, P.santaRed);
  tie.position.set(-0.48, 0.82, 0); g.add(tie);

  /* right arm – waving (animated pivot) */
  const armPiv = new THREE.Group();
  armPiv.position.set(0.27, 0.86, 0);
  const armR = cy(0.055, 0.045, 0.34, 6, P.santaRed);
  armR.position.y = 0.17; armPiv.add(armR);
  const mitR = sp(0.05, 4, 4, P.santaWhite);
  mitR.position.y = 0.36; armPiv.add(mitR);
  armPiv.rotation.z = -0.9;
  g.add(armPiv);

  /* base tab */
  g.add(place(bx(0.45, PAPER, 0.28, P.pageFront), { position: new THREE.Vector3(0, 0, 0) }));

  g.position.set(1.67, 0, 0.65);
  g.scale.setScalar(1.02);
  return { group: g, wavePiv: armPiv };
}

/* ================================================================
 *  §7  SNOWMAN
 * ================================================================ */
function buildSnowman() {
  const g = new THREE.Group();

  /* body */
  g.add(place(sp(0.30, 8, 6, P.snowBody), { position: new THREE.Vector3(0, 0.30, 0) }));
  g.add(place(sp(0.23, 8, 6, P.snowBody), { position: new THREE.Vector3(0, 0.72, 0) }));
  g.add(place(sp(0.18, 8, 6, P.snowBody), { position: new THREE.Vector3(0, 1.06, 0) }));

  /* eyes */
  for (const x of [-0.055, 0.055]) {
    g.add(place(sp(0.022, 4, 3, P.coal), { position: new THREE.Vector3(x, 1.11, 0.15) }));
  }

  /* carrot nose */
  const noseC = cn(0.025, 0.14, 5, P.carrot);
  noseC.rotation.x = -Math.PI / 2; noseC.position.set(0, 1.06, 0.18); g.add(noseC);

  /* coal smile */
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.22;
    const d = sp(0.014, 3, 3, P.coal);
    d.position.set(Math.sin(a) * 0.085, 0.99 - Math.abs(a) * 0.02, 0.165);
    g.add(d);
  }

  /* buttons */
  for (let i = 0; i < 3; i++) {
    g.add(place(sp(0.02, 4, 3, P.coal), { position: new THREE.Vector3(0, 0.56 + i * 0.1, 0.22) }));
  }

  /* top hat */
  const brim = cy(0.16, 0.16, 0.02, 8, P.hatBlack); brim.position.y = 1.22; g.add(brim);
  const crown = cy(0.11, 0.11, 0.2, 8, P.hatBlack); crown.position.y = 1.33; g.add(crown);
  const hatBand = cy(0.115, 0.115, 0.03, 8, P.scarf); hatBand.position.y = 1.25; g.add(hatBand);

  /* scarf */
  const scarfBody = cy(0.21, 0.20, 0.06, 8, P.scarf); scarfBody.position.y = 0.88; g.add(scarfBody);
  const scarfTail = bx(0.045, 0.16, 0.03, P.scarf);
  scarfTail.position.set(0.16, 0.78, 0.07); scarfTail.rotation.z = 0.35; g.add(scarfTail);
  /* stripe on tail */
  const str1 = bx(0.048, 0.025, 0.032, P.scarfStripe);
  str1.position.set(0.17, 0.74, 0.07); str1.rotation.z = 0.35; g.add(str1);

  /* stick arms */
  for (const s of [-1, 1]) {
    const st = cy(0.014, 0.01, 0.38, 4, P.trunk);
    st.position.set(s * 0.32, 0.74, 0); st.rotation.z = s * Math.PI / 4; g.add(st);
    /* twig */
    const tw = cy(0.008, 0.005, 0.1, 3, P.trunk);
    tw.position.set(s * 0.46, 0.92, 0); tw.rotation.z = s * 0.5; g.add(tw);
  }

  g.add(place(bx(0.4, PAPER, 0.3, P.pageFront), { position: new THREE.Vector3(0, 0, 0) }));
  g.position.set(-1.43, 0, 1.01);
  g.scale.setScalar(.98);
  return g;
}

/* ================================================================
 *  §8  COSY COTTAGE  (wood walls, glowing windows, chimney smoke)
 * ================================================================ */
function buildCottage() {
  const g = new THREE.Group();

  /* walls */
  const w = bx(0.95, 0.65, 0.72, P.wall); w.position.y = 0.325; g.add(w);
  /* horizontal plank lines on walls */
  for (let i = 0; i < 4; i++) {
    const pl = bx(0.96, 0.008, 0.73, 0x8a6830);
    pl.position.y = 0.12 + i * 0.15; g.add(pl);
  }

  /* door */
  const dr = bx(0.19, 0.38, 0.02, P.door); dr.position.set(0, 0.19, 0.37); g.add(dr);
  /* door frame */
  const df = bx(0.22, 0.41, 0.015, 0x4a2810); df.position.set(0, 0.205, 0.365); g.add(df);
  /* door knob */
  g.add(place(sp(0.016, 4, 3, P.santaBuckle, { mt: 0.5 }), { position: new THREE.Vector3(0.06, 0.2, 0.39) }));

  /* wreath on door */
  const wr = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.015, 6, 12), mt(P.treeA));
  wr.position.set(0, 0.32, 0.39); g.add(wr);
  g.add(place(sp(0.012, 3, 3, P.ornRed), { position: new THREE.Vector3(0, 0.32, 0.41) }));

  /* windows (glowing) */
  const wins = [];
  for (const x of [-0.26, 0.26]) {
    const wi = bx(0.17, 0.14, 0.02, P.winGlow, { em: P.winGlow, ei: 0.6 });
    wi.position.set(x, 0.4, 0.37); g.add(wi);
    wins.push(wi);
    /* cross bars */
    const h = bx(0.17, 0.012, 0.025, P.wall); h.position.set(x, 0.4, 0.38); g.add(h);
    const v = bx(0.012, 0.14, 0.025, P.wall); v.position.set(x, 0.4, 0.38); g.add(v);
    /* shutters */
    for (const sx of [-1, 1]) {
      const sh = bx(0.04, 0.16, 0.015, P.treeA);
      sh.position.set(x + sx * 0.11, 0.4, 0.375); g.add(sh);
    }
  }

  /* back window */
  const bWin = bx(0.14, 0.11, 0.02, P.winGlow, { em: P.winGlow, ei: 0.4 });
  bWin.position.set(0, 0.38, -0.37); g.add(bWin); wins.push(bWin);

  /* roof */
  for (const [sgn, rot] of [[-1, 0.62], [1, -0.62]]) {
    const rp = bx(0.68, PAPER * 2.5, 0.88, P.roofTile);
    rp.position.set(sgn * 0.21, 0.74, 0); rp.rotation.z = rot; g.add(rp);
    /* snow on roof */
    const rs = bx(0.65, PAPER * 3, 0.84, P.roofSnow);
    rs.position.set(sgn * 0.20, 0.78, 0); rs.rotation.z = rot; g.add(rs);
  }
  /* ridge */
  g.add(place(bx(0.045, 0.045, 0.92, P.roofTile), { position: new THREE.Vector3(0, 0.90, 0) }));

  /* chimney */
  const chim = bx(0.13, 0.32, 0.13, P.chimney);
  chim.position.set(0.28, 0.98, -0.16); g.add(chim);
  /* chimney cap */
  g.add(place(bx(0.16, 0.025, 0.16, P.chimney), { position: new THREE.Vector3(0.28, 1.15, -0.16) }));

  /* base tab */
  g.add(place(bx(0.6, PAPER, 0.4, P.pageFront), { position: new THREE.Vector3(0, 0, 0) }));

  g.position.set(-1.76, 0, -1.03);
  g.scale.setScalar(1.06);

  const chimTopLocal = new THREE.Vector3(0.28, 1.18, -0.16);
  return { group: g, wins, chimTopLocal };
}

/* ================================================================
 *  §9  GIFT BOXES
 * ================================================================ */
function buildGifts() {
  const g = new THREE.Group();
  const defs = [
    { w: .22, h: .19, d: .22, c: P.giftR, x: .50, z: .40, ry: .2 },
    { w: .16, h: .16, d: .16, c: P.giftG, x: .72, z: .18, ry: -.3 },
    { w: .24, h: .13, d: .20, c: P.giftB, x: .32, z: .68, ry: .1 },
    { w: .13, h: .22, d: .13, c: P.giftGold, x: .58, z: .58, ry: .4 },
    { w: .18, h: .15, d: .18, c: P.giftR, x: .82, z: .48, ry: -.15 },
  ];
  defs.forEach(d => {
    const b = bx(d.w, d.h, d.d, d.c);
    b.position.set(d.x, d.h / 2, d.z); b.rotation.y = d.ry; g.add(b);
    /* ribbon cross */
    const rH = bx(d.w + 0.008, d.h + 0.008, 0.022, P.ribbon);
    rH.position.copy(b.position); rH.rotation.y = d.ry; g.add(rH);
    const rV = bx(0.022, d.h + 0.008, d.d + 0.008, P.ribbon);
    rV.position.copy(b.position); rV.rotation.y = d.ry; g.add(rV);
    /* bow */
    for (const ox of [-0.025, 0.025]) {
      const bw = sp(0.028, 4, 3, P.ribbon);
      bw.position.set(d.x + ox, d.h + 0.015, d.z); g.add(bw);
    }
  });
  g.position.set(-0.15, 0, 0.2);
  return g;
}

/* ================================================================
 *  §10  SNOW PARTICLES
 * ================================================================ */
function buildSnow() {
  const N = 420;
  const pos = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  const BX = 6, YT = 5, YB = -0.3, BZ = 5.5;

  for (let i = 0; i < N; i++) {
    const i3 = i * 3;
    pos[i3]     = (Math.random() - 0.5) * BX * 2;
    pos[i3 + 1] = Math.random() * YT;
    pos[i3 + 2] = (Math.random() - 0.5) * BZ * 2;
    vel[i3]     = (Math.random() - 0.5) * 0.08;
    vel[i3 + 1] = -0.25 - Math.random() * 0.35;
    vel[i3 + 2] = (Math.random() - 0.5) * 0.08;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: P.snow, map:pointPrint("flake"), size: 0.053, sizeAttenuation: true,
    transparent: true, opacity: 0.82, depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat);

  function update(dt, t) {
    const a = geo.attributes.position.array;
    for (let i = 0; i < N; i++) {
      const i3 = i * 3;
      a[i3]     += (vel[i3]     + Math.sin(t * 0.4 + i * 0.7) * 0.04) * dt;
      a[i3 + 1] += vel[i3 + 1] * dt;
      a[i3 + 2] += (vel[i3 + 2] + Math.cos(t * 0.35 + i * 1.1) * 0.03) * dt;
      if (a[i3 + 1] < YB) {
        a[i3]     = (Math.random() - 0.5) * BX * 2;
        a[i3 + 1] = YT + Math.random();
        a[i3 + 2] = (Math.random() - 0.5) * BZ * 2;
      }
    }
    geo.attributes.position.needsUpdate = true;
  }
  return { mesh: pts, update };
}

/* ================================================================
 *  §11  CHIMNEY SMOKE
 * ================================================================ */
function buildSmoke(origin) {
  const N = 28;
  const pArr = [];
  for (let i = 0; i < N; i++) {
    pArr.push({
      x: origin.x, y: origin.y, z: origin.z,
      vx: -0.13+(Math.random() - 0.5) * 0.09,
      vy: 0.15 + Math.random() * 0.13,
      vz: (Math.random() - 0.5) * 0.04,
      life: Math.random() * 3, maxLife: 2.5 + Math.random() * 2,
    });
  }
  const pos = new Float32Array(N * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xf9e4da, map:pointPrint("smoke"), size: 0.19, sizeAttenuation: true,
    transparent: true, opacity: 0.42, depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat);

  function update(dt) {
    for (let i = 0; i < N; i++) {
      const p = pArr[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.x = origin.x + (Math.random() - 0.5) * 0.03;
        p.y = origin.y;
        p.z = origin.z + (Math.random() - 0.5) * 0.03;
        p.life = 0;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const i3 = i * 3;
      pos[i3] = p.x; pos[i3 + 1] = p.y; pos[i3 + 2] = p.z;
    }
    geo.attributes.position.needsUpdate = true;
    const avgLife = pArr.reduce((s, p) => s + p.life / p.maxLife, 0) / N;
    mat.opacity = THREE.MathUtils.lerp(0.51, 0.23, avgLife);
  }
  return { mesh: pts, update };
}

/* ================================================================
 *  §12  SANTA'S SLEIGH  (occasional arc flyover)
 * ================================================================ */
function buildSleigh() {
  const g = new THREE.Group();

  /* body */
  g.add(place(bx(0.65, 0.12, 0.22, P.santaRed), { position: new THREE.Vector3(0, 0.06, 0) }));
  /* runner */
  g.add(place(bx(0.72, 0.025, 0.02, P.santaBuckle, { mt: 0.4 }), { position: new THREE.Vector3(0, -0.02, 0) }));
  /* back */
  g.add(place(bx(0.05, 0.22, 0.22, P.santaRed), { position: new THREE.Vector3(-0.32, 0.14, 0) }));
  /* santa mini */
  g.add(place(sp(0.08, 4, 4, P.santaRed), { position: new THREE.Vector3(-0.1, 0.2, 0) }));
  g.add(place(sp(0.05, 4, 4, P.santaSkin), { position: new THREE.Vector3(-0.1, 0.3, 0) }));
  /* reindeer mini */
  g.add(place(bx(0.22, 0.1, 0.08, P.sack), { position: new THREE.Vector3(0.5, 0.1, 0) }));
  g.add(place(sp(0.04, 4, 4, P.sack), { position: new THREE.Vector3(0.66, 0.16, 0) }));
  /* antlers */
  for (const z of [0.025, -0.025]) {
    const a = cy(0.007, 0.004, 0.09, 3, P.trunk);
    a.position.set(0.66, 0.23, z); a.rotation.z = z > 0 ? 0.4 : -0.4; g.add(a);
  }
  /* Rudolph nose */
  g.add(place(sp(0.02, 4, 3, P.ornRed, { em: P.ornRed, ei: 0.5 }),
    { position: new THREE.Vector3(0.72, 0.16, 0) }));
  /* rein */
  const rGeo = new THREE.BufferGeometry();
  rGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, .15, 0, .5, .12, 0]), 3));
  g.add(new THREE.Line(rGeo, new THREE.LineBasicMaterial({ color: P.trunk })));

  g.visible = false;
  g.scale.setScalar(.7);

  let timer = 145 + Math.random() * 34;
  let flying = false, flyT = 0;
  const DUR = 9;

  function update(dt) {
    if (!flying) { timer -= dt; if (timer <= 0) { flying = true; flyT = 0; g.visible = true; } return; }
    flyT += dt;
    const f = flyT / DUR;
    if (f > 1) { flying = false; g.visible = false; timer = 142 + Math.random() * 52; return; }
    g.position.set(
      (f - 0.5) * 12,
      3.1 + Math.sin(f * Math.PI) * .36,
      -2.5 + Math.sin(f * Math.PI * 0.6) * 0.6
    );
    g.rotation.z = -0.08 * Math.sin(f * Math.PI);
    g.rotation.y = .15;
  }
  return { group: g, update };
}

/* ================================================================
 *  §13  SMALL ACCENTS  (fence, candy canes, ground-snow patches)
 * ================================================================ */
function buildAccents() {
  const g = new THREE.Group();

  /* picket fence (right-rear) */
  for (let i = 0; i < 6; i++) {
    const p = bx(0.03, 0.28, 0.03, P.santaWhite);
    p.position.set(2.1, 0.14, -0.6 + i * 0.28); g.add(p);
    const t = cn(0.022, 0.05, 4, P.santaWhite);
    t.position.set(2.1, 0.30, -0.6 + i * 0.28); g.add(t);
  }
  const rail = bx(0.018, 0.018, 1.4, P.santaWhite);
  rail.position.set(2.1, 0.19, -0.18); g.add(rail);
  const rail2 = bx(0.018, 0.018, 1.4, P.santaWhite);
  rail2.position.set(2.1, 0.08, -0.18); g.add(rail2);

  /* candy canes around tree */
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const r = 0.65;
    const stick = cy(0.018, 0.018, 0.22, 5, P.ornRed);
    stick.position.set(Math.cos(a) * r, 0.11, Math.sin(a) * r - 0.15); g.add(stick);
    /* white stripe rings */
    for (let j = 0; j < 3; j++) {
      const ring = cy(0.021, 0.021, 0.02, 5, P.santaWhite);
      ring.position.set(Math.cos(a) * r, 0.04 + j * 0.07, Math.sin(a) * r - 0.15); g.add(ring);
    }
    /* hook top (small torus-ish sphere) */
    const hook = sp(0.025, 4, 3, P.ornRed);
    hook.position.set(Math.cos(a) * r + 0.02, 0.23, Math.sin(a) * r - 0.15); g.add(hook);
  }

  /* ground snow patches */
  const patches = [
    { x: 1.8, z: 1.0, s: 0.4 }, { x: -1.0, z: 1.2, s: 0.35 },
    { x: 0.5, z: -1.4, s: 0.5 }, { x: -1.8, z: -0.3, s: 0.3 },
    { x: 0.0, z: 1.0, s: 0.3 }, { x: 1.2, z: -0.8, s: 0.25 },
  ];
  patches.forEach(p => {
    const sn = bx(p.s, PAPER * 0.5, p.s * 0.8, P.treeSnow, { tr: true, op: 0.45 });
    sn.position.set(p.x, PAPER * 0.3, p.z); g.add(sn);
  });

  /* small evergreen tree (background, right-rear) */
  const miniTree = new THREE.Group();
  miniTree.add(place(cy(0.025, 0.03, 0.15, 5, P.trunk), { position: new THREE.Vector3(0, 0.075, 0) }));
  miniTree.add(place(cn(0.18, 0.3, 6, P.treeA), { position: new THREE.Vector3(0, 0.3, 0) }));
  miniTree.add(place(cn(0.14, 0.25, 6, P.treeB), { position: new THREE.Vector3(0, 0.45, 0) }));
  miniTree.add(place(cn(0.08, 0.18, 6, P.treeC), { position: new THREE.Vector3(0, 0.58, 0) }));
  miniTree.position.set(1.8, 0, -1.0);
  g.add(miniTree);

  /* second mini tree */
  const mt2 = miniTree.clone();
  mt2.position.set(-1.9, 0, -0.5);
  mt2.scale.setScalar(0.8);
  g.add(mt2);

  return g;
}

/* ================================================================
 *  §14  LIGHTING & MOOD CYCLE
 *  180 s per segment: Warm-Sunset → Candle-Evening → Starry-Night → Rosy-Dawn
 * ================================================================ */
function buildLighting(scene) {
  const ambient = new THREE.AmbientLight(0xffffff, 0.42);
  const sky = new THREE.HemisphereLight(0xfff4eb,0x986c8c,0.99);scene.add(sky);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xffffff, 0.75);
  sun.position.set(3, 5, 2);
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xffeedd, 0.25);
  fill.position.set(-2, 3, 4);
  scene.add(fill);

  /* candle / hearth point lights */
  const candle1 = new THREE.PointLight(0xffaa44, 0, 5.5);
  candle1.position.set(0, 1.6, 0.5);
  scene.add(candle1);
  const candle2 = new THREE.PointLight(0xff8833, 0, 4.5);
  candle2.position.set(-0.8, 0.9, -0.8);
  scene.add(candle2);

  /* tree-star glow */
  const starGlow = new THREE.PointLight(P.star, 0.35, 3.5);
  starGlow.position.set(0, 2.8, -0.15);
  scene.add(starGlow);

  /* colour keyframes – cyclic, four segments of 180 s each */
  const K = [
    /* 0.000 Warm Sunset  */ { t: 0.000, ac: 0xffccaa, ai: 0.42, sc: 0xffaa66, si: 0.70, nf: 0.15 },
    /* 0.125 deep sunset  */ { t: 0.125, ac: 0xff9966, ai: 0.35, sc: 0xff7733, si: 0.55, nf: 0.35 },
    /* 0.250 Candle Eve    */ { t: 0.250, ac: 0x887766, ai: 0.25, sc: 0xcc8844, si: 0.30, nf: 0.75 },
    /* 0.375 deep evening  */ { t: 0.375, ac: 0x556677, ai: 0.18, sc: 0x887755, si: 0.18, nf: 0.90 },
    /* 0.500 Starry Night  */ { t: 0.500, ac: 0x334466, ai: 0.14, sc: 0x445577, si: 0.10, nf: 1.00 },
    /* 0.625 deep night    */ { t: 0.625, ac: 0x223355, ai: 0.12, sc: 0x334466, si: 0.08, nf: 1.00 },
    /* 0.750 Rosy Dawn     */ { t: 0.750, ac: 0x667788, ai: 0.22, sc: 0x8899aa, si: 0.25, nf: 0.60 },
    /* 0.875 brightening   */ { t: 0.875, ac: 0xeeddcc, ai: 0.38, sc: 0xffddbb, si: 0.55, nf: 0.25 },
    /* 1.000 wrap → sunset */ { t: 1.000, ac: 0xffccaa, ai: 0.42, sc: 0xffaa66, si: 0.70, nf: 0.15 },
  ];

  const _c1 = new THREE.Color(), _c2 = new THREE.Color();
  function lerpK(t) {
    let a = K[0], b = K[1];
    for (let i = 0; i < K.length - 1; i++) {
      if (t >= K[i].t && t <= K[i + 1].t) { a = K[i]; b = K[i + 1]; break; }
    }
    const f = (t - a.t) / (b.t - a.t || 1);
    return {
      ac: _c1.set(a.ac).lerp(_c2.set(b.ac), f).clone(),
      ai: a.ai + (b.ai - a.ai) * f,
      sc: _c1.set(a.sc).lerp(_c2.set(b.sc), f).clone(),
      si: a.si + (b.si - a.si) * f,
      nf: a.nf + (b.nf - a.nf) * f,
    };
  }

  function update(seconds) {
    const t = (seconds % MOOD_CYC) / MOOD_CYC;
    const k = lerpK(t);

    ambient.color.copy(k.ac); ambient.intensity = k.ai * .65; sky.intensity=.99-k.nf*.26;
    sun.color.copy(k.sc);     sun.intensity = k.si*.85;

    /* sun arc */
    const sa = t * Math.PI * 2;
    sun.position.set(Math.cos(sa) * 4.5, Math.abs(Math.sin(sa)) * 3.0 + 4.2, 2.5);

    /* candle / hearth glow ramps at night */
    const nf = k.nf;
    candle1.intensity = nf * 1.3 + Math.sin(seconds * 7.5) * 0.12 * nf;
    candle2.intensity = nf * 0.9 + Math.cos(seconds * 6.3 + 1) * 0.1 * nf;

    /* star stronger at night */
    starGlow.intensity = 0.3 + nf * 0.8 + Math.sin(seconds * 2) * 0.08;

    /* fill softens at night */
    fill.intensity = 0.61 * (1 - nf * 0.31);
  }

  return { update };
}

/* ================================================================
 *  §15  createVillage  (main export)
 * ================================================================ */
export function createVillage(canvas,{reducedMotion=false}={}) {
  _mc.clear();

  /* ── renderer ───────────────────────────────────────── */
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  /* ── scene & camera ─────────────────────────────────── */
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  let camR = 8.75, camPhi = 1.00, camTheta = .15;
  const camTgt = new THREE.Vector3(0, 0.75, 0);

  function syncCam() {
    camera.position.set(
      camR * Math.sin(camPhi) * Math.sin(camTheta),
      camR * Math.cos(camPhi),
      camR * Math.sin(camPhi) * Math.cos(camTheta),
    ).add(camTgt);
    camera.lookAt(camTgt);
  }
  syncCam();

  /* ── build scene graph ──────────────────────────────── */
  const stock=paperTextures(renderer,{color:"#fdf9ef",seed:104,size:256,unitsPerTile:1,fibres:.9,mottle:.013,normalStrength:0});
  mt(P.pageFront,{si:2}).map=stock.map;
  const book = buildBook();
  scene.add(book.root);

  /* popup container – all standing elements */
  const popup = new THREE.Group();
  popup.position.y = PAPER + 0.001;
  book.root.add(popup);

  const tree     = buildTree();          popup.add(tree);
  const santa    = buildSanta();         popup.add(santa.group);
  const snowman  = buildSnowman();       popup.add(snowman);
  const cottage  = buildCottage();       popup.add(cottage.group);
  const gifts    = buildGifts();         popup.add(gifts);
  const accents  = buildAccents();       popup.add(accents);

  const hinges=[tree,santa.group,snowman,cottage.group,gifts,accents].map((piece,i)=>{
    const pivot=new THREE.Group();pivot.position.copy(piece.position);piece.position.set(0,0,0);popup.add(pivot);pivot.add(piece);return {pivot,d:i*.035};
  });
  const contactMat=new THREE.MeshBasicMaterial({map:pointPrint('shadow'),transparent:true,depthWrite:false});
  const contacts=hinges.slice(0,5).map(({pivot},i)=>{
    const m=new THREE.Mesh(new THREE.PlaneGeometry([2.7,1.03,.91,1.6,1.62][i],[1.72,.77,.7,1.28,.87][i]),contactMat);
    m.rotation.x=-Math.PI/2;m.position.set(pivot.position.x-.05,.025,pivot.position.z+.07);m.renderOrder=1;popup.add(m);return m;
  });
  /* snow */
  const snow = buildSnow();
  scene.add(snow.mesh);

  /* smoke (computed in popup-local space) */
  const cg = cottage.group;
  const cp=hinges[3].pivot.position;
  const smokeOri = new THREE.Vector3(
    cp.x + cottage.chimTopLocal.x * cg.scale.x,
    cottage.chimTopLocal.y * cg.scale.y,
    cp.z + cottage.chimTopLocal.z * cg.scale.z,
  );
  const smoke = buildSmoke(smokeOri);
  popup.add(smoke.mesh);

  /* sleigh */
  const sleigh = buildSleigh();
  scene.add(sleigh.group);

  /* lighting */
  const lights = buildLighting(scene);

  /* ── fold spring ────────────────────────────────────── */
  const spring = new FlapSpring({ size: 0.52 });

  function applyFold(open) {
    const pa = (1 - open) * Math.PI * 0.5;
    book.rPiv.rotation.z =  pa * .25;
    book.lPiv.rotation.z = -pa * 1.73;

    for(const {pivot,d} of hinges){ const amount=THREE.MathUtils.clamp((open-d)/(1-d),0,1.04);pivot.rotation.x=-(1-amount)*Math.PI*.48; }

    popup.visible     = open > 0.25;
    for(const m of contacts)m.visible=open>.80;
    snow.mesh.visible = open > 0.25;
    snow.mesh.material.opacity = Math.min(1, (open - 0.25) * 2.5) * 0.82;
    smoke.mesh.visible = open > 0.45;
  }
  applyFold(0);

  /* ── wave animation state ───────────────────────────── */
  let waveT = 0;

  /* ── API ────────────────────────────────────────────── */
  function setOpen(v) { spring.set(v ? 1 : 0); }

  function orbit(dx, dy) {
    camTheta += dx * 0.005;
    camPhi = Math.max(0.25, Math.min(1.48, camPhi - dy * 0.005));
    syncCam();
  }

  function resize() {
    const w = canvas.clientWidth  || canvas.width;
    const h = canvas.clientHeight || canvas.height;
    if (!w || !h) return;
    const asp = w / h;
    camera.aspect = asp;
    if (asp < 1) {
      camera.fov = 38 + (1 - asp) * 22;
      camR = 8.75 + (1 - asp) * 7.55;
    } else {
      camera.fov = 38;
      camR = 8.75 + Math.max(0,1.33-asp)*1.48;
    }
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    syncCam();
  }

  function draw(seconds, dt) {
    const cdt = Math.min(dt, 0.1);

    /* fold */
    spring.step(cdt);
    applyFold(reducedMotion?spring.target:spring.p);

    /* lighting mood */
    lights.update(seconds);

    /* snow */
    if (snow.mesh.visible) snow.update(cdt, seconds);

    /* smoke */
    if (smoke.mesh.visible) smoke.update(cdt);

    /* sleigh */
    if(!reducedMotion)sleigh.update(cdt);
    tree.userData.twinkle(reducedMotion?0:seconds);

    /* santa wave */
    if (spring.p > 0.4) {
      waveT += cdt;
      const offer = Math.pow(Math.max(0,Math.cos(waveT*.36)),5);
      santa.wavePiv.rotation.z = -.9 + (reducedMotion?0:Math.sin(waveT*3.5)*.27*offer);
      santa.group.rotation.z=reducedMotion?0:Math.sin(waveT*1.45)*.032;
    }

    /* window flicker */
    cottage.wins.forEach((w, i) => {
      w.material.emissiveIntensity = 0.5 + 0.18 * Math.sin(seconds * 3.3 + i * 2.1);
    });

    /* render */
    renderer.render(scene, camera);
  }

  function dispose() {
    renderer.dispose();
    scene.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach(m => m.dispose());
        else o.material.dispose();
      }
    });
    _mc.clear();
  }

  resize();
  return { setOpen, orbit, resize, draw, dispose, inspect(){return {progress:spring.p,azimuth:camTheta,elevation:camPhi,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,sleighVisible:sleigh.group.visible}} };
}
