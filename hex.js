/* The yellow 3D hexagons that the gear cards are made of. Each one is a little prism: its corners are placed in 3D, shaded and drawn
   once as flat polygons. Seen from the front each is an exact regular hexagon with a bevelled edge. They stand still; only the one
   whose "I have it" was pressed turns around once. */
const HEX = (() => {
  const R = 100, REST = { y: 0 }, TAU = Math.PI * 2;
  const ring = r => [0, 1, 2, 3, 4, 5].map(i => [r * Math.cos(i * TAU / 6), r * Math.sin(i * TAU / 6)]);
  const OUT = ring(R), RIM = ring(91.5), LIGHT = [-.36, -.66, .66];
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const tint = (c, k) => 'rgb(' + c.map((v, i) => Math.round(k > 1 ? v + (255 - v) * Math.min(1, k - 1) : v + ([176, 88, 0][i] - v) * Math.min(1, (1 - k) * 1.5))) + ')';
  const FACE1 = rgb('#ffe05a'), PIT1 = rgb('#ffcd1a'), SIDE1 = rgb('#e99a00'), FACE2 = rgb('#ffb52e'), PIT2 = rgb('#f29100'), SIDE2 = rgb('#c26a00'), LINE = '#dc9200';
  const html = (inner, id) => `<span class="hx3" data-hx="${id}"><svg viewBox="-125 -125 250 250" aria-hidden="true"></svg><span class="hi">${inner}</span></span>`;
  /* a whole card: the prism is the card itself and everything written on it turns with it */
  const card = (inner, id, cls = '') => `<article class="hx3 hxc ${cls}" data-hx="${id}"><svg viewBox="-100 -86.6 200 173.2" aria-hidden="true"></svg><div class="hi">${inner}</div></article>`;
  /* fit them together like honeycomb: every second column sits half a cell lower */
  function comb() {
    for (const box of document.querySelectorAll('.comb')) {
      const w = box.clientWidth, l = [...box.children]; if (!w) continue;
      /* one straight row; on a phone it slides sideways */
      if (box.classList.contains('line')) { const g = w < 700 ? 6 : 8, W = Math.max((w - (l.length - 1) * g) / l.length, Math.min(150, w * .37)); box.style.setProperty('--w', W + 'px'); l.forEach((el, i) => { el.style.left = i * (W + g) + 'px'; el.style.top = 0 }); box.style.height = Math.ceil(W * .866) + 2 + 'px'; continue }
      const g = w < 560 ? 7 : 11, want = +box.dataset.w || 285, n = Math.max(2, Math.min(l.length < 2 ? 2 : 99, Math.round((w - want * .25) / (want * .75 + g)))), W = Math.min(want * 1.25, (w - (n - 1) * g) / (.75 * (n - 1) + 1)), H = W * .866; let end = 0;
      box.style.setProperty('--w', W + 'px'); l.forEach((el, i) => { const c = i % n, y = Math.floor(i / n) * (H + g * 1.15) + (c % 2 ? (H + g * 1.15) / 2 : 0); el.style.left = c * (W * .75 + g) + 'px'; el.style.top = y + 'px'; end = Math.max(end, y + H) }); box.style.height = end + 22 + 'px';
    }
  }
  const S = new Map();

  function draw(s) {
    const T = 13, INN = RIM, SIDE = s.own ? SIDE2 : SIDE1, FACE = s.own ? FACE2 : FACE1, PIT = s.own ? PIT2 : PIT1;
    const cy = Math.cos(s.y), sy = Math.sin(s.y), side = Math.abs(sy), cp = Math.cos(.2 * side), sp = Math.sin(.2 * side);
    const turn = (x, y, z) => { const a = x * cy + z * sy, b = z * cy - x * sy; return [a, y * cp - b * sp, y * sp + b * cp] };
    const P = (x, y, z) => { const v = turn(x, y, z), k = 1 / (1 - v[2] * side / 800); return [v[0] * k, v[1] * k] };
    const lit = n => .72 + .44 * (n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    const pts = l => l.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' '), poly = (l, f) => `<polygon points="${pts(l)}" fill="${f}"/>`;
    const n = turn(0, 0, 1), front = n[2] > 0, z = front ? T : -T; let o = '';
    for (let i = 0; i < 6; i++) { const a = OUT[i], b = OUT[(i + 1) % 6], m = turn(Math.cos((i + .5) * TAU / 6), Math.sin((i + .5) * TAU / 6), 0); if (m[2] > 0) o += poly([P(...a, T), P(...b, T), P(...b, -T), P(...a, -T)], tint(SIDE, lit(m))) }
    const k = 1 - .14 * side; o += poly(OUT.map(q => P(...q, z)), tint(FACE, k));
    const pit = z;
    for (let i = 0; i < 6; i++) { const j = (i + 1) % 6, up = -Math.sin((i + .5) * TAU / 6); o += poly([P(...OUT[i], z), P(...OUT[j], z), P(...INN[j], z), P(...INN[i], z)], tint(FACE, k * (up > 0 ? 1 + .45 * up : 1 + .3 * up))) }
    o += poly(INN.map(q => P(...q, z)), tint(SIDE, .95)) + poly(INN.map(q => P(q[0] * .985, q[1] * .985, z)), tint(PIT, k));
    if (front) o += '';
    else if (s.tick) { const m = [[-46, 4], [-29, -13], [-11, 6], [30, -36], [47, -19], [-11, 39]], q = (d, c) => poly(m.map(([x, y]) => P(-x * s.tick, y * s.tick + d, pit)), c); o += q(5, '#b56400') + q(0, '#1b1710') }
    else { const box = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(q => P(...q, pit)), '#1b1710'); o += box(-36, -34, 17, 32) + box(19, -34, 17, 32) + box(-28, 20, 56, 11) + box(-38, 10, 11, 14) + box(27, 10, 11, 14) }
    s.svg.innerHTML = o;
    if (s.card) {
      s.hi.style.visibility = front ? '' : 'hidden';
      const h = T, c = P(0, 0, h), ex = P(1, 0, h), ey = P(0, 1, h), w = s.w / 200;
      s.hi.style.transform = `matrix(${[ex[0] - c[0], ex[1] - c[1], ey[0] - c[0], ey[1] - c[1], c[0] * w, c[1] * w].map(v => v.toFixed(4))})`; return;
    }
    /* the item follows the face, but only half as much, so it stays easy to read */
    const h = T + 14, c = P(0, 0, T * .8), e0 = P(0, 0, h), ex = P(1, 0, h), ey = P(0, 1, h), w = s.w / 250, m = .5, g = 1;
    s.hi.style.visibility = n[2] > .08 ? '' : 'hidden'; const q = Math.min(1, Math.max(0, n[2]) * 2.2);
    s.hi.style.transform = `translate(${(c[0] * w).toFixed(1)}px,${(c[1] * w).toFixed(1)}px) matrix(${[(1 - m) + m * (ex[0] - e0[0]), m * (ex[1] - e0[1]), m * (ey[0] - e0[0]), (1 - m) + m * (ey[1] - e0[1]), 0, 0].map(v => v.toFixed(3))}) scale(${(g * q).toFixed(3)},${g.toFixed(3)})`;
  }
  function mount() {
    comb(); for (const [k, s] of S) if (!s.el.isConnected) S.delete(k);
    for (const el of document.querySelectorAll('.hx3')) { const k = el.dataset.hx, old = S.get(k); if (old && old.el === el) { if (el.offsetWidth && el.offsetWidth !== old.w) { old.w = el.offsetWidth; draw(old) } continue }
      const card = el.classList.contains('hxc'), s = { card, own: el.classList.contains('own'), ...REST, el, svg: el.firstChild, hi: el.lastChild, w: el.offsetWidth || 190 }; S.set(k, s); draw(s) }
  }
  /* half a turn to the back, a tick gets stamped on it, and half a turn on to the new colour */
  function flip(ids, own) {
    const s = ids.map(k => S.get(k)).find(s => s && s.el.offsetWidth); if (!s || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, A = 420, B = own ? 460 : 0, C = 460, t0 = performance.now(); s.own = !own; s.el.classList.toggle('own', !own); s.el.classList.add('turning');
    const step = now => {
      if (!s.el.isConnected) return; const t = now - t0, end = t >= A + B + C;
      s.y = end ? 0 : t < A ? Math.PI * ease(t / A) : t < A + B ? Math.PI : Math.PI * (1 + ease((t - A - B) / C));
      if (s.y > Math.PI / 2 || end) { s.own = own; s.el.classList.toggle('own', own) }
      const k = Math.min(1, Math.max(0, (t - A + 60) / 200)); s.tick = own ? .001 + (k < 1 ? k * (2.1 - 1.1 * k) * 1.12 : 1.12 - .12 * Math.min(1, (t - A - 140) / 120)) : 0;
      s.el.style.transform = end ? '' : `scale(${(1 + .1 * Math.sin(Math.min(1, t / (A + B + C)) * Math.PI)).toFixed(3)})`; if (end) { s.tick = 0; s.el.classList.remove('turning') } draw(s); if (!end) requestAnimationFrame(step);
    }; step(t0);
  }
  let lay = 0; addEventListener('resize', () => { cancelAnimationFrame(lay); lay = requestAnimationFrame(() => { comb(); for (const s of S.values()) if (s.el.offsetWidth) { s.w = s.el.offsetWidth; draw(s) } }) });
  return { html, card, mount, flip };
})();
