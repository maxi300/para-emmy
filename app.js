(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem('emmy-' + k)); localStorage.setItem('emmy-' + k, JSON.stringify(v)); } catch (_) { return null; } }
  function buzz(p) { if (navigator.vibrate) try { navigator.vibrate(p); } catch (_) {} }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ================= DATOS ================= */
  var PHOTOS = [
    ['t00', 'Así se ve el mundo cuando sonríes.', 'rboed*', 'CC BY 2.0', 'Tulip_field_in_Holland2.jpg'],
    ['t01', 'Un campo entero, y aun así no alcanza para lo que siento por ti.', 'acediscovery', 'CC BY 4.0', 'Pink-Tulip-Fields_Bollenstreek_Hillegom.jpg'],
    ['t02', 'Rosa, como tus mejillas cuando te digo que eres hermosa.', 'acediscovery', 'CC BY 4.0', 'Close-Pink-Tulips_Bollenstreek_Hillegom.jpg'],
    ['t03', 'Delicada y fuerte a la vez. Como tú.', 'Arian Zwegers', 'CC BY 2.0', 'Keukenhof,_tulips_(32669504374).jpg'],
    ['t04', 'Si fueras flor, serías la más bonita del jardín.', 'Rina.sl', 'CC BY-SA 4.0', 'Pink_tulips_at_the_Spring_Flower_Ball_in_Kharkiv.jpg'],
    ['t05', 'Un ramo para la princesa de mi vida.', 'George E. Koronaios', 'CC BY-SA 4.0', 'Pink_tulips_on_a_black_table.jpg'],
    ['t06', 'Hasta el cielo se detiene a mirarte.', 'rboed*', 'CC BY 2.0', 'Tulip_field_in_Holland5.jpg'],
    ['t07', 'Morado: el color de la realeza. Obvio, princesa.', 'Arian Zwegers', 'CC BY 2.0', 'Keukenhof,_tulips_(33472013006).jpg'],
    ['t08', 'Algún día te voy a llenar la casa de estos.', 'George E. Koronaios', 'CC BY-SA 4.0', 'A_bouquet_of_pink_tulips_in_a_basket.jpg'],
    ['t09', 'Única. Siempre te voy a elegir a ti.', 'Rob Helf', 'CC BY 3.0', 'Pink_tulips_(258457603).jpg'],
    ['t10', 'Contigo todo florece.', 'Luke Price', 'CC BY 2.0', 'Tulips,_Keukenhof._(8768645961).jpg'],
    ['t11', 'Quiero caminar por aquí contigo, de la mano.', 'Elena.laps', 'CC BY-SA 4.0', 'Tulips_and_tree_at_Keukenhof_gardens.jpg'],
    ['t12', 'Entre todas, mis ojos siempre te encuentran a ti.', 'Marc Schloesser', 'CC BY 3.0', 'Pink_Tulips_(255810085).jpeg'],
    ['t13', 'Incluso en mis días oscuros, tú eres mi luz.', 'Susanne Nilsson', 'CC BY-SA 2.0', 'Pink_tulips_with_black_background_(32672747271).jpg'],
    ['t14', 'Un camino largo… y lo quiero recorrer contigo.', 'rboed*', 'CC BY 2.0', 'Tulip_field_in_Holland4.jpg'],
    ['t15', 'Te quiero en todos los colores.', 'acediscovery', 'CC BY 4.0', 'Pink-Tulips_Bollenstreek_Hillegom.jpg'],
    ['t16', 'Rojo: amor verdadero. Lo que tengo contigo.', 'Filio', 'CC0', 'Tulip_Field_Tulips_Red_Holland_Nature_Flowers.jpg'],
    ['t17', 'Hasta Monet pintó tulipanes. Yo solo sé pensar en ti.', 'Claude Monet', 'Dominio público', "Claude_Monet_-_Tulip_fields_in_Holland_(Musée_d'Orsay).jpg"]
  ];
  var REASONS = [
    'Tu risa, que arregla cualquier día malo.', 'La forma en que me miras cuando crees que no me doy cuenta.', 'Porque contigo puedo ser yo, sin miedo.',
    'Tu paciencia conmigo, incluso cuando soy un desastre.', 'Porque haces que lo simple se sienta especial.', 'Tus abrazos: mi lugar favorito del mundo.',
    'Porque me haces querer ser mejor cada día.', 'Tu voz cuando me dices buenas noches.', 'Lo bonita que te ves sin intentarlo.',
    'Porque me cuidas de maneras que nadie más nota.', 'Tu corazón enorme con todos.', 'Porque eres mi mejor amiga además de mi novia.',
    'Tus ocurrencias que solo yo entiendo.', 'Porque contigo el tiempo vuela.', 'La forma en que dices mi nombre.',
    'Porque crees en mí más que yo mismo.', 'Tus manos en las mías.', 'Porque eres valiente aunque a veces no lo sientas.',
    'Tu sonrisa de recién despertada.', 'Porque me enseñaste lo que es querer bonito.', 'Cómo te emocionas con las cosas pequeñas.',
    'Porque hasta en silencio estamos bien.', 'Tus ojos. Simplemente tus ojos.', 'Porque eres mi paz cuando todo es caos.',
    'Porque eres hermosa por dentro y por fuera.', 'Tu forma de bailar aunque nadie esté mirando.', 'Porque cada plan contigo es mi plan favorito.',
    'Porque me haces reír hasta que me duele la panza.', 'Porque eres mi persona.', 'Porque contigo quiero un “para siempre”.',
    'Porque eres tú, Emmy. Y eso basta.'
  ];
  var NOTES = [
    'Eres lo más bonito que me ha pasado 🌷', 'Hoy también te elijo. Y mañana. Y siempre.', 'Si te sientes cansada, recuerda que tienes a alguien que te admira muchísimo.',
    'Vale por un abrazo largo, de esos que arreglan todo 🤗', 'Vale por una cita sorpresa (tú escoges el lugar) 🎟️', 'Tu sonrisa es mi canción favorita.',
    'Gracias por existir, de verdad.', 'Me encantas. Así, completita.', 'Estoy orgulloso de ti, princesa 👑',
    'Vale por un beso en la frente 💋', 'Cierra los ojos 3 segundos: ese abrazo que sentiste fui yo.', 'Eres mi lugar seguro.',
    'Si pudiera, te regalaría un campo entero de tulipanes.', 'Te quiero más que ayer, pero menos que mañana.', 'No olvides tomar agua y descansar, mi amor 💧',
    'Vale por un día entero de mimos 🧸', 'Cada día contigo es mi día favorito.', 'Hoy te ves preciosa. (Lo sé sin verte.)',
    'Eres la princesa de esta historia, y yo el más afortunado.', 'Vale por que yo lave los trastes 😅', 'Tú + yo = mi plan favorito.',
    'Pase lo que pase hoy, aquí estoy.', 'Me gustas más que el primer día.', 'Pienso en ti más de lo que te imaginas.',
    'Vale por un helado juntos 🍦', 'Tu risa debería ser patrimonio de la humanidad.', 'Te amo, Emmy. Así de simple, así de enorme.'
  ];
  var LETTER = [
    'Los tulipanes dicen “te amo” sin hacer ruido, y por eso me recuerdan a ti: llegas, y todo se ve más bonito.',
    'Gracias por tu risa, por tu paciencia y por hacerme querer ser mejor cada día. Gracias por quedarte en los días fáciles y sobre todo en los difíciles.',
    'Hice este pequeño rincón solo para ti, para que cuando me extrañes abras tu cel y encuentres un jardín que florece cada vez que lo tocas. Así me haces sentir tú.',
    'Si pudiera, te regalaría un campo entero en Holanda. Por ahora te doy este jardín… pero mi corazón ya es todo tuyo.'
  ];
  var COLORS = [
    { n: 'Rojo', c: ['#ff3d6e', '#a81c45'], m: '<b>Rojo:</b> amor verdadero. El que siento por ti ❤️' },
    { n: 'Rosa', c: ['#ff8fb1', '#d9577f'], m: '<b>Rosa:</b> cariño y felicidad. Lo que me das cada día 💗' },
    { n: 'Morado', c: ['#b06ff0', '#7a33c2'], m: '<b>Morado:</b> realeza. Porque eres mi princesa 👑' },
    { n: 'Amarillo', c: ['#ffd24a', '#e09a14'], m: '<b>Amarillo:</b> alegría. Tu sonrisa ilumina todo ☀️' },
    { n: 'Blanco', c: ['#fffafc', '#e8b6c8'], m: '<b>Blanco:</b> un amor puro y sincero 🤍' },
    { n: 'Naranja', c: ['#ff9a5c', '#d9532c'], m: '<b>Naranja:</b> energía y pasión. Contigo todo se enciende 🔥' }
  ];

  /* ================= EFECTOS (pétalos y corazones) ================= */
  var fx = $('#fx'), fc = fx.getContext('2d'), FW, FH, parts = [], ambient = true;
  function fxSize() { var d = Math.min(devicePixelRatio || 1, 2); FW = innerWidth; FH = innerHeight; fx.width = FW * d; fx.height = FH * d; fc.setTransform(d, 0, 0, d, 0, 0); }
  fxSize(); addEventListener('resize', fxSize);
  var PET = ['#ffb3c7', '#ff8fb1', '#ffd1dc', '#ff6b8f'];
  function petalP(y) { return { t: 'p', x: Math.random() * FW, y: y == null ? Math.random() * FH : y, vx: 0, vy: .35 + Math.random() * .55, r: 4 + Math.random() * 5, a: Math.random() * 6, s: .01 + Math.random() * .02, c: PET[Math.floor(Math.random() * 4)], amb: 1 }; }
  if (!rm) for (var i = 0; i < 16; i++) parts.push(petalP());
  function burst(x, y, n, chars) {
    if (rm) return; chars = chars || ['💗', '💕', '🌷', '✨', '💖'];
    for (var i = 0; i < n; i++) {
      var a = Math.random() * 6.28, v = 2 + Math.random() * 6;
      parts.push({ t: 'e', x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 16 + Math.random() * 16, ch: chars[i % chars.length], life: 1, rot: Math.random() - .5 });
    }
  }
  function fxLoop() {
    fc.clearRect(0, 0, FW, FH);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      if (p.t === 'p') {
        if (!ambient) continue;
        p.y += p.vy; p.x += Math.sin(p.a) * .6; p.a += p.s;
        if (p.y > FH + 10) { p.y = -10; p.x = Math.random() * FW; }
        fc.save(); fc.translate(p.x, p.y); fc.rotate(p.a * 2); fc.globalAlpha = .75; fc.fillStyle = p.c;
        fc.beginPath(); fc.ellipse(0, 0, p.r, p.r * .6, 0, 0, 6.3); fc.fill(); fc.restore();
      } else {
        p.x += p.vx; p.y += p.vy; p.vy += .18; p.vx *= .985; p.life -= .012;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        fc.save(); fc.globalAlpha = Math.min(1, p.life * 1.5); fc.translate(p.x, p.y); fc.rotate(p.rot * (1 - p.life) * 3);
        fc.font = p.r + 'px serif'; fc.textAlign = 'center'; fc.textBaseline = 'middle'; fc.fillText(p.ch, 0, 0); fc.restore();
      }
    }
    requestAnimationFrame(fxLoop);
  }
  requestAnimationFrame(fxLoop);
  window.burst = burst;

  /* ================= NAVEGACIÓN ================= */
  var cur = 'home';
  function go(v) {
    if (v === cur) return;
    document.querySelectorAll('.view').forEach(function (el) { el.classList.toggle('on', el.id === 'v-' + v); });
    document.querySelectorAll('#nav button').forEach(function (b) { b.classList.toggle('on', b.dataset.go === v); });
    if (v === 'garden') { Garden.start(); ambient = false; } else { Garden.stop(); ambient = true; }
    cur = v; buzz(6);
  }
  document.querySelectorAll('[data-go]').forEach(function (b) { b.addEventListener('click', function () { go(b.dataset.go); }); });

  /* ================= PORTADA ================= */
  var opened = false;
  $('#env').addEventListener('click', function (e) {
    if (opened) return; opened = true;
    this.classList.add('open'); buzz([20, 40, 20]);
    var r = this.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 34);
    try { var a = Box.ctx(), t = a.currentTime; [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach(function (f, i) { Box.note(f, t + i * .13, .1); }); } catch (_) {}
    setTimeout(function () { $('#splash').style.opacity = 0; startIntro(); }, 1700);
    setTimeout(function () { $('#splash').style.display = 'none'; }, 2700);
  });
  function startIntro() {
    var lines = ['Hola, princesa…', 'Hice esto solo para ti 🌷', 'Un jardín que florece cada vez que lo tocas', 'Bienvenida 💗'];
    var el = $('#introTxt'), box = $('#intro'), k = 0, done = false, tm;
    box.style.display = 'flex';
    function finish() { if (done) return; done = true; clearTimeout(tm); box.style.transition = 'opacity .9s'; box.style.opacity = 0; setTimeout(function () { box.style.display = 'none'; }, 900); $('#v-home').classList.add('on'); typeDaily(); }
    function next() {
      if (k >= lines.length) return finish();
      el.classList.remove('on');
      tm = setTimeout(function () { el.textContent = lines[k++]; el.classList.add('on'); tm = setTimeout(next, 2300); }, k ? 700 : 100);
    }
    box.onclick = finish; next();
  }

  /* ================= INICIO ================= */
  var hero = $('#hero'), slides = [], si = 0;
  function addSlide(url, at) { var d = document.createElement('div'); d.className = 'sl'; d.style.backgroundImage = 'url(' + url + ')'; hero.insertBefore(d, hero.firstChild); if (at == null || at <= si) slides.push(d); else slides.splice(at, 0, d); return d; }
  ['t00', 't06', 't02', 't11', 't05', 't14', 't07'].forEach(function (f) { addSlide('img/' + f + '.jpg'); });
  slides[0].classList.add('on');
  setInterval(function () { if (cur !== 'home' || document.hidden) return; slides[si].classList.remove('on'); si = (si + 1) % slides.length; slides[si].classList.add('on'); }, 7000);
  var h = new Date().getHours();
  $('#greet').textContent = h < 12 && h >= 5 ? 'Buenos días, princesa ☀️' : h < 19 && h >= 12 ? 'Buenas tardes, mi amor 🌤️' : 'Buenas noches, mi reina 🌙';
  function typeDaily() {
    var now = new Date(), doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5), msg = 'Mensaje de hoy: ' + NOTES[doy % NOTES.length], el = $('#daily'), k = 0;
    el.textContent = '';
    (function t() { el.textContent = msg.slice(0, ++k); if (k < msg.length) setTimeout(t, 35); })();
  }
  // contador
  function renderCounter() {
    var s = store('start'), body = $('#cntBody');
    if (!s) {
      body.innerHTML = '<p class="sub" style="margin:8px 0 0">¿Desde cuándo somos novios? Pon la fecha y mira cuánto tiempo llevamos juntos 💞</p><label for="cdate">📅 Toca aquí para elegir la fecha</label><input type="date" id="cdate"><button class="btn" id="csave" style="width:100%">Guardar nuestra fecha</button>';
      $('#csave').onclick = function () { var v = $('#cdate').value; if (!v) return; store('start', v); burst(innerWidth / 2, innerHeight / 2, 30); renderCounter(); };
      return;
    }
    body.innerHTML = '<div class="big"><div><b id="cd">0</b><span>días</span></div><div><b id="ch">0</b><span>horas</span></div><div><b id="cm">0</b><span>min</span></div><div><b id="cs">0</b><span>seg</span></div></div><div class="next" id="cnext"></div><button id="cchg" style="font-size:.78rem;color:var(--soft);margin-top:6px;text-decoration:underline">cambiar fecha</button>';
    $('#cchg').onclick = function () { store('start', ''); renderCounter(); };
    tick();
  }
  function tick() {
    var s = store('start'); if (!s || !$('#cd')) return;
    var p = s.split('-'), st = new Date(+p[0], p[1] - 1, +p[2]), now = new Date(), ms = Math.max(0, now - st);
    $('#cd').textContent = Math.floor(ms / 864e5).toLocaleString('es');
    $('#ch').textContent = Math.floor(ms / 36e5) % 24; $('#cm').textContent = Math.floor(ms / 6e4) % 60; $('#cs').textContent = Math.floor(ms / 1e3) % 60;
    var months = (now.getFullYear() - st.getFullYear()) * 12 + now.getMonth() - st.getMonth(); if (now.getDate() < st.getDate()) months--;
    var nx = new Date(st.getFullYear(), st.getMonth() + months + 1, st.getDate()), dd = Math.ceil((nx - now) / 864e5);
    var txt = months >= 0 ? (months >= 12 ? Math.floor(months / 12) + (months >= 24 ? ' años' : ' año') + (months % 12 ? ' y ' + months % 12 + (months % 12 > 1 ? ' meses' : ' mes') : '') : months + (months === 1 ? ' mes' : ' meses')) + ' juntos · ' : '';
    $('#cnext').textContent = txt + (dd <= 1 ? '¡Mañana cumplimos ' + (months + 1) + ' meses! 🎉' : 'faltan ' + dd + ' días para cumplir ' + (months + 1) + (months + 1 === 1 ? ' mes' : ' meses'));
    if (now.getDate() === st.getDate() && !tick.party && months > 0) { tick.party = 1; setTimeout(function () { burst(innerWidth / 2, innerHeight * .4, 60, ['🎉', '💗', '🌷', '🥳']); }, 2000); $('#cnext').textContent = '¡Feliz mesiversario, princesa! 🎉 ' + txt; }
  }
  renderCounter(); setInterval(tick, 1000);

  /* ================= HISTORIAS (visor general) ================= */
  var story = $('#story'), sph = $('#sph'), sbars = $('#sbars'), si2 = 0, LIST = [], bars = sbars.children;
  function showStory(i) {
    si2 = i;
    sph.innerHTML = '<img src="' + LIST[i].src + '" alt="">';
    $('#scap').innerHTML = '<span>' + LIST[i].cap + '</span>';
    for (var k = 0; k < bars.length; k++) { bars[k].className = k < i ? 'done' : ''; }
    void bars[i].offsetWidth; bars[i].className = 'cur';
    var nx = new Image(); nx.src = LIST[(i + 1) % LIST.length].src;
  }
  function openStory(list, i) {
    LIST = list; sbars.innerHTML = list.map(function () { return '<i><b></b></i>'; }).join('');
    story.classList.add('on'); story.classList.remove('paused'); showStory(i);
  }
  function closeStory() { story.classList.remove('on'); }
  function nextS() { if (si2 + 1 >= LIST.length) closeStory(); else showStory(si2 + 1); }
  function prevS() { showStory(Math.max(0, si2 - 1)); }
  sbars.addEventListener('animationend', function () { if (story.classList.contains('on')) nextS(); });
  var holdT, held = false, lastTap = 0, tapT;
  story.addEventListener('pointerdown', function (e) {
    if (e.target.id === 'sx') return; held = false;
    holdT = setTimeout(function () { held = true; story.classList.add('paused'); }, 220);
  });
  story.addEventListener('pointerup', function (e) {
    if (e.target.id === 'sx') return; clearTimeout(holdT);
    if (held) { story.classList.remove('paused'); return; }
    var now = Date.now(), x = e.clientX;
    if (now - lastTap < 300) {
      clearTimeout(tapT); lastTap = 0;
      var hEl = document.createElement('div'); hEl.className = 'bigheart'; hEl.textContent = '💗'; story.appendChild(hEl); setTimeout(function () { hEl.remove(); }, 1000);
      burst(e.clientX, e.clientY, 16); buzz([10, 30, 10]); return;
    }
    lastTap = now;
    tapT = setTimeout(function () { if (x < innerWidth / 3) prevS(); else nextS(); }, 280);
  });
  $('#sx').onclick = closeStory;

  /* ================= TULIPANES ================= */
  var TUL = PHOTOS.map(function (p) { return { src: 'img/' + p[0] + '.jpg', cap: p[1] }; });
  var mas = $('#masonry');
  PHOTOS.forEach(function (p, i) {
    var b = document.createElement('button'); b.innerHTML = '<img loading="lazy" src="img/th/' + p[0] + '.jpg" alt="">';
    b.onclick = function () { openStory(TUL, i); }; mas.appendChild(b);
  });
  $('#credits').innerHTML = 'Fotos de tulipanes de Wikimedia Commons: ' + PHOTOS.map(function (p) {
    return '<a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p[4]) + '" target="_blank" rel="noopener">' + p[2] + '</a> (' + p[3] + ')';
  }).join(', ') + '.';
  document.querySelectorAll('#seg button').forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll('#seg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      document.querySelectorAll('.pane').forEach(function (p) { p.classList.toggle('on', p.id === 'p-' + b.dataset.p); }); buzz(6);
    };
  });

  /* ================= NOSOTROS (fotos cifradas) ================= */
  var NOS = [], NOSL = [];
  function norm(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function hex(h) { var a = new Uint8Array(h.length / 2); for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16); return a; }
  function dec(key, url) {
    return fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
      var b = new Uint8Array(buf); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12));
    });
  }
  function blobUrl(buf) { return URL.createObjectURL(new Blob([buf], { type: 'image/jpeg' })); }
  function unlock(pw, silent) {
    if (!window.crypto || !crypto.subtle) { $('#lockerr').textContent = 'Ábrelo desde el enlace https 🔒'; return; }
    $('#unlock').textContent = 'Abriendo…';
    var key;
    fetch('img/p/lock.json').then(function (r) { return r.json(); }).then(function (L) {
      return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (base) {
        return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: hex(L.salt), iterations: L.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      });
    }).then(function (k) { key = k; return dec(key, 'img/p/nos.bin'); }).then(function (buf) {
      NOS = JSON.parse(new TextDecoder().decode(buf)); store('pw', pw);
      return Promise.all(NOS.map(function (p) { return dec(key, 'img/p/' + p.id + 't.bin').then(function (b) { p.th = blobUrl(b); }); }));
    }).then(function () {
      $('#lock').hidden = true; $('#nos').hidden = false;
      if (!silent) { burst(innerWidth / 2, innerHeight / 2, 50, ['💗', '💑', '🌷', '✨', '🔓']); buzz([20, 40, 20]); }
      buildNos();
      // fotos grandes en segundo plano
      NOS.forEach(function (p, i) {
        dec(key, 'img/p/' + p.id + '.bin').then(function (b) {
          p.src = blobUrl(b); NOSL[i].src = p.src;
          if (p.kind === 'nos' || p.kind === 'ella') addSlide(p.src, Math.min(slides.length, 1 + i));
          if (p.kind === 'soldador') $('#weldph').style.backgroundImage = 'url(' + p.src + ')';
          if (p.kind === 'abuela') $('#oldB').style.backgroundImage = 'url(' + p.src + ')';
          if (p.id === '08') $('#oldA').style.backgroundImage = 'url(' + p.src + ')';
        });
      });
    }).catch(function () {
      $('#unlock').textContent = 'Abrir 💗';
      if (silent) { store('pw', ''); return; }
      var l = $('#lock'); l.classList.remove('bad'); void l.offsetWidth; l.classList.add('bad'); buzz([60, 40, 60]);
      $('#lockerr').textContent = ['Mmm, esa no es 🙈 intenta otra vez', 'Casi… piensa en cómo te digo 💭', 'No es esa, princesa 😅'][Math.floor(Math.random() * 3)];
    });
  }
  $('#unlock').onclick = function () { var v = norm($('#pw').value); if (v) unlock(v); };
  $('#pw').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#unlock').click(); });
  var LBL = { nos: 'nosotros 💗', ella: 'mi princesa 👑', yo: 'tu novio 😎', abuela: 'nuestro futuro 👵', soldador: 'el soldador 🥽' };

  function buildNos() {
    NOSL = NOS.map(function (p) { return { src: p.th, cap: p.cap }; });
    $('#playAll').onclick = function () { openStory(NOSL, 0); };
    // mesa de polaroids
    var tb = $('#table'), TW = tb.clientWidth, TH = tb.clientHeight, z = 1; tb.innerHTML = '';
    NOS.forEach(function (p, i) {
      var d = document.createElement('div'); d.className = 'pol';
      d.innerHTML = '<img src="' + p.th + '" alt=""><span>' + LBL[p.kind] + '</span>';
      var pw = TW * .36, ph = pw + 36, rows = Math.ceil(NOS.length / 3), c = i % 3, rw = Math.floor(i / 3), x = c * (TW - pw) / 2 + (Math.random() - .5) * 18, y = 6 + rw * (TH - ph - 12) / Math.max(1, rows - 1) + (Math.random() - .5) * 16, r = Math.random() * 20 - 10;
      x = Math.max(0, Math.min(TW - pw, x));
      function place() { d.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg)'; }
      d.style.zIndex = z++; place();
      // caen a la mesa una por una
      d.animate([{ transform: 'translate(' + x + 'px,' + (y - 80) + 'px) rotate(' + (r * 2) + 'deg) scale(1.3)', opacity: 0 }, { transform: d.style.transform, opacity: 1 }], { duration: 600, delay: i * 90, easing: 'cubic-bezier(.2,1.3,.4,1)', fill: 'backwards' });
      var sx, sy, ox, oy, moved, on = false;
      d.addEventListener('pointerdown', function (e) { on = true; moved = 0; sx = e.clientX; sy = e.clientY; ox = x; oy = y; d.style.zIndex = z++; d.classList.add('up'); d.setPointerCapture(e.pointerId); });
      d.addEventListener('pointermove', function (e) {
        if (!on) return; var dx = e.clientX - sx, dy = e.clientY - sy; moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
        x = Math.max(-pw * .3, Math.min(TW - pw * .7, ox + dx)); y = Math.max(-ph * .3, Math.min(TH - ph * .7, oy + dy)); r = Math.max(-15, Math.min(15, dx / 12)); place();
      });
      d.addEventListener('pointerup', function () { on = false; d.classList.remove('up'); if (moved < 8) openStory(NOSL, i); });
      tb.appendChild(d);
    });
    buildMem();
  }

  // modo soldador
  var spc = $('#sparks'), sp = spc.getContext('2d'), SP = [], spOn = false;
  var weldLines = ['Soldando tu corazón al mío… ✅ unión perfecta', 'Certificado: este corazón ya no se despega 💘', 'Advertencia: demasiado guapo para verlo sin protección 🥽', 'Soldadura terminada. Garantía: para siempre ✨'];
  function spLoop() {
    var w = spc.width, h = spc.height; sp.clearRect(0, 0, w, h); sp.globalCompositeOperation = 'lighter';
    for (var i = SP.length - 1; i >= 0; i--) {
      var s = SP[i]; s.x += s.vx; s.y += s.vy; s.vy += .25 * devicePixelRatio; s.l -= .02;
      if (s.l <= 0) { SP.splice(i, 1); continue; }
      sp.strokeStyle = 'rgba(255,' + (200 + Math.random() * 55 | 0) + ',' + (80 + Math.random() * 120 | 0) + ',' + s.l + ')'; sp.lineWidth = 2 * devicePixelRatio;
      sp.beginPath(); sp.moveTo(s.x, s.y); sp.lineTo(s.x - s.vx * 2.5, s.y - s.vy * 2.5); sp.stroke();
    }
    if (SP.length) requestAnimationFrame(spLoop); else spOn = false;
  }
  function crackle() {
    try {
      var a = Box.ctx(), len = a.sampleRate * 1.2, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() < .08 ? Math.random() * 2 - 1 : (Math.random() * 2 - 1) * .15) * (1 - i / len);
      var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'highpass'; f.frequency.value = 1800; g.gain.value = .25;
      s.buffer = buf; s.connect(f); f.connect(g); g.connect(a.destination); s.start();
    } catch (_) {}
  }
  $('#weld').onclick = function () {
    var r = spc.getBoundingClientRect(), dp = devicePixelRatio; spc.width = r.width * dp; spc.height = r.height * dp;
    for (var i = 0; i < 160; i++) {
      var a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = (3 + Math.random() * 9) * dp;
      SP.push({ x: spc.width * (.3 + Math.random() * .4), y: spc.height * .37, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: .7 + Math.random() * .3 });
    }
    if (!spOn) { spOn = true; requestAnimationFrame(spLoop); }
    var ph = $('#weldph'); ph.classList.remove('flash'); void ph.offsetWidth; ph.classList.add('flash');
    crackle(); buzz([40, 30, 60, 30, 40]);
    this.parentNode.querySelector('.sub').textContent = weldLines[Math.floor(Math.random() * weldLines.length)];
  };

  // envejecer contigo
  $('#oldph').insertAdjacentHTML('afterbegin', '<div class="lay" id="oldA"></div><div class="lay" id="oldB" style="opacity:0"></div>');
  var OLD = [[0, 'Hoy: novios, enamorados y jóvenes 💗'], [8, 'Seguimos riéndonos de las mismas tonterías 😂'], [20, 'Tú con canitas, yo igual de enamorado'], [35, 'Abuelitos tomados de la mano 👵👴'], [50, 'Y te sigo diciendo princesa 👑'], [60, 'Para siempre. Así de simple. ∞']];
  $('#years').oninput = function () {
    var v = +this.value, t = v / 60;
    $('#age').textContent = new Date().getFullYear() + v;
    $('#oldA').style.filter = 'sepia(' + t * .8 + ') grayscale(' + t * .5 + ')';
    $('#oldB').style.opacity = Math.max(0, (t - .35) / .5);
    var txt = OLD[0][1]; OLD.forEach(function (o) { if (v >= o[0]) txt = o[1]; }); $('#oldtxt').textContent = txt;
    if (v === 60 && !this.done) { this.done = 1; var r = this.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 30, ['💗', '👵', '👴', '∞']); }
  };
  $('#age').textContent = new Date().getFullYear();

  // memorama
  var memFirst = null, memLock = false, memPairs = 0, memMoves = 0;
  function buildMem() {
    var pick = shuffle(NOS).slice(0, 6), cards = shuffle(pick.concat(pick)), box = $('#mem'); box.innerHTML = '';
    memFirst = null; memLock = false; memPairs = 0; memMoves = 0; $('#memst').textContent = '';
    cards.forEach(function (p) {
      var c = document.createElement('button'); c.className = 'mc'; c.dataset.id = p.id;
      c.innerHTML = '<div class="in"><div class="f">🌷</div><div class="b" style="background-image:url(' + p.th + ')"></div></div>';
      c.onclick = function () {
        if (memLock || c.classList.contains('open') || c.classList.contains('ok')) return;
        c.classList.add('open'); buzz(6); Box.note(Box.scale[2 + memPairs], 0, .07);
        if (!memFirst) { memFirst = c; return; }
        memMoves++; var a = memFirst; memFirst = null;
        if (a.dataset.id === c.dataset.id) {
          a.classList.add('ok'); c.classList.add('ok'); memPairs++;
          var r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 10);
          if (memPairs === 6) {
            $('#memst').textContent = '¡Ganaste en ' + memMoves + ' intentos! Premio: un beso 💋 (cóbralo cuando nos veamos)';
            burst(innerWidth / 2, innerHeight / 2, 60, ['💋', '💗', '🏆', '✨']); buzz([30, 40, 30, 40, 100]);
          }
        } else { memLock = true; setTimeout(function () { a.classList.remove('open'); c.classList.remove('open'); memLock = false; }, 800); }
      };
      box.appendChild(c);
    });
  }
  $('#memnew').onclick = buildMem;
  if (store('pw')) unlock(store('pw'), true);

  /* ================= RAZONES (tarjetas deslizables) ================= */
  var deck = $('#deck'), ri = 0, order = REASONS.map(function (_, i) { return i; });
  var grads = ['linear-gradient(150deg,#ff7aa3,#e8456f)', 'linear-gradient(150deg,#c77dff,#8a3fd0)', 'linear-gradient(150deg,#ff9a76,#e8456f)', 'linear-gradient(150deg,#f06292,#a81c45)', 'linear-gradient(150deg,#ffb36b,#ff5c8a)'];
  function renderDeck() {
    deck.innerHTML = '';
    for (var k = 2; k >= 0; k--) {
      var idx = ri + k; if (idx > REASONS.length) continue;
      var c = document.createElement('div'); c.className = 'rcard';
      c.style.background = grads[idx % grads.length];
      c.style.transform = 'translateY(' + k * 12 + 'px) scale(' + (1 - k * .05) + ')';
      c.style.zIndex = 10 - k;
      if (idx === REASONS.length) c.innerHTML = '<small>y la lista sigue…</small><p>…y podría seguir escribiendo razones para siempre. ∞</p><div class="n">∞</div>';
      else c.innerHTML = '<small>Razón #' + (idx + 1) + '</small><p>' + REASONS[order[idx]] + '</p><div class="n">' + (idx + 1) + '</div>';
      if (k === 0) dragable(c);
      deck.appendChild(c);
    }
    $('#rcount').textContent = ri < REASONS.length ? 'Razón ' + (ri + 1) + ' de ' + REASONS.length + ' · desliza la tarjeta 👉' : 'Toca “Otra razón” para empezar de nuevo';
  }
  function fling(c, dir) {
    c.classList.remove('drag'); c.style.transform = 'translate(' + dir * innerWidth + 'px,-40px) rotate(' + dir * 30 + 'deg)'; c.style.opacity = 0;
    buzz(8); Box.note(Box.scale[3 + (ri % 6)], 0, .08);
    setTimeout(function () { ri++; if (ri > REASONS.length) { ri = 0; order = shuffle(order); } renderDeck(); }, 260);
  }
  function dragable(c) {
    var sx = 0, sy = 0, dx = 0, on = false;
    c.addEventListener('pointerdown', function (e) { on = true; sx = e.clientX; sy = e.clientY; dx = 0; c.classList.add('drag'); c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', function (e) { if (!on) return; dx = e.clientX - sx; var dy = (e.clientY - sy) * .3; c.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + dx / 14 + 'deg)'; });
    c.addEventListener('pointerup', function () { on = false; if (Math.abs(dx) > 90) fling(c, dx > 0 ? 1 : -1); else { c.classList.remove('drag'); c.style.transform = ''; if (Math.abs(dx) < 6) fling(c, 1); } });
    c.addEventListener('pointercancel', function () { on = false; c.classList.remove('drag'); c.style.transform = ''; });
  }
  $('#rnext').onclick = function () { var c = deck.lastChild; if (c) fling(c, 1); };
  $('#rprev').onclick = function () { if (ri > 0) { ri--; renderDeck(); } };
  renderDeck();

  /* ================= FRASCO ================= */
  var jarColors = ['#ff8fb1', '#ffd24a', '#c77dff', '#ff6b8f', '#fff', '#ffb3c7', '#ff9a5c'], jarSvg = '<svg viewBox="0 0 200 240">' +
    '<defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient></defs>' +
    '<rect x="62" y="10" width="76" height="26" rx="6" fill="#e8456f"/><rect x="62" y="10" width="76" height="8" rx="4" fill="#ff7aa3"/>' +
    '<path d="M70 36h60v14c28 10 44 30 44 62v86c0 22-14 34-36 34H62c-22 0-36-12-36-34v-86c0-32 16-52 44-62z" fill="#ffe6ee" fill-opacity=".55" stroke="#f3a9bd" stroke-width="3"/>';
  for (var j = 0; j < 26; j++) {
    var jx = 45 + Math.random() * 110, jy = 120 + Math.random() * 100, col = jarColors[j % jarColors.length];
    jarSvg += j % 3 ? '<rect x="' + jx + '" y="' + jy + '" width="20" height="13" rx="2" fill="' + col + '" stroke="#0001" transform="rotate(' + (Math.random() * 80 - 40) + ' ' + jx + ' ' + jy + ')"><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -3;0 0" dur="' + (2 + Math.random() * 2) + 's" repeatCount="indefinite"/></rect>'
      : '<text x="' + jx + '" y="' + jy + '" font-size="18">' + (j % 2 ? '💗' : '🌷') + '</text>';
  }
  jarSvg += '<path d="M40 110c0-20 10-36 28-44" stroke="url(#gl)" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="34" y="120" width="10" height="90" rx="5" fill="url(#gl)"/>' +
    '<rect x="66" y="142" width="68" height="30" rx="8" fill="#fffaf5" stroke="#f3a9bd"/><text x="100" y="162" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-size="15" fill="#a81c45">para Emmy</text></svg>';
  var jar = $('#jar'); jar.innerHTML = jarSvg;
  var nOrder = shuffle(NOTES), ni = 0, noteOpen = false;
  function pullNote() {
    if (noteOpen) return; noteOpen = true;
    jar.classList.remove('shake'); void jar.offsetWidth; jar.classList.add('shake'); buzz([15, 30, 15]);
    var r = jar.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 20, 14);
    Box.note(783.99, 0, .08); setTimeout(function () { Box.note(1046.5, 0, .08); }, 120);
    setTimeout(function () {
      $('#notetxt').textContent = nOrder[ni]; ni = (ni + 1) % nOrder.length; if (!ni) nOrder = shuffle(NOTES);
      $('#note').classList.add('on');
    }, 550);
  }
  jar.addEventListener('click', function () { motionOn(); pullNote(); });
  $('#noteok').onclick = function () { $('#note').classList.remove('on'); noteOpen = false; var r = this.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 18, ['💗', '💖']); };
  function motionOn() {
    if (motionOn.d) return; motionOn.d = 1; var last = 0;
    var f = function (e) {
      var a = e.accelerationIncludingGravity || e.acceleration; if (!a) return;
      var m = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0), now = Date.now();
      if (m > 38 && now - last > 1500 && cur === 'love') { last = now; pullNote(); }
    };
    if (window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().then(function (r) { if (r === 'granted') addEventListener('devicemotion', f); }).catch(function () {});
    else addEventListener('devicemotion', f);
  }
  if (!(window.DeviceMotionEvent && DeviceMotionEvent.requestPermission)) motionOn();

  /* ================= RAMO ================= */
  var bq = $('#bq'), SLOTS = [[0, 210], [-13, 196], [13, 196], [-26, 180], [26, 180], [-6, 166], [6, 166], [-19, 156], [19, 156], [-34, 160], [34, 160], [0, 140]];
  var bouquet = store('bouquet') || [];
  var NS = 'http://www.w3.org/2000/svg';
  function tulipSvg(k, ci, delay) {
    var s = SLOTS[k], a = s[0] * Math.PI / 180, bx = 180, by = 318, hx = bx + Math.sin(a) * s[1], hy = by - Math.cos(a) * s[1], c = COLORS[ci].c, hh = 44, w = 22;
    var pet = function (h, w) { return 'M0,0 C' + (-w) + ',' + (-h * .25) + ' ' + (-w * .85) + ',' + (-h * .85) + ' 0,' + (-h) + ' C' + (w * .85) + ',' + (-h * .85) + ' ' + w + ',' + (-h * .25) + ' 0,0Z'; };
    var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'tl'); g.style.animationDelay = (delay || 0) + 'ms';
    g.innerHTML = '<path d="M' + bx + ',' + by + ' Q' + (bx + Math.sin(a) * s[1] * .4) + ',' + (by - s[1] * .5) + ' ' + hx + ',' + (hy + 6) + '" stroke="#4f8f5b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + (bx + Math.sin(a) * 60) + ',' + (by - 70) + ' q' + (a > 0 ? 26 : -26) + ',-30 ' + (a > 0 ? 14 : -14) + ',-62 q-8,30 ' + (a > 0 ? -14 : 14) + ',62z" fill="#6fae73"/>' +
      '<g transform="translate(' + hx + ',' + (hy + 8) + ') rotate(' + s[0] * .6 + ')">' +
      '<path d="' + pet(hh, w) + '" fill="' + c[1] + '" transform="rotate(-22)"/><path d="' + pet(hh, w) + '" fill="' + c[1] + '" transform="rotate(22)"/>' +
      '<path d="' + pet(hh * .96, w * .95) + '" fill="' + c[0] + '"/><path d="' + pet(hh * .6, w * .3) + '" fill="#fff" fill-opacity=".25" transform="translate(-6,-4)"/></g>';
    return g;
  }
  function drawBq(anim) {
    bq.innerHTML = '';
    var stems = document.createElementNS(NS, 'g'); bq.appendChild(stems);
    bouquet.forEach(function (ci, k) { stems.appendChild(tulipSvg(k, ci, anim ? k * 80 : 0)); });
    var front = document.createElementNS(NS, 'g');
    front.innerHTML = '<path d="M96,236 L264,236 L206,372 L154,372Z" fill="#ffe0ea" stroke="#f3a9bd" stroke-width="2"/>' +
      '<path d="M96,236 L180,262 L264,236 L240,300 L180,320 L120,300Z" fill="#fff4f7" stroke="#f3a9bd" stroke-width="2"/>' +
      '<path d="M180,306 c-26,-22 -46,-6 -30,6 c10,8 22,2 30,-6z M180,306 c26,-22 46,-6 30,6 c-10,8 -22,2 -30,-6z" fill="#e8456f"/>' +
      '<path d="M176,306 l-14,44 l10,-4 l6,8z M184,306 l14,44 l-10,-4 l-6,8z" fill="#c92f5e"/><circle cx="180" cy="306" r="7" fill="#ff7aa3"/>' +
      (bouquet.length ? '' : '<text x="180" y="170" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-size="20" fill="#8a4f69">tu ramo está vacío…</text>');
    bq.appendChild(front);
  }
  var swb = $('#swatches');
  COLORS.forEach(function (col, ci) {
    var b = document.createElement('button'); b.className = 'sw'; b.title = col.n; b.setAttribute('aria-label', 'Tulipán ' + col.n);
    b.style.background = 'radial-gradient(circle at 35% 30%,' + col.c[0] + ',' + col.c[1] + ')';
    b.onclick = function () {
      if (bouquet.length >= SLOTS.length) { $('#meaning').innerHTML = '¡Tu ramo ya está completito! Toca <b>Regálamelo</b> 🎀'; $('#bqgift').classList.add('pulse'); return; }
      bouquet.push(ci); store('bouquet', bouquet);
      var stems = bq.firstChild; stems.appendChild(tulipSvg(bouquet.length - 1, ci, 0));
      var t = bq.querySelector('text'); if (t) t.remove();
      $('#meaning').innerHTML = col.m; Box.note(Box.scale[ci + 2], 0, .1); buzz(8);
      var r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 6, ['🌷', '✨']);
    };
    swb.appendChild(b);
  });
  $('#bqclear').onclick = function () { bouquet = []; store('bouquet', bouquet); drawBq(); $('#meaning').textContent = 'Elige un color 🌷'; $('#bqgift').classList.remove('pulse'); };
  $('#bqgift').onclick = function () {
    if (!bouquet.length) { $('#meaning').textContent = 'Primero agrega unos tulipanes 🌷'; return; }
    this.classList.remove('pulse'); bq.classList.remove('gift'); void bq.getBoundingClientRect(); bq.classList.add('gift');
    var r = bq.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height * .4, 50, ['💗', '🌷', '💐', '✨', '💖']);
    buzz([30, 50, 30, 50, 80]);
    try { var a = Box.ctx(), t = a.currentTime; [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { Box.note(f, t + i * .12, .1); }); } catch (_) {}
    $('#meaning').innerHTML = 'Este ramo de <b>' + bouquet.length + ' tulipanes</b> es tuyo, princesa. Igual que mi corazón 💗';
  };
  drawBq(true);

  /* ================= CARTA ================= */
  var typing = 0;
  function openLetter() {
    $('#letter').classList.add('on'); var box = $('#ltxt'), sign = $('#lsign'); box.innerHTML = ''; sign.classList.remove('on');
    var p = 0, c = 0, el = null, my = ++typing;
    function step() {
      if (my !== typing) return;
      if (p >= LETTER.length) { if (el) el.classList.remove('cur'); sign.classList.add('on'); burst(innerWidth / 2, innerHeight * .7, 20, ['💗', '🌷']); return; }
      if (!el) { el = document.createElement('p'); el.className = 'cur'; box.appendChild(el); }
      el.textContent = LETTER[p].slice(0, ++c);
      if (c >= LETTER[p].length) { el.classList.remove('cur'); el = null; p++; c = 0; setTimeout(step, 450); }
      else setTimeout(step, rm ? 0 : 26);
    }
    step();
    $('#ltxt').onclick = function () { typing++; box.innerHTML = LETTER.map(function (t) { return '<p>' + t + '</p>'; }).join(''); sign.classList.add('on'); };
  }
  $('#openLetter').onclick = function () { openLetter(); buzz(10); };
  $('#lagain').onclick = openLetter;
  $('#lclose').onclick = function () { typing++; $('#letter').classList.remove('on'); };

  /* ================= MÚSICA (caja de música generativa) ================= */
  var playing = false, nextT = 0, step = 0, timer = 0;
  var CH = [[130.81, 261.63, 329.63, 392, 523.25], [110, 220, 261.63, 329.63, 440], [87.31, 174.61, 220, 261.63, 349.23], [98, 196, 246.94, 293.66, 392]];
  var ARP = [1, 2, 3, 4, 3, 2, 3, 2], BEAT = .32;
  function sched() {
    var a = Box.ctx();
    while (nextT < a.currentTime + .4) {
      var bar = Math.floor(step / 8) % 4, b = step % 8, ch = CH[bar];
      if (b === 0) Box.note(ch[0], nextT, .07, 2.4);
      Box.note(ch[ARP[b]], nextT, .045, 1.4);
      if ((b === 0 || b === 3 || b === 6) && Math.random() < .7) Box.note(ch[1 + Math.floor(Math.random() * 4)] * 2, nextT + .01, .05, 1.8);
      nextT += BEAT; step++;
    }
  }
  $('#music').onclick = function () {
    playing = !playing; this.classList.toggle('on', playing); this.textContent = playing ? '♫' : '♪';
    if (playing) { nextT = Box.ctx().currentTime + .05; step = 0; sched(); timer = setInterval(sched, 120); } else clearInterval(timer);
  };
  document.addEventListener('visibilitychange', function () { if (document.hidden && playing) $('#music').click(); });

  /* ================= INSTALAR (PWA) ================= */
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone, deferred = null;
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; if (!standalone) $('#install').classList.add('on'); });
  $('#installBtn').onclick = function () { if (!deferred) return; deferred.prompt(); deferred.userChoice.then(function () { deferred = null; $('#install').classList.remove('on'); }); };
  addEventListener('appinstalled', function () { $('#install').classList.remove('on'); burst(innerWidth / 2, innerHeight / 2, 40); });
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone) {
    $('#installTxt').innerHTML = 'Para tenerme en tu inicio: toca <b>Compartir</b> ⬆️ y luego <b>“Agregar a inicio”</b> 🌷'; $('#installBtn').style.display = 'none'; $('#install').classList.add('on');
  }
  if ('serviceWorker' in navigator) addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
})();
