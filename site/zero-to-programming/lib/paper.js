/* paper.js: the look of "Zero to Programming".
   Every object is layered cut paper: a hard offset shadow, a paper-core edge, a flat face, and a fine grain over it.
   One student puppet, built once here and reused in every scene; only the pose and the expression change.
   Loaded after shorts.js and before the chapter's own script. */
'use strict';

const PP = {
  paper: '#efe6d2', paperDeep: '#e2d4ba', cream: '#f8f1e1', edge: '#d8c9ab', edgeDeep: '#c2ae8c',
  ink: '#262933', inkSoft: '#3b3f4a', muted: '#8b7d66',
  red: '#cf5638', redDeep: '#a83f27', teal: '#2f6f73', tealDeep: '#215256',
  mustard: '#e3ab3f', mustardDeep: '#c68c2a',
  skin: '#efc6a2', skinDeep: '#d3a37c',
  hair: '#2c2530', hairDeep: '#1b1620',
  denim: '#3d5a6c', denimDeep: '#2c434f',
  screen: '#20242c', screenEdge: '#12151b', green: '#8fce8a', blue: '#8fb7e8', yellow: '#f2cf72', pink: '#e79c8a'
};
const MONO = '"DejaVu Sans Mono", "Liberation Mono", Menlo, Consolas, monospace';

/* ---------- paper itself ---------- */
(function ppDefs() {
  const defs = mk('defs', {}, scene);
  const g = mk('pattern', { id: 'ppGrain', width: 256, height: 256, patternUnits: 'userSpaceOnUse' }, defs);
  mk('image', { href: '../img/grain.png', width: 256, height: 256 }, g);
  const f = mk('pattern', { id: 'ppFibre', width: 512, height: 512, patternUnits: 'userSpaceOnUse' }, defs);
  mk('image', { href: '../img/fibre.png', width: 512, height: 512 }, f);
})();

function ppRR(x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
}
const ppEll = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
// one paper piece: shadow, edge, face, grain
function ppPaper(g, d, fill, { edge = PP.edge, sh = .17, ex = 3, ey = 4, sx = 7, sy = 9, grain = .55, stroke = null, sw = 0 } = {}) {
  mk('path', { d, fill: '#2a2118', opacity: sh, transform: `translate(${sx} ${sy})` }, g);
  if (edge) mk('path', { d, fill: edge, transform: `translate(${ex} ${ey})` }, g);
  mk('path', { d, fill, stroke: stroke || 'none', 'stroke-width': sw }, g);
  if (grain) mk('path', { d, fill: 'url(#ppGrain)', opacity: grain }, g);
}
function ppGround(s, { colour = PP.paper, band = true } = {}) {
  rect(s, -20, -20, W + 40, H + 40, { fill: colour });
  rect(s, -20, -20, W + 40, H + 40, { fill: 'url(#ppFibre)' });
  if (band) rect(s, -20, H - 150, W + 40, 190, { fill: '#000', opacity: .035 });
}
const ppInk = (g, str, x, y, o = {}) => {
  const { size = 44, fill = PP.ink, weight = 600, anchor = 'middle', font = SANS, o: op = 1, ls = 0 } = o;
  const t = T(g, str, { x, y, size, fill, font, weight, anchor, o: op });
  if (ls) t.setAttribute('letter-spacing', `${ls}em`);
  return t;
};
// a keyword: ink capitals on a mustard paper strip, slightly askew
function ppKey(g, str, x, y, t0, { size = 74, fill = PP.mustard, ink = PP.ink, rot = -1.6, pad = 22, w: fixedW } = {}) {
  const w = fixedW || inkW(str, size) + pad * 2, e = G(g, { x, y, r: rot, s: .8, o: 0 });
  ppPaper(e, ppRR(-w / 2, -size * .92, w, size * 1.28, 8), fill, { grain: .35 });
  ppInk(e, str, 0, 0, { size, fill: ink });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .2, back);
  return e;
}
function ppStep(g, n, t0, { x = 96, y = 232 } = {}) {
  const e = G(g, { x, y, r: -3, s: .7, o: 0 });
  ppPaper(e, ppRR(-96, -44, 192, 88, 10), PP.red, { grain: .3 });
  ppInk(e, `STEP ${n}`, 0, 4, { size: 50, fill: PP.cream });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .24, back);
  sfx(BEAT_ID, t0, 'tick', .9);
  return e;
}
function ppTape(g, x, y, w, t0, rot = 0) {
  const e = G(g, { x, y, r: rot, o: 0 });
  mk('path', { d: ppRR(-w / 2, -20, w, 40, 3), fill: PP.cream, opacity: .78 }, e);
  mk('path', { d: ppRR(-w / 2, -20, w, 40, 3), fill: 'url(#ppGrain)', opacity: .5 }, e);
  show(e, t0, .25, lin);
  return e;
}
function ppShadow(g, x, y, w, h, r = 14, s = .18) {
  return mk('path', { d: ppRR(-w / 2, -h / 2, w, h, r), fill: '#2a2118', opacity: s, transform: `translate(${x + 8} ${y + 11})` }, g);
}

