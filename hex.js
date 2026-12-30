/* The yellow 3D hexagons that the gear cards are made of. Each one is a real little prism: its corners are turned in 3D, shaded and drawn as flat
   polygons, the same look as the cube bees. They face the pointer, tip while you scroll, and a tap sends a wave of flips through them. */
const HEX = (() => {
  const R = 100, COIN = { y: .46, p: -.34 }, CARD = { y: 0, p: .2 }, TAU = Math.PI * 2, calm = matchMedia('(prefers-reduced-motion:reduce)');
  const ring = r => [0, 1, 2, 3, 4, 5].map(i => [r * Math.cos(i * TAU / 6), r * Math.sin(i * TAU / 6)]);
  const OUT = ring(R), RIM = ring(94), LIGHT = [-.36, -.66, .66], CELLS = [[0, 0], ...[0, 1, 2, 3, 4, 5].map(i => [44 * Math.cos((i + .5) * TAU / 6), 44 * Math.sin((i + .5) * TAU / 6)])];
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const tint = (c, k) => 'rgb(' + c.map((v, i) => Math.round(k > 1 ? v + (255 - v) * Math.min(1, k - 1) : v + ([176, 88, 0][i] - v) * Math.min(1, (1 - k) * 1.5))) + ')';
  const FACE1 = rgb('#ffe05a'), PIT1 = rgb('#ffcd1a'), SIDE1 = rgb('#e99a00'), FACE2 = rgb('#ffb52e'), PIT2 = rgb('#f29100'), SIDE2 = rgb('#c26a00'), LINE = '#dc9200';
  const html = (inner, id) => `<span class="hx3" data-hx="${id}"><svg viewBox="-125 -125 250 250" aria-hidden="true"></svg><span class="hi">${inner}</span></span>`;
  /* a whole card: the prism is the card itself and everything written on it turns with it */
  const card = (inner, id, cls = '') => `<article class="hx3 hxc ${cls}" data-hx="${id}"><svg viewBox="-100 -86.6 200 173.2" aria-hidden="true"></svg><div class="hi">${inner}</div></article>`;
  /* fit them together like honeycomb: every second column sits half a cell lower */
  function comb() {
    for (const box of document.querySelectorAll('.comb')) {
      const w = box.clientWidth, l = [...box.children]; if (!w) continue; const g = w < 560 ? 7 : 11, want = +box.dataset.w || 285, n = Math.max(2, Math.min(l.length < 2 ? 2 : 99, Math.round((w - want * .25) / (want * .75 + g)))), W = Math.min(want * 1.25, (w - (n - 1) * g) / (.75 * (n - 1) + 1)), H = W * .866; let end = 0;
      box.style.setProperty('--w', W + 'px'); l.forEach((el, i) => { const c = i % n, y = Math.floor(i / n) * (H + g * 1.15) + (c % 2 ? (H + g * 1.15) / 2 : 0); el.style.left = c * (W * .75 + g) + 'px'; el.style.top = y + 'px'; end = Math.max(end, y + H) }); box.style.height = end + 22 + 'px';
    }
  }
  const S = new Map(); let raf = 0, last = 0, px = 0, py = 0, near = 0, tip = 0, scr = scrollY, waves = [];

  function draw(s) {
    const T = s.card ? 13 : 24, INN = s.card ? RIM : ring(80), dip = s.card ? 5 : 10, SIDE = s.own ? SIDE2 : SIDE1, FACE = s.own ? FACE2 : FACE1, PIT = s.own ? PIT2 : PIT1;
    const cy = Math.cos(s.y), sy = Math.sin(s.y), cp = Math.cos(s.p), sp = Math.sin(s.p);
    const turn = (x, y, z) => { const a = x * cy + z * sy, b = z * cy - x * sy; return [a, y * cp - b * sp, y * sp + b * cp] };
    const P = (x, y, z) => { const v = turn(x, y, z), k = 1 / (1 - v[2] / 800); return [v[0] * k, v[1] * k] };
    const lit = n => .72 + .44 * (n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    const pts = l => l.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' '), poly = (l, f) => `<polygon points="${pts(l)}" fill="${f}"/>`;
    const n = turn(0, 0, 1), front = n[2] > 0, z = front ? T : -T; let o = '';
    for (let i = 0; i < 6; i++) { const a = OUT[i], b = OUT[(i + 1) % 6], m = turn(Math.cos((i + .5) * TAU / 6), Math.sin((i + .5) * TAU / 6), 0); if (m[2] > 0) o += poly([P(...a, T), P(...b, T), P(...b, -T), P(...a, -T)], tint(SIDE, lit(m))) }
    const k = Math.max(.86, lit(front ? n : n.map(v => -v)) + .06); o += poly(OUT.map(q => P(...q, z)), tint(FACE, k));
    const pit = front ? T - dip : -T + dip;
    for (let i = 0; i < 6; i++) { const a = INN[i], b = INN[(i + 1) % 6], m = turn(-Math.cos((i + .5) * TAU / 6), -Math.sin((i + .5) * TAU / 6), 0); o += poly([P(...a, z), P(...b, z), P(...b, pit), P(...a, pit)], tint(SIDE, lit(m) * .92)) }
    o += poly(INN.map(q => P(q[0] * .985, q[1] * .985, pit)), tint(PIT, k));
    if (front && s.card) o += ''; else if (front) o += `<path d="${CELLS.map(([x, y]) => 'M' + ring(24).map(q => P(x + q[0], y + q[1], pit).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z').join('')}" fill="none" stroke="${LINE}" stroke-width="3"/>`;
    else { const box = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(q => P(...q, pit)), '#1b1710'); o += box(-36, -34, 17, 32) + box(19, -34, 17, 32) + box(-28, 20, 56, 11) + box(-38, 10, 11, 14) + box(27, 10, 11, 14) }
    s.svg.innerHTML = o;
    if (s.card) {
      const h = T - dip, c = P(0, 0, h), ex = P(1, 0, h), ey = P(0, 1, h), w = s.w / 200, g = 1 + s.l * .05;
      s.hi.style.visibility = n[2] > .04 ? '' : 'hidden'; s.el.style.setProperty('--l', s.l.toFixed(3));
      s.hi.style.transform = `matrix(${[ex[0] - c[0], ex[1] - c[1], ey[0] - c[0], ey[1] - c[1], c[0] * w, c[1] * w].map(v => v.toFixed(4))})`; s.el.style.transform = `scale(${g.toFixed(3)})`; s.el.style.zIndex = s.l > .15 || Math.abs(s.vy) > 1 ? 5 : ''; return;
    }
    /* the item floats in front of the face and turns with it, but only half as much, so it stays easy to read */
    const h = T + 14 + s.l * 40, c = P(0, 0, T * .8), e0 = P(0, 0, h), ex = P(1, 0, h), ey = P(0, 1, h), w = s.w / 250, m = .5, g = 1 + s.l * .1;
    s.hi.style.visibility = n[2] > .08 ? '' : 'hidden'; const q = Math.min(1, Math.max(0, n[2]) * 2.2);
    s.hi.style.transform = `translate(${(c[0] * w).toFixed(1)}px,${((c[1] - s.l * 9) * w).toFixed(1)}px) matrix(${[(1 - m) + m * (ex[0] - e0[0]), m * (ex[1] - e0[1]), m * (ey[0] - e0[0]), (1 - m) + m * (ey[1] - e0[1]), 0, 0].map(v => v.toFixed(3))}) scale(${(g * q).toFixed(3)},${g.toFixed(3)})`;
  }
  const see = new IntersectionObserver(l => { for (const e of l) { const s = [...S.values()].find(s => s.el === e.target); if (s) s.on = e.isIntersecting } wake() }, { rootMargin: '60px' });

  function mount() {
    comb();
    for (const [k, s] of S) if (!s.el.isConnected) { see.unobserve(s.el); s.gone = 1 }
    for (const el of document.querySelectorAll('.hx3')) {
      const k = el.dataset.hx, old = S.get(k); if (old && old.el === el) continue;
      const card = el.classList.contains('hxc'), REST = card ? CARD : COIN, s = { card, own: el.classList.contains('own'), REST, y: REST.y, p: REST.p, vy: 0, vp: 0, l: 0, vl: 0, turn: 0, ...(old ? { y: old.y, p: old.p, vy: old.vy, vp: old.vp, l: old.l, turn: old.turn } : {}), el, svg: el.firstChild, hi: el.lastChild, w: el.offsetWidth || 190, on: false, gone: 0 };
      if (calm.matches) { s.y = REST.y; s.p = REST.p; s.l = 0 }
      S.set(k, s); draw(s); see.observe(el);
    }
    for (const [k, s] of S) if (s.gone) S.delete(k);
    wake();
  }
  function frame(t) {
    raf = 0; const dt = Math.min(.033, (t - last) / 1000 || .016); last = t; let busy = near > .01 || waves.length > 0;
    tip *= Math.exp(-dt * 7); if (Math.abs(tip) > .004) busy = true;
    const live = [...S.values()].filter(s => s.on && s.el.isConnected);
    for (const s of live) { const b = s.el.getBoundingClientRect(); s.x = b.left + b.width / 2; s.t = b.top + b.height / 2; if (s.el.offsetWidth) s.w = s.el.offsetWidth }
    waves = waves.filter(w => { w.r += dt * 1100; for (const s of live) if (!w.hit.has(s) && Math.hypot(s.x - w.x, s.t - w.y) <= w.r) { w.hit.add(s); s.turn += TAU * w.dir; s.vl += 7 } return w.r < 2200 });
    for (const s of live) {
      const dx = px - s.x, dy = py - s.t, d = Math.hypot(dx, dy), f = near * Math.exp(-d * d / 150000), over = near && d < s.w * .5 ? 1 : 0;
      const REST = s.REST, my = s.card ? .34 : .95, mp = s.card ? .3 : .8, ty = REST.y * (1 - f) + Math.max(-my, Math.min(my, dx / 170 * my)) * f + s.turn, tp = REST.p * (1 - f) + (Math.max(-mp, Math.min(mp, -dy / 190 * mp)) + (s.card ? .08 : 0)) * f + tip * (s.card ? .6 : 1);
      s.vy += ((ty - s.y) * 62 - s.vy * 8.5) * dt; s.y += s.vy * dt; s.vp += ((tp - s.p) * 80 - s.vp * 10) * dt; s.p += s.vp * dt; s.vl += ((over - s.l) * 150 - s.vl * 11) * dt; s.l += s.vl * dt;
      const move = Math.abs(ty - s.y) + Math.abs(s.vy) + Math.abs(tp - s.p) + Math.abs(s.vp) + Math.abs(over - s.l) + Math.abs(s.vl);
      if (move > .012) { busy = true; draw(s); s.still = 0 } else if (!s.still) { s.still = 1; s.y -= s.turn; s.turn = 0; draw(s) }
    }
    if (busy) wake();
  }
  const wake = () => { if (!raf && !calm.matches && !document.hidden) { if (performance.now() - last > 100) last = performance.now(); raf = requestAnimationFrame(frame) } };
  const wave = (x, y, dir = 1) => { if (calm.matches) return; waves.push({ x, y, r: 0, dir, hit: new Set() }); wake() };
  /* little hexagons fly out of the one you just got */
  function burst(id) {
    const s = S.get(id); if (!s || calm.matches) return; const b = s.el.getBoundingClientRect(), box = document.createElement('div'); box.className = 'hxb'; document.body.append(box);
    s.turn += TAU * 2; s.vl += 16; wake();
    for (let i = 0; i < 34; i++) { const e = document.createElement('i'), a = Math.random() * TAU, d = 90 + Math.random() * 190, z = 10 + Math.random() * 24, X = Math.cos(a) * d, Y = Math.sin(a) * d - 60; e.style.cssText = `left:${b.left + b.width / 2 - z / 2}px;top:${b.top + b.height / 2 - z / 2}px;width:${z}px;height:${z * .87}px;background:${['#ffd21f', '#f7b000', '#fff3b8', '#e99a00', '#1b1710'][i % 5]}`; box.append(e);
      e.animate([{ transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: `translate(${X}px,${Y}px) rotate(${a * 200}deg)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${X * 1.25}px,${Y + 260}px) rotate(${a * 420}deg) scale(.6)`, opacity: 0 }], { duration: 950 + Math.random() * 450, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' }) }
    setTimeout(() => box.remove(), 1500);
  }
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; px = e.clientX; py = e.clientY; near = 1; wake() }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { near = 0; wake() });
  addEventListener('scroll', () => { const d = scrollY - scr; scr = scrollY; tip = Math.max(-.7, Math.min(.7, tip + d * .004)); wake() }, { passive: true });
  let lay = 0; addEventListener('resize', () => { cancelAnimationFrame(lay); lay = requestAnimationFrame(() => { comb(); for (const s of S.values()) if (s.el.offsetWidth) { s.w = s.el.offsetWidth; draw(s) } wake() }) });
  /* now and then one of them flips on its own */
  setInterval(() => { if (document.hidden || calm.matches) return; const l = [...S.values()].filter(s => s.on && s.el.isConnected && s.el.offsetWidth); if (l.length) { const s = l[Math.floor(Math.random() * l.length)]; s.turn += TAU * (Math.random() < .5 ? -1 : 1); s.vl += 6; wake() } }, 4200);
  return { html, card, mount, wave, burst, flip(id) { const s = S.get(id); if (s && !calm.matches) { s.turn += TAU; wake() } } };
})();
