/* Sonido de caja de música compartido */
var Box = (function () {
  var ac = null, master = null;
  function ctx() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = .9;
      // eco suave
      var d = ac.createDelay(); d.delayTime.value = .28;
      var fb = ac.createGain(); fb.gain.value = .28;
      var wet = ac.createGain(); wet.gain.value = .35;
      master.connect(ac.destination); master.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(ac.destination);
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function note(f, t, vol, len) {
    try {
      var a = ctx(); t = t || a.currentTime; vol = vol || .12; len = len || 1.6;
      [[1, 'sine', 1], [2, 'triangle', .25], [4.01, 'sine', .08]].forEach(function (p) {
        var o = a.createOscillator(), g = a.createGain();
        o.type = p[1]; o.frequency.value = f * p[0];
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * p[2], t + .005);
        g.gain.exponentialRampToValueAtTime(.0001, t + len / (p[0] > 1 ? 2 : 1));
        o.connect(g); g.connect(master); o.start(t); o.stop(t + len + .1);
      });
    } catch (_) {}
  }
  var scale = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880];
  return { note: note, ctx: ctx, scale: scale, byX: function (px, W) { note(scale[Math.min(9, Math.floor(px / W * 10))]); } };
})();

/* Jardín de tulipanes */
var Garden = (function () {
  var cv = document.getElementById('gc'), x = cv.getContext('2d'), W, H, GY, u, D;
  var T = [], P = [], B = [], S = [], F = [], n = 0, tilt = 0, tiltS = 0, heartAt = 0, running = false, raf = 0;
  var hr = new Date().getHours(), night = hr >= 19 || hr < 6;
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (night) document.getElementById('gtop').classList.add('night');
  function size() {
    D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight;
    cv.width = W * D; cv.height = H * D; x.setTransform(D, 0, 0, D, 0, 0); GY = H * .78; u = Math.min(W, 520) / 20;
  }
  var pal = [['#ff5c8a', '#c92f5e'], ['#ffb3c7', '#e8749a'], ['#ffd24a', '#e09a14'], ['#ff8a5c', '#d9532c'], ['#c77dff', '#8a3fd0'], ['#fff6f9', '#eab0c6'], ['#ff3d6e', '#a81c45']];
  function cnt() { document.getElementById('gcnt').textContent = '🌷 ' + n; }
  function add(hx, hy, k, delay, col) {
    var c = col || pal[Math.floor(Math.random() * pal.length)], ry = GY + Math.random() * (H - GY - 70) + 10;
    hy = Math.min(hy, ry - 50);
    T.push({ rx: hx + (Math.random() - .5) * 26, ry: ry, hx: hx, hy: hy, c: c, k: k * (.85 + Math.random() * .35), ph: Math.random() * 6.28, b: performance.now() + (delay || 0) });
    T.sort(function (a, b) { return a.ry - b.ry; }); n++; cnt();
  }
  function petal(h, w) { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-w, -h * .25, -w * .85, -h * .85, 0, -h); x.bezierCurveTo(w * .85, -h * .85, w, -h * .25, 0, 0); x.fill(); }
  function wind(now) { return tiltS * 2.2 + Math.sin(now / 1700) * .55 + Math.sin(now / 530) * .12; }
  function draw(t, now, wd) {
    var a = now - t.b; if (a < 0) return;
    var p = Math.min(a / 1500, 1); p = 1 - Math.pow(1 - p, 3);
    var o = Math.min(Math.max((a - 900) / 1500, 0), 1); o = o * o * (3 - 2 * o);
    var hx = t.rx + (t.hx - t.rx) * p, hy = t.ry + (t.hy - t.ry) * p, len = t.ry - hy;
    var sw = (wd + Math.sin(now / 900 + t.ph) * .3) * len * .11, bx = hx + sw;
    x.lineCap = 'round'; x.strokeStyle = night ? '#3c7350' : '#4f8f5b'; x.lineWidth = Math.max(2, u * .2 * t.k);
    x.beginPath(); x.moveTo(t.rx, t.ry); x.quadraticCurveTo(t.rx, (t.ry + hy) / 2, bx, hy); x.stroke();
    var lx = t.rx + (bx - t.rx) * .18, ly = t.ry - len * .28, ls = u * 1.7 * t.k * p;
    x.fillStyle = night ? '#4f8a5a' : '#6fae73';
    x.beginPath(); x.moveTo(lx, ly); x.quadraticCurveTo(lx - ls * 1.1, ly - ls * .4 + sw * .1, lx - ls * .7, ly - ls * 1.6); x.quadraticCurveTo(lx - ls * .1, ly - ls * .6, lx, ly); x.fill();
    x.fillStyle = night ? '#447d4f' : '#5c9d64';
    x.beginPath(); x.moveTo(lx, ly + 4); x.quadraticCurveTo(lx + ls * 1.1, ly - ls * .2 + sw * .1, lx + ls * .8, ly - ls * 1.3); x.quadraticCurveTo(lx + ls * .1, ly - ls * .4, lx, ly + 4); x.fill();
    var h = u * 1.7 * t.k * (.3 + .7 * p) * (.7 + .3 * o), w = h * .5;
    x.save(); x.translate(bx, hy); x.rotate(sw / Math.max(len, 30) * .9);
    if (night) { x.shadowColor = t.c[0]; x.shadowBlur = 12; }
    x.fillStyle = t.c[1]; x.save(); x.rotate(-(.08 + .5 * o)); petal(h, w); x.restore(); x.save(); x.rotate(.08 + .5 * o); petal(h, w); x.restore();
    x.fillStyle = t.c[0]; petal(h * .96, w * .95);
    x.shadowBlur = 0;
    x.fillStyle = 'rgba(255,255,255,.22)'; x.save(); x.translate(-w * .25, -h * .1); petal(h * .6, w * .3); x.restore();
    x.restore();
  }
  function bg(now) {
    var g = x.createLinearGradient(0, 0, 0, GY);
    if (night) { g.addColorStop(0, '#12061a'); g.addColorStop(.6, '#4a1a45'); g.addColorStop(1, '#b4507a'); }
    else { g.addColorStop(0, '#ffc6d8'); g.addColorStop(.6, '#ffe2d6'); g.addColorStop(1, '#fff1d6'); }
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (night) {
      S.forEach(function (s) { x.globalAlpha = .4 + .6 * Math.abs(Math.sin(now / 900 * s.v + s.p)); x.fillStyle = '#fff'; x.fillRect(s.x * W, s.y * GY, s.r, s.r); });
      x.globalAlpha = 1;
      x.fillStyle = '#fff4e0'; x.shadowColor = '#ffe9c4'; x.shadowBlur = 40; x.beginPath(); x.arc(W * .78, GY * .3, u * 1.6, 0, 6.3); x.fill(); x.shadowBlur = 0;
      x.fillStyle = '#4a1a45'; x.beginPath(); x.arc(W * .78 + u * .7, GY * .3 - u * .4, u * 1.4, 0, 6.3); x.fill();
    } else {
      var s = x.createRadialGradient(W * .75, GY * .8, 0, W * .75, GY * .8, W * .5); s.addColorStop(0, '#fff7e0cc'); s.addColorStop(1, '#fff0'); x.fillStyle = s; x.fillRect(0, 0, W, H);
    }
    [['#f3a9bd', '#6a2550', .1, .9], ['#e58aa6', '#4d1a40', .07, 1.7]].forEach(function (h, i) {
      x.fillStyle = night ? h[1] : h[0]; x.beginPath(); x.moveTo(0, H);
      for (var px = 0; px <= W; px += 12) x.lineTo(px, GY - 18 + Math.sin(px / W * 3.2 * h[3] + i * 2) * H * h[2] * .45 - i * 10);
      x.lineTo(W, H); x.fill();
    });
    var gg = x.createLinearGradient(0, GY, 0, H); gg.addColorStop(0, night ? '#2f6040' : '#8cc388'); gg.addColorStop(1, night ? '#163822' : '#4f8f5b');
    x.fillStyle = gg; x.beginPath(); x.moveTo(0, GY + 8);
    for (var q = 0; q <= W; q += 12) x.lineTo(q, GY + Math.sin(q / 60 + 1) * 5);
    x.lineTo(W, H); x.lineTo(0, H); x.fill();
  }
  function butterfly(b, now) {
    var tx = b.tx, ty = b.ty;
    b.x += (tx - b.x) * .012 + Math.sin(now / 400 + b.p) * .8; b.y += (ty - b.y) * .012 + Math.cos(now / 330 + b.p) * .7;
    if (Math.hypot(tx - b.x, ty - b.y) < 30 || Math.random() < .003) { b.tx = Math.random() * W; b.ty = H * .2 + Math.random() * H * .55; }
    var f = Math.abs(Math.sin(now / 70 + b.p)) * .8 + .2, s = u * .9;
    x.save(); x.translate(b.x, b.y); x.rotate(Math.sin(now / 500 + b.p) * .3);
    x.fillStyle = b.c;
    [-1, 1].forEach(function (d) {
      x.save(); x.scale(d * f, 1);
      x.beginPath(); x.ellipse(s * .55, -s * .35, s * .6, s * .45, -.5, 0, 6.3); x.fill();
      x.beginPath(); x.ellipse(s * .45, s * .3, s * .38, s * .3, .5, 0, 6.3); x.fill();
      x.restore();
    });
    x.fillStyle = '#4a1430'; x.fillRect(-1.5, -s * .5, 3, s); x.restore();
  }
  function loop(now) {
    if (!running) return;
    bg(now); var wd = wind(now); tiltS += (tilt - tiltS) * .06;
    for (var i = 0; i < T.length; i++) draw(T[i], now, wd);
    if (!rm) {
      x.fillStyle = night ? 'rgba(255,180,210,.6)' : 'rgba(255,140,175,.75)';
      P.forEach(function (p) {
        p.y += p.v; p.x += wd * 1.2 + Math.sin(p.a) * .4; p.a += p.s;
        if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; } if (p.x < -20) p.x = W + 10; if (p.x > W + 20) p.x = -10;
        x.save(); x.translate(p.x, p.y); x.rotate(p.a * 2); x.beginPath(); x.ellipse(0, 0, p.r, p.r * .6, 0, 0, 6.3); x.fill(); x.restore();
      });
      if (night) F.forEach(function (f) {
        f.x += Math.sin(now / 1000 + f.p) * .5 + wd * .3; f.y += Math.cos(now / 1300 + f.p) * .4;
        if (f.x < 0) f.x = W; if (f.x > W) f.x = 0;
        x.globalAlpha = .3 + .7 * Math.abs(Math.sin(now / 600 + f.p)); x.fillStyle = '#fff3a0'; x.shadowColor = '#fff3a0'; x.shadowBlur = 12;
        x.beginPath(); x.arc(f.x, f.y, 2.2, 0, 6.3); x.fill(); x.shadowBlur = 0; x.globalAlpha = 1;
      });
      else B.forEach(function (b) { butterfly(b, now); });
    }
    if (heartAt) {
      var al = Math.min(Math.max((now - heartAt) / 1500, 0), 1), s = Math.min(W * .8 / 32, H * .42 / 30);
      x.save(); x.globalAlpha = al; x.fillStyle = '#fff'; x.shadowColor = '#a81c45'; x.shadowBlur = 14; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = 'italic 500 ' + Math.round(s * 4.6) + 'px Fraunces,Georgia,serif'; x.fillText('Emmy', W / 2, H * .42 - s * 1.5);
      x.font = 'italic 500 ' + Math.round(s * 1.6) + 'px Fraunces,Georgia,serif'; x.fillText('te amo', W / 2, H * .42 + s * 2.2); x.restore();
    }
    raf = requestAnimationFrame(loop);
  }
  var hint = document.getElementById('ghint');
  var msgs = { 12: 'Emmy, tengo una sorpresa: toca “Corazón” 💗', 30: 'Ya casi es un campo entero… como el que te mereces', 60: '¡60 tulipanes! Y te amo más que a todos juntos', 100: '💯 Cien tulipanes, cien veces te elegiría' };
  function plant(px, py) {
    add(px, py, 1); Box.byX(px, W); hint.style.opacity = 0;
    if (navigator.vibrate) navigator.vibrate(8);
    if (msgs[n]) { hint.textContent = msgs[n]; hint.style.opacity = 1; if (n === 12) document.getElementById('gheart').classList.add('pulse'); }
  }
  function tiltOn() {
    if (tiltOn.d) return; tiltOn.d = 1; var f = function (e) { tilt = Math.max(-1, Math.min(1, (e.gamma || 0) / 30)); };
    if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().then(function (r) { if (r === 'granted') addEventListener('deviceorientation', f); }).catch(function () {});
    else addEventListener('deviceorientation', f);
  }
  var down = 0, lx = 0, ly = 0;
  cv.addEventListener('pointerdown', function (e) { down = 1; lx = e.offsetX; ly = e.offsetY; tiltOn(); plant(lx, ly); });
  cv.addEventListener('pointermove', function (e) { if (down && Math.hypot(e.offsetX - lx, e.offsetY - ly) > 38) { lx = e.offsetX; ly = e.offsetY; plant(lx, ly); } });
  addEventListener('pointerup', function () { down = 0; });
  function seed() {
    T = []; n = 0; heartAt = 0;
    for (var i = 0; i < 7; i++) add(W * (i + .5) / 7, GY - u * (5 + Math.random() * 7), 1, 300 + i * 260);
  }
  document.getElementById('gheart').onclick = function () {
    this.classList.remove('pulse'); tiltOn(); var s = Math.min(W * .8 / 32, H * .42 / 30), cx = W / 2, cy = H * .42, N = 46; heartAt = performance.now() + 1200;
    for (var i = 0; i < N; i++) {
      var t = i / N * 6.2832, hx = cx + 16 * s * Math.pow(Math.sin(t), 3), hy = cy - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      add(hx, hy, .8, i * 70, pal[i % 2 ? 0 : 6]); setTimeout(function (px) { Box.byX(px, W); }, i * 70, hx);
    }
    hint.style.opacity = 0;
  };
  document.getElementById('gclear').onclick = function () { seed(); hint.textContent = 'Jardín nuevo, listo para ti 🌱'; hint.style.opacity = 1; };
  var inited = false;
  return {
    start: function () {
      if (running) return; running = true; size();
      if (!inited) {
        inited = true;
        for (var i = 0; i < 26; i++) P.push({ x: Math.random() * W, y: Math.random() * H, v: .3 + Math.random() * .6, r: 3 + Math.random() * 4, a: Math.random() * 6, s: .01 + Math.random() * .02 });
        for (i = 0; i < 3; i++) B.push({ x: Math.random() * W, y: H * .4, tx: Math.random() * W, ty: H * .4, p: Math.random() * 9, c: ['#ffb3c7', '#c77dff', '#ffd24a'][i] });
        for (i = 0; i < 70; i++) S.push({ x: Math.random(), y: Math.random() * .8, r: Math.random() < .2 ? 2 : 1, v: .5 + Math.random(), p: Math.random() * 6 });
        for (i = 0; i < 18; i++) F.push({ x: Math.random() * W, y: H * .45 + Math.random() * H * .4, p: Math.random() * 9 });
        seed();
      }
      raf = requestAnimationFrame(loop);
    },
    stop: function () { running = false; cancelAnimationFrame(raf); },
    resize: function () { if (running) size(); }
  };
})();
addEventListener('resize', Garden.resize);
