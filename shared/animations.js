/* Falling petals, flowers, confetti, bursts and scroll reveals. All drawn in code. */
window.FX = (function () {
  let cv, ctx, W, H, parts = [], type, colors;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function size() { const r = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); }
  function piece(x, y, burst) {
    return { x, y, s: rnd(6, 13), vx: burst ? rnd(-6, 6) : rnd(-.4, .4), vy: burst ? rnd(-10, 1) : rnd(.5, 1.6),
      a: rnd(0, 6.3), va: rnd(-.04, .04), c: colors[Math.floor(rnd(0, colors.length))], burst };
  }
  function draw(p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.globalAlpha = .85;
    if (p.kind === 'heart') {
      ctx.beginPath(); ctx.moveTo(0, p.s * .45);
      ctx.bezierCurveTo(-p.s * 1.35, -p.s * .35, -p.s * .55, -p.s * 1.35, 0, -p.s * .62);
      ctx.bezierCurveTo(p.s * .55, -p.s * 1.35, p.s * 1.35, -p.s * .35, 0, p.s * .45); ctx.fill();
    }
    else if (p.kind === 'spark') {
      ctx.globalAlpha = Math.max(.1, .9 - p.y / H);
      ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(p.s * .3, -p.s * .3); ctx.lineTo(p.s, 0);
      ctx.lineTo(p.s * .3, p.s * .3); ctx.lineTo(0, p.s); ctx.lineTo(-p.s * .3, p.s * .3);
      ctx.lineTo(-p.s, 0); ctx.lineTo(-p.s * .3, -p.s * .3); ctx.closePath(); ctx.fill();
    }
    else if (type === 'confetti') ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2 * Math.abs(Math.sin(p.a * 2)) + 1);
    else if (type === 'marigold') { for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.ellipse(p.s * .45, 0, p.s * .42, p.s * .25, 0, 0, 7); ctx.fill(); } }
    else { ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.bezierCurveTo(p.s, -p.s * .5, p.s * .7, p.s * .7, 0, p.s);
      ctx.bezierCurveTo(-p.s * .7, p.s * .3, -p.s, -p.s * .6, 0, -p.s); ctx.fill(); }
    ctx.restore();
  }
  function loop() {
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter(p => !((p.burst || p.oneShot) && p.y > H + 30));
    for (const p of parts) {
      p.x += p.vx + Math.sin(p.a) * .5; p.y += p.vy; p.a += p.va + .008;
      if (p.burst) { p.vy += .2; p.vx *= .98; }
      else if (!p.oneShot && p.y > H + 20) { p.y = -20; p.x = rnd(0, W); }
      draw(p);
    }
    requestAnimationFrame(loop);
  }
  /* Original corner bouquet as SVG */
  function corner(gold, accent) {
    let s = '<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="' + gold + '" stroke-width="2">' +
      '<path d="M0 20C70 20 110 50 130 120"/><path d="M20 0C20 70 50 110 120 130"/><path d="M0 0C50 30 70 60 80 90"/></g>';
    [[70,28],[112,66],[28,70],[66,112],[124,112],[118,132]].forEach(([x, y]) =>
      s += `<ellipse cx="${x}" cy="${y}" rx="14" ry="6" fill="${gold}" opacity=".55" transform="rotate(45 ${x} ${y})"/>`);
    [[36,36,1.5],[92,42,.8],[42,92,.8],[84,90,1]].forEach(([x, y, k]) => {
      s += `<g transform="translate(${x} ${y}) scale(${k})">`;
      for (let i = 0; i < 6; i++) s += `<ellipse cy="-12" rx="8" ry="12" fill="${accent}" stroke="${gold}" transform="rotate(${i * 60})"/>`;
      s += `<circle r="7" fill="${gold}"/></g>`;
    });
    return s + '</svg>';
  }
  function firework(x, y) {
    for (let i = 0; i < 38; i++) {
      const a = rnd(0, Math.PI * 2), speed = rnd(1.5, 4.5), p = piece(x, y, true);
      p.s = rnd(2, 5); p.vx = Math.cos(a) * speed; p.vy = Math.sin(a) * speed; p.kind = 'spark';
      parts.push(p);
    }
  }
  return {
    start(t, c) {
      type = t; colors = c;
      cv = document.createElement('canvas'); cv.id = 'fx'; document.body.appendChild(cv); ctx = cv.getContext('2d');
      size(); addEventListener('resize', size);
      if (still) return;
      for (let i = 0; i < (W < 600 ? 22 : 45); i++) parts.push(piece(rnd(0, W), rnd(-H, H)));
      loop();
    },
    burst(x, y) { if (!still) for (let i = 0; i < 90; i++) parts.push(piece(x ?? W / 2, y ?? H / 2, true)); },
    opening() {
      if (still) return;
      const count = W < 600 ? 44 : 76;
      for (let i = 0; i < count; i++) {
        const p = piece(rnd(0, W), rnd(-120, -10), false);
        p.vx = rnd(-.8, .8); p.vy = rnd(2, 4); p.s = rnd(7, 14);
        p.oneShot = true; p.kind = Math.random() < .62 ? 'heart' : 'flower';
        parts.push(p);
      }
      firework(W * .24, H * .34); firework(W * .76, H * .34);
    },
    flowers(gold, accent) {
      ['tl','tr','bl','br'].forEach(k => { const d = document.createElement('div'); d.className = 'corner ' + k;
        d.innerHTML = corner(gold, accent); document.body.appendChild(d); });
    },
    reveal() {
      const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 });
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    }
  };
})();
