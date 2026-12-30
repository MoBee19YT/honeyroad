/* "Add goal": the bee swoops in, picks the item off its hexagon, leaves a trail of honeycomb to Goals and drops it into its new stop. A tap skips it. */
const FLY = (() => {
  let on = false; const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const io = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, out = t => 1 - (1 - t) ** 3, mid = b => [b.left + b.width / 2, b.top + b.height / 2];
  const curve = p => t => [0, 1].map(i => (1 - t) ** 3 * p[0][i] + 3 * (1 - t) ** 2 * t * p[1][i] + 3 * (1 - t) * t * t * p[2][i] + t ** 3 * p[3][i]);
  const find = ids => { for (const k of ids) { const e = document.querySelector(`[data-hx="${k}"] .hp`); if (e && e.offsetWidth) { const b = e.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) return e } } return null };

  async function go({ from, art, bee, tab, commit }) {
    if (on) return; if (calm.matches) return commit(); on = true;
    const fx = document.createElement('div'); fx.className = 'fx'; fx.innerHTML = `<svg class="rd"><g></g></svg><div class="it3">${art}</div><div class="bee">${bee}</div>`;
    document.body.append(fx); const road = fx.firstChild, item = fx.children[1], b = fx.children[2]; let skip = false, done = false; fx.onclick = () => skip = true;
    const W = innerWidth, H = innerHeight; let last = [0, 0], tilt = 0, sway = 0;
    const put = (x, y, s = 1) => { const dx = x - last[0]; last = [x, y]; tilt += (Math.max(-26, Math.min(26, dx * 1.6)) - tilt) * .2; sway += (Math.max(-34, Math.min(34, -dx * 2.2)) - sway) * .13; b.style.transform = `translate(${x}px,${y + Math.sin(performance.now() / 90) * 3 * s}px) rotate(${tilt}deg) scale(${s})` };
    const hold = (x, y, s, r = 0) => item.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
    const run = (ms, f) => new Promise(res => { const t0 = performance.now(), step = n => { const t = skip ? 1 : Math.min(1, (n - t0) / ms); f(t); t < 1 ? requestAnimationFrame(step) : res() }; requestAnimationFrame(step) });
    const burst = (x, y, n = 18, far = 110) => { if (skip) return; for (let i = 0; i < n; i++) { const e = document.createElement('i'), a = Math.random() * 6.28, d = far * (.4 + Math.random() * .8), z = 8 + Math.random() * 18; e.style.cssText = `left:${x - z / 2}px;top:${y - z / 2}px;width:${z}px;height:${z * .87}px;background:${['#ffd21f', '#ffb52e', '#fff3b8', '#e99a00'][i % 4]}`; fx.append(e); e.animate([{ transform: 'scale(.4)' }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 30}px) rotate(${a * 60}deg)`, offset: .5, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * d * 1.2}px,${Math.sin(a) * d + 130}px) rotate(${a * 140}deg) scale(.4)`, opacity: 0 }], { duration: 650 + Math.random() * 350, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' }) } };
    try {
      let start = [W / 2, -120], size = 1;
      if (from && tab) {
        const box = from.getBoundingClientRect(), [x, y] = mid(box), s0 = box.width / 100, side = x > W / 2 ? 1 : -1, grab = [x, y - box.height * .5 - 34]; hold(x, y, s0); from.style.visibility = 'hidden'; b.style.transform = 'translate(-300px,0)';
        /* 1. swoop in with a loop */
        const c = curve([[x + side * -W * .55, y - 260], [x - side * 60, y + 170], [x + side * 330, y - 60], grab]); await run(820, t => { const e = io(t), p = c(e); put(p[0], p[1], .8 + .2 * e); hold(x, y - Math.max(0, t - .75) * 18, s0 * (1 + Math.max(0, t - .7) * .3), t > .6 ? Math.sin(t * 60) * 5 : 0) });
        burst(x, y, 12, 70);
        /* 2. carry it to the Goals button and leave honeycomb on the way */
        const T = mid(tab.getBoundingClientRect()), up = Math.min(grab[1], T[1]) - 40, f = curve([grab, [grab[0], Math.max(60, up)], [T[0] + (grab[0] - T[0]) * .15, T[1] + (T[1] < H / 2 ? 240 : -300)], T]), pts = [], comb = road.firstChild;
        await run(1050, t => { const e = io(t), p = f(e), s = 1 - e * .62; put(p[0], p[1], s); hold(p[0] + sway * .5 * s, p[1] + (box.height * .5 + 30) * s, s0 * 1.05 * s, sway); const q = pts[pts.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 24) { const n = pts.length, side = n % 2 ? 11 : -11, u = document.createElementNS('http://www.w3.org/2000/svg', 'g'); u.setAttribute('transform', `translate(${p[0]} ${p[1]})`); u.innerHTML = `<use href="#hx0" x="-17" y="-14.7" width="34" height="29.4" transform="translate(${side} 0)" style="--rc:${['#ffcd1a', '#ffb81a', '#f7a600'][n % 3]}"/>`; comb.append(u); u.firstChild.animate([{ scale: 0 }, { scale: 1.15 }, { scale: 1 }], 220); pts.push(p) } });
        burst(...T, 14, 70); tab.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }], { duration: 380 }); road.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' }); start = T; size = .38;
      } else { b.style.transform = item.style.transform = 'translate(-300px,-300px)'; start = [W * .5, -90]; size = .8 }
      done = true; commit(); await new Promise(requestAnimationFrame);
      /* 3. down to the new stop */
      const li = document.querySelector('#goals>li:last-child'), stop = li?.querySelector('.stop'), pic = stop?.querySelector('.goalpic'), card = li?.querySelector('.gcard');
      if (stop && !skip) {
        stop.scrollIntoView({ block: 'center' }); pic.style.visibility = 'hidden'; card.style.opacity = 0; stop.style.scale = 0;
        const [x, y] = mid(pic.getBoundingClientRect()), s1 = pic.getBoundingClientRect().width / 100 || (pic.offsetWidth || 86) / 100, S = [x, stop.parentElement.getBoundingClientRect().top + stop.parentElement.offsetHeight / 2], g = Math.max(s1, .6), above = [S[0], S[1] - 165], c = curve([start, [start[0], start[1] + (S[1] - start[1]) * .7], [S[0] + (S[0] < W / 2 ? 300 : -300), S[1] - 320], above]);
        stop.animate([{ scale: 0, rotate: '-60deg' }, { scale: 1.12, rotate: '6deg', offset: .7 }, { scale: 1, rotate: '0deg' }], { duration: 520, delay: 380, easing: 'ease-out', fill: 'both' });
        await run(900, t => { const e = io(t), p = c(e), s = size + (1 - size) * out(t); put(p[0], p[1], s); hold(p[0] + sway * .5 * s, p[1] + 74 * s, g * s, sway) });
        const px = last[0], py = last[1] + 74; await run(260, t => { put(above[0], above[1] - t * 16, 1); const e = t * t; hold(px + (S[0] - px) * t, py + (S[1] - 3 - py) * e, g + ((pic.offsetWidth || 86) / 100 - g) * e, sway * (1 - t)) });
        fx.style.pointerEvents = 'none'; pic.style.visibility = ''; item.style.display = 'none'; burst(S[0], S[1], 26, 150); stop.animate([{ scale: '1.25 .8' }, { scale: '.9 1.14' }, { scale: '1.05 .97' }, { scale: '1' }], { duration: 420 }); card.style.opacity = ''; card.animate([{ opacity: 0, transform: `translateX(${card.getBoundingClientRect().left > S[0] ? -60 : 60}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1.4,.4,1)' });
        const q = curve([above, [S[0], S[1] - 330], [S[0] + 160, S[1] - 60], [W + 140, -120]]); await run(850, t => { const p = q(t * t); put(p[0], p[1], 1) });
      }
      if (stop) { pic.style.visibility = card.style.opacity = stop.style.scale = ''; for (const a of stop.getAnimations()) a.cancel() }
    } finally { if (!done) commit(); if (from) from.style.visibility = ''; on = false; fx.remove() }
  }
  /* a thing you just got hops from its hexagon to its place on the player, once its hexagon has turned round */
  function dress(id, spot) {
    if (calm.matches) return; const to = () => document.querySelector(`.gsp[data-spot="${spot}"]`), first = to()?.querySelector('.goalpic,img'); if (!first) return; first.style.visibility = 'hidden';
    setTimeout(() => {
      const a = find([id]), s = to(), pic = s?.querySelector('.goalpic,img'); if (!pic) return; const b = pic.getBoundingClientRect(), pop = () => { pic.style.visibility = ''; s.animate([{ scale: 1.28 }, { scale: .93 }, { scale: 1.04 }, { scale: 1 }], 380) };
      if (!a || b.bottom < 0 || b.top > innerHeight) return pop();
      const r = a.getBoundingClientRect(), c = a.firstElementChild.cloneNode(true); c.style.cssText += `;position:fixed;z-index:60;margin:0;left:${r.left}px;top:${r.top}px;width:${r.width}px!important;height:${r.height}px!important;pointer-events:none;object-fit:contain`; c.style.setProperty('width', r.width + 'px', 'important'); c.style.setProperty('height', r.height + 'px', 'important'); document.body.append(c);
      const x = b.left + b.width / 2 - r.left - r.width / 2, y = b.top + b.height / 2 - r.top - r.height / 2, k = b.width / r.width;
      c.animate([{ transform: 'none' }, { transform: `translate(${x * .5}px,${Math.min(0, y) - 70 + Math.max(0, y) * .2}px) scale(1.15) rotate(-10deg)`, offset: .5, easing: 'ease-in' }, { transform: `translate(${x}px,${y}px) scale(${k})` }], { duration: 620, easing: 'ease-out' }).onfinish = () => { c.remove(); pop() };
    }, 1360);
  }
  return { go, find, dress, busy: () => on };
})();