/* ---------- the student ---------- */
// poses: angles are degrees; the left arm's positive angle lifts it out to the screen left
const PP_POSE = {
  stand: { hip: -350, armL: [8, 6], armR: [-8, 6], legL: [-7, 2], legR: [7, 2], tilt: 0, expr: 'smile' },
  think: { hip: -350, armL: [6, 8], armR: [-24, -126], legL: [-6, 2], legR: [6, 2], tilt: -5, expr: 'think' },
  confused: { hip: -350, armL: [38, 44], armR: [-44, -38], legL: [-8, 2], legR: [8, 2], tilt: 6, expr: 'confused' },
  read: { hip: -350, armL: [-32, -64], armR: [32, 64], legL: [-6, 2], legR: [6, 2], tilt: -3, expr: 'focus' },
  build: { hip: -350, armL: [26, 18], armR: [-122, -36], legL: [-8, 3], legR: [8, 3], tilt: -4, expr: 'focus' },
  cheer: { hip: -350, armL: [156, 10], armR: [-156, -10], legL: [-9, 2], legR: [9, 2], tilt: 0, expr: 'happy' },
  walk: { hip: -350, armL: [-34, 12], armR: [34, -18], legL: [24, 10], legR: [-24, -12], tilt: 2, expr: 'smile' },
  sit: { hip: -330, armL: [-46, -38], armR: [46, 38], legL: [-8, 0], legR: [8, 0], tilt: 4, expr: 'focus' }
};
function ppStudent(parent, { x, y, s = 1, pose = 'stand', expr, flip = false } = {}) {
  const P = PP_POSE[pose] || PP_POSE.stand, root = G(parent, { x, y, s });
  if (flip) root.setAttribute('transform', `translate(${x} ${y}) scale(${-s} ${s})`);
  root._base = { x, y, s };
  mk('ellipse', { cx: 6, cy: 4, rx: 118, ry: 16, fill: '#2a2118', opacity: .13 }, root);
  const leg = (sx, a1, a2) => {
    const L = G(root, { x: sx, y: P.hip, r: a1 });
    ppPaper(L, ppRR(-27, -12, 54, 178, 27), PP.denim);
    const S = G(L, { x: 0, y: 156, r: a2 });
    ppPaper(S, ppRR(-24, -8, 48, 152, 24), PP.denimDeep);
    ppPaper(S, ppRR(-33, 136, 70, 42, 18), PP.cream, { edge: '#cfc0a4' });
    mk('path', { d: ppRR(-33, 152, 70, 10, 5), fill: PP.ink, opacity: .5 }, S);
  };
  leg(-44, P.legL[0], P.legL[1]); leg(44, P.legR[0], P.legR[1]);
  // torso: mustard shirt with a cream collar and a red pencil in the pocket
  ppPaper(root, ppRR(-106, -606, 212, 300, 44), PP.mustard);
  ppPaper(root, 'M-60 -600L0 -556L60 -600Z', PP.cream, { sh: .08, grain: .3 });
  ppPaper(root, ppRR(28, -520, 62, 76, 8), PP.mustardDeep, { sh: .1, grain: .3 });
  ppPaper(root, ppRR(46, -542, 13, 82, 6), PP.red, { sh: .1, grain: .2 });
  ppPaper(root, ppRR(46, -556, 13, 20, 6), PP.cream, { sh: .05, grain: .2 });
  ppPaper(root, ppRR(-28, -318, 56, 38, 12), PP.denimDeep, { sh: .1 });
  const arm = (sx, a1, a2) => {
    const A = G(root, { x: sx, y: -584, r: a1 });
    ppPaper(A, ppRR(-27, -14, 54, 162, 27), PP.mustard);
    const B = G(A, { x: 0, y: 132, r: a2 });
    ppPaper(B, ppRR(-24, -10, 48, 136, 24), PP.mustard);
    ppPaper(B, ppEll(0, 124, 30, 32), PP.skin, { edge: PP.skinDeep });
    return B;
  };
  arm(-102, P.armL[0], P.armL[1]); arm(102, P.armR[0], P.armR[1]);
  // neck and head
  ppPaper(root, ppRR(-27, -648, 54, 70, 12), PP.skin, { edge: PP.skinDeep, sh: .08 });
  const H = G(root, { x: 0, y: -716, r: P.tilt });
  ppPaper(H, ppEll(0, -2, 98, 106), PP.hair, { edge: PP.hairDeep });
  ppPaper(H, ppRR(-86, -84, 172, 178, 84), PP.skin, { edge: PP.skinDeep, sh: .1 });
  ppPaper(H, ppEll(-90, 24, 16, 22), PP.skin, { edge: PP.skinDeep, sh: .06 });
  ppPaper(H, ppEll(90, 24, 16, 22), PP.skin, { edge: PP.skinDeep, sh: .06 });
  // the fringe: one remembered shape in every scene
  ppPaper(H, 'M-90 -30C-96 -104 -40 -126 10 -116C66 -106 94 -72 92 -34C66 -58 30 -58 2 -70C-36 -86 -68 -58 -90 -30Z', PP.hair, { edge: PP.hairDeep, sh: .07 });
  ppPaper(H, 'M44 -132C66 -146 88 -136 92 -118C74 -122 58 -118 46 -110Z', PP.hair, { edge: PP.hairDeep, sh: .04, grain: .3 });
  // expressions, one group each, swapped at a mark
  const F = {};
  const mkFace = (name, draw) => { const e = G(H, { o: 0 }); draw(e); F[name] = e; };
  const eyes = (e, ln, rn, r = 9) => {
    [[-34, ln], [34, rn]].forEach(([ex, style]) => {
      if (style === 'dot') {
        ppPaper(e, ppEll(ex, -2, r, r + 2), PP.ink, { edge: null, sh: .05, grain: .2 });
        mk('circle', { cx: ex - 3, cy: -6, r: 2.6, fill: PP.cream }, e);
      } else if (style === 'arc') {
        path(e, `M${ex - 13} 2Q${ex} -13 ${ex + 13} 2`, { stroke: PP.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' });
      } else if (style === 'wide') {
        ppPaper(e, ppEll(ex, -2, 12, 14), PP.cream, { edge: PP.ink, sh: .04, grain: .2, ex: 0, ey: 0 });
        ppPaper(e, ppEll(ex, -1, 6, 7), PP.ink, { edge: null, sh: .03, grain: .1 });
      }
    });
  };
  const brow = (e, l1, l2) => {
    path(e, `M-48 ${-36 + l1}Q-35 ${-43 + l1} -20 ${-38 + l1}`, { stroke: PP.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' });
    path(e, `M20 ${-38 + l2}Q35 ${-43 + l2} 48 ${-36 + l2}`, { stroke: PP.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' });
  };
  const smile = (e, d = 'M-25 46Q0 68 25 46') => path(e, d, { stroke: PP.ink, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' });
  mkFace('smile', e => { brow(e, 0, 0); eyes(e, 'dot', 'dot'); smile(e); });
  mkFace('focus', e => { brow(e, -3, -3); eyes(e, 'dot', 'dot', 8); path(e, 'M-22 48Q0 56 22 48', { stroke: PP.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }); });
  mkFace('confused', e => { brow(e, -12, 6); eyes(e, 'dot', 'arc'); path(e, 'M-24 50q9 -10 17 0t17 0', { stroke: PP.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }); });
  mkFace('think', e => { brow(e, -8, 0); eyes(e, 'dot', 'dot', 8); path(e, 'M-20 50H6', { stroke: PP.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }); });
  mkFace('happy', e => { brow(e, -6, -6); eyes(e, 'arc', 'arc'); smile(e, 'M-28 42Q0 74 28 42'); mk('circle', { cx: -58, cy: 28, r: 12, fill: PP.red, opacity: .22 }, e); mk('circle', { cx: 58, cy: 28, r: 12, fill: PP.red, opacity: .22 }, e); });
  mkFace('wow', e => { brow(e, -10, -10); eyes(e, 'wide', 'wide'); ppPaper(e, ppEll(0, 54, 12, 15), PP.ink, { edge: null, sh: .05, grain: .1 }); });
  const first = expr || P.expr;
  put(F[first] || F.smile, { o: 1 });
  return {
    g: root, head: H, faces: F, pose, current: first,
    setExpr(name, t0 = 0) {
      if (!F[name] || name === this.current) return;
      hide(F[this.current], t0, .12, lin);
      show(F[name], t0, .16, lin);
      this.current = name;
    }
  };
}
// a small living sway, so a held pose never reads as a still frame
function ppBreathe(ch, amp = 1) {
  clockRun(t => {
    const b = ch.g._base;
    put(ch.g, { y: b.y + Math.sin(t * 1.6) * 2.4 * amp, r: Math.sin(t * .9) * .5 * amp });
  }, 0, { tail: true });
}

/* ---------- logos, screenshots, code ---------- */
// a supplied logo, whole and undistorted: a uniform box, meet, no recolour, no filter on it
function ppLogo(g, name, x, y, size, t0, { glow = true } = {}) {
  const r = (window.LOGO && LOGO[name]) || 1, w = r >= 1 ? size : size * r, h = r >= 1 ? size / r : size;
  const e = G(g, { x, y, s: .82, o: 0 });
  if (glow) mk('circle', { cx: 6, cy: 8, r: size * .62, fill: PP.cream, opacity: .9 }, e);
  mk('image', { href: `../img/logos/${name}.svg`, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, e);
  if (t0 === undefined) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .28, back);
  return e;
}
// a screenshot on paper: whole, never cropped, edge and shadow behind it, a slight push
function ppShotPlate(g, name, x, y, w, t0, { dur = 2.2, rot = 0 } = {}) {
  const [iw, ih] = artSize(name), h = w * ih / iw, e = G(g, { x, y, r: rot, o: 0, s: .96 });
  mk('path', { d: ppRR(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 12), fill: '#2a2118', opacity: .22, transform: 'translate(10 14)' }, e);
  path(e, ppRR(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, 10), { fill: PP.cream });
  mk('image', { href: `../img/${name}.webp`, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, e);
  show(e, t0, .3, out);
  if (dur) tw(e, { s: 1.025 }, t0, dur, lin);
  return e;
}
// a code block: lines of coloured tokens, monospace and large
function ppCode(g, lines, x, y, { size = 40, lh = 1.5, t0, mono = MONO } = {}) {
  const grp = G(g, { x, y, o: t0 === undefined ? 1 : 0 });
  lines.forEach((toks, i) => {
    const t = mk('text', { x: 0, y: i * size * lh, fill: PP.cream, font: mono, 'font-size': size, 'font-weight': 700, 'xml:space': 'preserve' }, grp);
    toks.forEach(([str, fill]) => {
      const s = mk('tspan', { fill: fill || PP.cream }, t);
      s.textContent = str;
    });
  });
  if (t0 !== undefined) show(grp, t0, .25, lin);
  return grp;
}
// the same block typing itself in: q of the characters shown, then a cursor
function ppType(g, lines, x, y, t0, dur, { size = 40, lh = 1.5, cursor = true, mono = MONO } = {}) {
  const grp = G(g, { x, y }), total = lines.reduce((n, l) => n + l.reduce((m, [s]) => m + s.length, 0), 0) + lines.length;
  const spans = [];
  lines.forEach((toks, i) => {
    const t = mk('text', { x: 0, y: i * size * lh, fill: PP.cream, font: mono, 'font-size': size, 'font-weight': 700, 'xml:space': 'preserve' }, grp);
    toks.forEach(([str, fill]) => {
      const s = mk('tspan', { fill: fill || PP.cream }, t);
      s.textContent = ''; spans.push({ s, str, used: 0 });
    });
  });
  const cw = size * .62, cur = mk('rect', { x: 0, y: -size * .82, width: cw * .7, height: size * 1.05, fill: PP.mustard, opacity: 0 }, grp);
  prog(q => {
    let n = Math.floor(total * q), row = 0, col = 0;
    spans.forEach(o => {
      const show = Math.max(0, Math.min(o.str.length, n));
      o.s.textContent = o.str.slice(0, show);
      n -= o.str.length;
      if (n > 0) { /* this span fully shown */ }
    });
    // count visible chars per line for the cursor
    let left = Math.floor(total * q), line = 0, chars = 0;
    for (; line < lines.length; line++) {
      const len = lines[line].reduce((m, [s]) => m + s.length, 0) + 1;
      if (left <= len) { chars = Math.max(0, left - 1); break; }
      left -= len;
    }
    const prefix = lines[Math.min(line, lines.length - 1)].reduce((m, [s]) => m + s.length, 0);
    cur.setAttribute('x', Math.min(chars, prefix) * cw);
    cur.setAttribute('y', Math.min(line, lines.length - 1) * size * lh - size * .82);
  }, t0, dur, lin);
  if (cursor) clockRun(t => cur.setAttribute('opacity', (Math.floor(t * 2.1) % 2 && t > 0) ? 1 : 0), 0, { tail: true });
  else prog(() => cur.setAttribute('opacity', 0), t0, .01, lin);
  return { g: grp, cursor: cur };
}

/* ---------- props ---------- */
function ppCard(g, x, y, w, h, t0, { fill = PP.cream, rot = 0, tape = true, edge = PP.edge } = {}) {
  const e = G(g, { x, y, r: rot, o: 0, s: .94 });
  mk('path', { d: ppRR(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 14), fill: '#2a2118', opacity: .2, transform: 'translate(10 14)' }, e);
  path(e, ppRR(-w / 2, -h / 2, w, h, 10), { fill: edge });
  path(e, ppRR(-w / 2, -h / 2, w, h - 6, 10), { fill });
  mk('path', { d: ppRR(-w / 2, -h / 2, w, h - 6, 10), fill: 'url(#ppGrain)', opacity: .5 }, e);
  if (tape) { ppTape(e, -w * .33, -h / 2 + 2, 92, .0, -8); ppTape(e, w * .34, -h / 2 + 2, 92, .05, 7); }
  if (t0 === undefined) put(e, { o: 1, s: 1 }); else tw(e, { o: 1, s: 1 }, t0, .32, out);
  return e;
}
function ppLaptop(g, x, y, s, { open = true, screen = PP.screen } = {}) {
  const e = G(g, { x, y, s }), lid = G(e, {});
  // the lid: paper frame with a dark screen
  ppPaper(lid, ppRR(-210, -300, 420, 286, 22), PP.paperDeep, { edge: PP.edgeDeep });
  path(lid, ppRR(-190, -282, 380, 248, 12), { fill: screen });
  mk('path', { d: ppRR(-190, -282, 380, 248, 12), fill: 'url(#ppGrain)', opacity: .35 }, lid);
  const scr = G(lid, {});
  // the base, in perspective as two paper planes
  ppPaper(e, 'M-260 10L260 10L210 86L-210 86Z', PP.paperDeep, { edge: PP.edgeDeep });
  ppPaper(e, 'M-226 22L226 22L196 70L-196 70Z', '#f6eedd', { edge: null, sh: .06, grain: .3 });
  for (let i = 0; i < 4; i++) mk('path', { d: `M-160 ${32 + i * 9}H160`, stroke: PP.muted, 'stroke-width': 3, opacity: .5 }, e);
  mk('path', { d: 'M-70 22H70L62 70H-62Z', fill: PP.muted, opacity: .18 }, e);
  return { g: e, lid, screen: scr, open };
}
// a hard paper check mark
function ppCheck(g, x, y, size, t0, { colour = PP.teal, stroke = PP.cream } = {}) {
  const e = G(g, { x, y, s: .6, o: 0 });
  path(e, `M${-size * .5} ${-size * .02}L${-size * .08} ${size * .4}L${size * .55} ${-size * .42}`, { stroke: colour, 'stroke-width': size * .3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  path(e, `M${-size * .5} ${-size * .02}L${-size * .08} ${size * .4}L${size * .55} ${-size * .42}`, { stroke: stroke, 'stroke-width': size * .08, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .9 });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .26, back);
  sfx(BEAT_ID, t0, 'tick', 1.1);
  return e;
}
// a question mark of cut paper
function ppQ(g, x, y, size, t0) {
  const e = G(g, { x, y, r: -6, s: .5, o: 0 });
  ['#2a2118', PP.edge, PP.yellow || PP.mustard].forEach((fill, i) => {
    const t = T(e, '?', { x: i * 3, y: i * 4, size, fill, font: SANS, weight: 600, anchor: 'middle' });
    if (i === 0) t.setAttribute('opacity', .2);
  });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .24, back);
  return e;
}
// the thick computer-science textbook
function ppBook(g, x, y, s, { label = 'COMPUTER SCIENCE', title = 'CS 101' } = {}) {
  const e = G(g, { x, y, s });
  ppPaper(e, ppRR(-120, -170, 240, 340, 12), PP.teal, { edge: PP.tealDeep });
  ppPaper(e, ppRR(-96, -142, 192, 280, 8), PP.cream, { edge: '#d5c6aa', sh: .06 });
  ppInk(e, title, 0, -44, { size: 56, fill: PP.teal });
  ppInk(e, label, 0, 20, { size: 22, fill: PP.muted, weight: 500, ls: .06 });
  for (let i = 0; i < 3; i++) mk('path', { d: `M-52 ${64 + i * 22}H52`, stroke: PP.muted, 'stroke-width': 5, opacity: .45 }, e);
  // page edges
  mk('path', { d: ppRR(120, -158, 16, 316, 4), fill: PP.cream, opacity: .95 }, e);
  for (let i = 0; i < 7; i++) mk('path', { d: `M121 ${-150 + i * 44}H135`, stroke: PP.edge, 'stroke-width': 2 }, e);
  return e;
}
function ppSearch(g, x, y, w, text, t0, { logo = null } = {}) {
  const e = G(g, { x, y, o: 0, s: .95 });
  mk('path', { d: ppRR(-w / 2 - 4, -52, w + 8, 104, 52), fill: '#2a2118', opacity: .18, transform: 'translate(8 12)' }, e);
  path(e, ppRR(-w / 2, -52, w, 104, 52), { fill: PP.cream, stroke: PP.edgeDeep, 'stroke-width': 3 });
  mk('path', { d: ppRR(-w / 2, -52, w, 104, 52), fill: 'url(#ppGrain)', opacity: .4 }, e);
  const gx = -w / 2 + 54;
  path(e, ppEll(gx, -2, 19, 19), { stroke: PP.muted, 'stroke-width': 7, fill: 'none' });
  path(e, `M${gx + 14} 13L${gx + 30} 30`, { stroke: PP.muted, 'stroke-width': 8, 'stroke-linecap': 'round' });
  const size = inkW(text, 38, SANS, 500) > w - 190 ? 30 : 38;
  ppInk(e, text, -w / 2 + 92, 12, { size, fill: PP.inkSoft, weight: 500, anchor: 'start' });
  if (logo) ppLogo(e, logo, w / 2 - 54, 0, 56, undefined);
  show(e, t0, .3, out);
  return e;
}
function ppWindow(g, x, y, w, h, t0, { fill = PP.cream, bar = PP.paperDeep } = {}) {
  const e = G(g, { x, y, o: 0, s: .92 });
  mk('path', { d: ppRR(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 16), fill: '#2a2118', opacity: .22, transform: 'translate(10 14)' }, e);
  path(e, ppRR(-w / 2, -h / 2, w, h, 12), { fill: bar });
  path(e, ppRR(-w / 2, -h / 2, w, h - 8, 12), { fill });
  mk('path', { d: ppRR(-w / 2, -h / 2, w, h - 8, 12), fill: 'url(#ppGrain)', opacity: .45 }, e);
  [PP.red, PP.mustard, PP.teal].forEach((c, i) => mk('circle', { cx: -w / 2 + 30 + i * 26, cy: -h / 2 + 24, r: 8, fill: c }, e));
  if (t0 !== undefined) tw(e, { o: 1, s: 1 }, t0, .3, out);
  return e;
}
function ppRoad(g, pts, w = 96, t0, { colour = '#f4e7c8', line = PP.mustard } = {}) {
  const e = G(g, { o: t0 === undefined ? 1 : 0 });
  // build one ribbon along the points, plus a dashed centre line
  let left = [], right = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], a = Math.atan2(y1 - y0, x1 - x0), nx = Math.sin(a) * w / 2, ny = -Math.cos(a) * w / 2;
    if (!i) left.push([x0 + nx, y0 + ny]), right.push([x0 - nx, y0 - ny]);
    left.push([x1 + nx, y1 + ny]); right.push([x1 - nx, y1 - ny]);
  }
  const d = `M${left.map(p => p.join(' ')).join('L')}L${right.reverse().map(p => p.join(' ')).join('L')}Z`;
  ppPaper(e, d, colour, { edge: '#dccfae', sh: .14, grain: .5 });
  const mid = pts.slice(1, -1).map(p => p.join(' '));
  mk('path', { d: `M${pts[0].join(' ')}L${mid.join('L')}L${pts[pts.length - 1].join(' ')}`, stroke: line, 'stroke-width': 6, fill: 'none', 'stroke-dasharray': '26 22', opacity: .8 }, e);
  if (t0 !== undefined) show(e, t0, .4, lin);
  return e;
}
function ppStorage(g, x, y, w, h, label, value, t0) {
  const e = G(g, { x, y, o: 0, s: .9 });
  ppPaper(e, ppRR(-w / 2, -h / 2, w, h - 18, 10), PP.mustard, { edge: PP.mustardDeep });
  ppPaper(e, ppRR(-w / 2 + 18, -h / 2 + 26, w - 36, h - 58, 6), PP.cream, { edge: '#d5c6aa', sh: .07 });
  // a box lid, cut paper
  ppPaper(e, ppRR(-w / 2 - 12, -h / 2 - 34, w + 24, 46, 8), PP.mustardDeep, { edge: '#a9741e' });
  ppInk(e, label, 0, h / 2 - 58, { size: 26, fill: PP.cream, ls: .06 });
  ppInk(e, value, 0, 18, { size: 62, fill: PP.ink, font: MONO }).setAttribute('font-weight', 700);
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .3, back);
  return e;
}
function ppArray(g, x, y, t0) {
  const e = G(g, { x, y, o: 0 }), vals = ['10', '20', '30', '40'];
  vals.forEach((v, i) => {
    const cx = -246 + i * 164;
    ppPaper(e, ppRR(cx - 70, -70, 140, 140, 10), PP.teal);
    ppPaper(e, ppRR(cx - 56, -56, 112, 112, 6), PP.cream, { edge: '#d5c6aa', sh: .06 });
    ppInk(e, v, cx, 12, { size: 50, fill: PP.teal, font: MONO });
    ppInk(e, String(i), cx, 96, { size: 30, fill: PP.muted });
  });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1, y }, t0, .3, back);
  return e;
}
function ppFork(g, x, y, t0) {
  const e = G(g, { x, y, o: 0 });
  ppRoad(e, [[0, 160], [0, 30], [-120, -120]], 76, undefined);
  ppRoad(e, [[0, 30], [120, -120]], 76, undefined);
  ppKey(e, 'YES', -120, -180, .0, { size: 40, fill: PP.teal, ink: PP.cream });
  ppKey(e, 'NO', 120, -180, .1, { size: 40, fill: PP.red, ink: PP.cream });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .3, out);
  return e;
}
function ppLoop(g, x, y, t0) {
  const e = G(g, { x, y, o: 0 });
  path(e, 'M-118 20A118 88 0 1 1 86 -52', { stroke: PP.teal, 'stroke-width': 26, fill: 'none', 'stroke-linecap': 'round' });
  path(e, 'M86 -52l34 -46l-58 4Z', { fill: PP.teal, stroke: PP.tealDeep, 'stroke-width': 4, 'stroke-linejoin': 'round' });
  ppInk(e, 'repeat', 0, 150, { size: 34, fill: PP.muted });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .3, out);
  return e;
}
function ppMachine(g, x, y, t0) {
  const e = G(g, { x, y, o: 0 });
  ppPaper(e, ppRR(-150, -110, 300, 220, 14), PP.paperDeep);
  ppPaper(e, ppRR(-130, -90, 260, 180, 10), PP.cream, { edge: '#d5c6aa', sh: .06 });
  ppInk(e, 'f(x)', 0, -6, { size: 54, fill: PP.teal, font: MONO }).setAttribute('font-weight', 700);
  ppInk(e, 'input', -230, -8, { size: 30, fill: PP.muted });
  ppInk(e, 'output', 232, -8, { size: 30, fill: PP.muted });
  path(e, 'M-200 -6H-152', { stroke: PP.ink, 'stroke-width': 7, 'marker-end': '' });
  path(e, 'M152 -6H200', { stroke: PP.ink, 'stroke-width': 7 });
  path(e, 'M188 -20l16 14l-16 14', { stroke: PP.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  if (t0 <= .01) put(e, { o: 1 }); else tw(e, { o: 1 }, t0, .3, out);
  return e;
}
function ppBubble(g, x, y, w, h, t0, { rot = 0 } = {}) {
  const e = G(g, { x, y, r: rot, o: 0, s: .9 });
  mk('path', { d: ppRR(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 34), fill: '#2a2118', opacity: .2, transform: 'translate(10 14)' }, e);
  const d = `${ppRR(-w / 2, -h / 2, w, h, 30)}`;
  path(e, d, { fill: PP.cream, stroke: PP.edgeDeep, 'stroke-width': 4 });
  mk('path', { d, fill: 'url(#ppGrain)', opacity: .45 }, e);
  // the tail, a separate cut triangle
  path(e, `M${-w * .1} ${h / 2 - 4}L${-w * .22} ${h / 2 + 64}L${w * .08} ${h / 2 - 4}Z`, { fill: PP.cream, stroke: PP.edgeDeep, 'stroke-width': 4, 'stroke-linejoin': 'round' });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .3, back);
  return e;
}
function ppProgress(g, x, y, w, t0, { label = '' } = {}) {
  const e = G(g, { x, y, o: 0 });
  path(e, ppRR(-w / 2, -20, w, 40, 20), { fill: PP.cream, stroke: PP.edgeDeep, 'stroke-width': 3 });
  // a rect, not a rounded path: a fill is widened by setting its width
  const fill = mk('rect', { x: -w / 2 + 4, y: -16, width: 0, height: 32, rx: 16, fill: PP.teal }, e);
  ppInk(e, label, 0, -40, { size: 26, fill: PP.muted });
  if (t0 <= .01) put(e, { o: 1 }); else show(e, t0, .25, lin);
  return { g: e, fill, w };
}
function ppMagnifier(g, x, y, s, t0) {
  const e = G(g, { x, y, s, r: -24, o: 0 });
  mk('circle', { cx: 5, cy: 7, r: 124, fill: '#2a2118', opacity: .16 }, e);
  mk('circle', { cx: -2, cy: -2, r: 120, fill: 'rgba(255,255,255,.22)', stroke: PP.mustardDeep, 'stroke-width': 40 }, e);
  mk('circle', { cx: -2, cy: -2, r: 100, fill: 'none', stroke: PP.mustard, 'stroke-width': 30 }, e);
  path(e, 'M78 86L180 188', { stroke: PP.mustardDeep, 'stroke-width': 46, 'stroke-linecap': 'round' });
  path(e, 'M78 86L180 188', { stroke: PP.mustard, 'stroke-width': 30, 'stroke-linecap': 'round' });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .3, back);
  return e;
}
function ppEraser(g, x, y, s, t0) {
  const e = G(g, { x, y, s, r: -12, o: 0 });
  ppPaper(e, ppRR(-120, -60, 240, 120, 18), PP.pink, { edge: '#c97b6c' });
  ppPaper(e, ppRR(-120, -60, 92, 120, 18), PP.cream, { edge: '#d5c6aa', sh: .07 });
  ppInk(e, 'ERASER', 30, 10, { size: 24, fill: PP.cream, weight: 500, ls: .05 });
  if (t0 <= .01) put(e, { s: 1, o: 1 }); else tw(e, { s: 1, o: 1 }, t0, .3, back);
  return e;
}
function ppRobot(g, x, y, s, t0) {
  const e = G(g, { x, y, s, o: 0 });
  mk('ellipse', { cx: 6, cy: 6, rx: 96, ry: 14, fill: '#2a2118', opacity: .13 }, e);
  ppPaper(e, ppRR(-24, 4, 24, 70, 10), PP.tealDeep);
  ppPaper(e, ppRR(0, 4, 24, 70, 10), PP.tealDeep);
  ppPaper(e, ppRR(-92, -230, 184, 244, 22), PP.teal);
  ppPaper(e, ppRR(-66, -206, 132, 120, 12), PP.cream, { edge: '#d5c6aa', sh: .06 });
  ppInk(e, 'AI', 0, -150, { size: 62, fill: PP.teal });
  mk('circle', { cx: -30, cy: -128, r: 7, fill: PP.teal }, e); mk('circle', { cx: 30, cy: -128, r: 7, fill: PP.teal }, e);
  path(e, 'M-18 -108Q0 -96 18 -108', { stroke: PP.teal, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' });
  // antenna
  path(e, 'M0 -232V-280', { stroke: PP.ink, 'stroke-width': 8, 'stroke-linecap': 'round' });
  ppPaper(e, ppEll(0, -296, 20, 20), PP.red);
  // arms
  ppPaper(e, ppRR(-128, -200, 40, 150, 20), PP.tealDeep);
  ppPaper(e, ppRR(88, -200, 40, 150, 20), PP.tealDeep);
  if (t0 === undefined || t0 <= .01) put(e, { o: 1 }); else tw(e, { o: 1 }, t0, .35, out);
  return e;
}
function ppApp(g, x, y, w, h, t0, { title = 'Calculator' } = {}) {
  const e = ppWindow(g, x, y, w, h, t0, { fill: PP.cream });
  ppInk(e, title, 0, -h / 2 + 72, { size: 38, fill: PP.ink });
  return e;
}

/* ---------- transitions: one paper language for the ten scenes ---------- */
// the fold comes up over the picture and stops the scene
function ppFold(s, t0, { dur = .55 } = {}) {
  const g = G(s, {}), sheet = mk('rect', { x: -20, y: H, width: W + 40, height: 0, fill: PP.paper }, g);
  const grain = mk('rect', { x: -20, y: H, width: W + 40, height: 0, fill: 'url(#ppFibre)', opacity: .9 }, g);
  const crease = mk('rect', { x: -20, y: H, width: W + 40, height: 10, fill: '#000', opacity: .12 }, g);
  prog(q => {
    const hh = (H + 40) * q;
    sheet.setAttribute('y', H - hh + 20); sheet.setAttribute('height', hh);
    grain.setAttribute('y', H - hh + 20); grain.setAttribute('height', hh);
    crease.setAttribute('y', H - hh + 16);
  }, t0, dur, out);
  sfx(BEAT_ID, t0, 'page', .7);
  return g;
}
// the next scene opens under the sheet, which folds away downward
function ppUnfold(s, t0, { dur = .5 } = {}) {
  const g = G(s, {}), sheet = mk('rect', { x: -20, y: 0, width: W + 40, height: H + 40, fill: PP.paper }, g);
  const grain = mk('rect', { x: -20, y: 0, width: W + 40, height: H + 40, fill: 'url(#ppFibre)', opacity: .9 }, g);
  const crease = mk('rect', { x: -20, y: 0, width: W + 40, height: 9, fill: '#000', opacity: .12 }, g);
  prog(q => {
    const hh = (H + 40) * (1 - q);
    sheet.setAttribute('height', hh); grain.setAttribute('height', hh);
    crease.setAttribute('y', hh - 4);
  }, t0, dur, out);
  if (t0 <= .01) { /* on the first frame the sheet is still up */ }
  return g;
}
// a small torn-paper strip that hides a cut
function ppTear(s, t0, { dur = .4, colour = PP.paper } = {}) {
  const g = G(s, {});
  const pts = [];
  for (let i = 0; i <= 12; i++) pts.push([i / 12 * (W + 40) - 20, (i % 2 ? -18 : 18) + (i % 3 ? 6 : -8)]);
  const d = `M${pts.map(p => p.join(' ')).join('L')}L${W + 20} ${H + 40}L-20 ${H + 40}Z`;
  mk('path', { d, fill: colour }, g);
  const e = G(g, { y: H + 60 });
  tw(e, { y: -H - 60 }, t0, dur, out);
  return g;
}
