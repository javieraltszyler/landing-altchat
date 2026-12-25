/* AltChat · landing.altchat.io
   - Código de origen en los links de WhatsApp (?origen=ADS → LP-ADS-HERO)
   - Evento de Meta Pixel "Contact" al tocar cualquier botón de WhatsApp
   - Botón flotante, reveal de secciones y charla animada con Sofía
   - Micro-movimientos copiados del rediseño de la web (WebAltChat-rediseno/assets/js/main.js):
     cabecera que se asienta, aparición escalonada, fondo de nodos y barra que escribe sola.
     Todo se apaga con prefers-reduced-motion. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var waLinks = document.querySelectorAll('a[data-ref]');

  // 1) Origen: por defecto los links dicen LP-IG-*. Si la URL trae ?origen=XXX
  //    (por ejemplo desde un anuncio: landing.altchat.io/?origen=ADS-RESENAS),
  //    se reemplaza "IG" por ese valor para saber de dónde vino el lead.
  var origen = '';
  try { origen = (new URLSearchParams(location.search).get('origen') || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24); } catch (e) {}
  if (origen) {
    waLinks.forEach(function (a) {
      var ref = a.getAttribute('data-ref');
      var nuevo = ref.replace(/^LP-IG-/, 'LP-' + origen + '-');
      a.setAttribute('data-ref', nuevo);
      a.href = a.href.replace(encodeURIComponent(ref), encodeURIComponent(nuevo)).replace(ref, nuevo);
    });
  }

  // 2) Pixel: Contact con el código del botón
  waLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.fbq) fbq('track', 'Contact', { content_name: a.getAttribute('data-ref'), content_category: 'whatsapp' });
    });
  });

  // 3) Botón flotante: aparece cuando el botón del hero ya no se ve
  var flot = document.querySelector('.wa-float');
  var heroBtn = document.querySelector('.hero .btn-primary');
  if (flot && heroBtn && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      flot.classList.toggle('on', !en[0].isIntersecting && en[0].boundingClientRect.top < 0);
    }).observe(heroBtn);
  } else if (flot) { flot.classList.add('on'); }

  // 4) Reveal de secciones
  var rvs = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || reduce) {
    rvs.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rvs.forEach(function (el) { io.observe(el); });
  }

  // 5) Charlas: aparecen mensaje por mensaje, con "escribiendo" antes de cada respuesta
  function play(chat, done) {
    var msgs = chat.querySelectorAll('.msg');
    var typing = chat.querySelector('.typing');
    // Con movimiento reducido se muestra todo y no se rota solo (antes recursaba sin fin).
    if (reduce) { msgs.forEach(function (m) { m.classList.add('shown'); }); return; }
    msgs.forEach(function (m) { m.classList.remove('shown'); });
    var i = 0;
    function next() {
      if (i >= msgs.length) { if (typing) typing.classList.remove('on'); if (done) setTimeout(done, 3800); return; }
      var m = msgs[i];
      var fromBiz = m.classList.contains('in');
      if (fromBiz && typing && i > 0 && !msgs[i - 1].classList.contains('in')) {
        m.parentNode.insertBefore(typing, m);
        typing.classList.add('on');
        setTimeout(function () { typing.classList.remove('on'); m.classList.add('shown'); i++; setTimeout(next, 650); }, 900);
      } else {
        m.classList.add('shown'); i++; setTimeout(next, 750);
      }
    }
    next();
  }

  document.querySelectorAll('[data-chat-player]').forEach(function (phone) {
    var threads = phone.querySelectorAll('.thread');
    var tabs = phone.parentNode.querySelectorAll('.thread-tabs button');
    var current = 0, started = false, token = 0;

    function show(idx) {
      token++;
      var my = token;
      current = idx;
      threads.forEach(function (t, k) { t.hidden = k !== idx; });
      tabs.forEach(function (b, k) { b.setAttribute('aria-selected', k === idx ? 'true' : 'false'); });
      play(threads[idx].querySelector('.chat'), function () {
        if (my !== token || threads.length < 2) return;  // una sola charla: queda completa
        show((current + 1) % threads.length);
      });
    }
    tabs.forEach(function (b, k) { b.addEventListener('click', function () { show(k); }); });

    if (!('IntersectionObserver' in window)) { show(0); return; }
    var o = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !started) { started = true; show(0); o.disconnect(); }
    }, { threshold: 0.3 });
    o.observe(phone);
  });
  // 6) Cabecera que se asienta al bajar
  var hd = document.querySelector('.site-header');
  if (hd) { var hs = function () { hd.classList.toggle('scrolled', window.scrollY > 12); }; hs(); window.addEventListener('scroll', hs, { passive: true }); }

  // 7) Aparición escalonada: cada hijo de .rv-stagger entra un poquito después
  document.querySelectorAll('.rv-stagger').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', i); });
    if (!g.classList.contains('rv') && !g.closest('.rv')) {
      if (reduce || !('IntersectionObserver' in window)) { g.classList.add('in'); return; }
      var og = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { g.classList.add('in'); og.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' });
      og.observe(g);
    }
  });

  // 8) Fondo de nodos (inspirado en la "A de hubs"; el logo en sí no se anima) en [data-nodos]
  var IO = 'IntersectionObserver' in window;
  var A = [[0.5, 0.05], [0.37, 0.26], [0.63, 0.26], [0.29, 0.45], [0.71, 0.45], [0.21, 0.64], [0.79, 0.64], [0.1, 0.92], [0.9, 0.92]];
  var AE = [[0, 1], [0, 2], [1, 3], [3, 5], [5, 7], [2, 4], [4, 6], [6, 8]];
  function nodos(host) {
    var c = document.createElement('canvas'); c.className = 'nodos-bg'; c.setAttribute('aria-hidden', 'true');
    host.insertBefore(c, host.firstChild);
    var g = c.getContext('2d'), w = 0, h = 0, d = 1, N = [], E = [], on = false, raf = 0, t0 = performance.now();
    var s = 7; function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    function armar() {
      var b = host.getBoundingClientRect(); w = b.width; h = b.height; d = Math.min(window.devicePixelRatio || 1, 1.5);
      c.width = Math.round(w * d); c.height = Math.round(h * d);
      var sz = Math.min(h * 0.86, w * 0.5), ax = w > 760 ? w * 0.84 : w * 0.5, ay = (h - sz) / 2;
      N = A.map(function (q, i) { return { x: ax + (q[0] - 0.5) * sz * 0.92, y: ay + q[1] * sz, r: i === 0 ? 4.5 : 3.4, f: r() * 6.28 }; });
      var extra = Math.round(Math.min(26, w / 46));
      for (var i = 0; i < extra; i++) N.push({ x: r() * w, y: r() * h, r: 1.6 + r() * 1.4, f: r() * 6.28 });
      E = AE.map(function (q) { return [q[0], q[1], 1]; });
      for (i = 9; i < N.length; i++) for (var j = i + 1; j < N.length; j++) { var dx = N[i].x - N[j].x, dy = N[i].y - N[j].y; if (dx * dx + dy * dy < 150 * 150) E.push([i, j, 0.35]); }
    }
    function dib(now) {
      raf = 0; var t = (now - t0) / 1000;
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
      var P = N.map(function (n) { return reduce ? [n.x, n.y] : [n.x + Math.sin(t * 0.5 + n.f) * 4, n.y + Math.cos(t * 0.4 + n.f) * 4]; });
      E.forEach(function (e) { g.strokeStyle = 'rgba(98,197,226,' + (0.13 * e[2]) + ')'; g.lineWidth = e[2] === 1 ? 1.4 : 1; g.beginPath(); g.moveTo(P[e[0]][0], P[e[0]][1]); g.lineTo(P[e[1]][0], P[e[1]][1]); g.stroke(); });
      N.forEach(function (n, i) { g.fillStyle = 'rgba(98,197,226,' + (i < 9 ? 0.32 : 0.2) + ')'; g.beginPath(); g.arc(P[i][0], P[i][1], n.r, 0, 7); g.fill(); });
      if (!reduce) {
        for (var k = 0; k < 3; k++) { var ed = AE[(Math.floor(t * 0.7) + k * 3) % AE.length], u = (t * 0.7) % 1, a = P[ed[0]], b = P[ed[1]];
          var x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, gr = g.createRadialGradient(x, y, 0, x, y, 12);
          gr.addColorStop(0, 'rgba(0,168,232,.55)'); gr.addColorStop(1, 'rgba(0,168,232,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); }
        if (on) raf = requestAnimationFrame(dib);
      }
    }
    armar(); dib(performance.now());
    var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { armar(); dib(performance.now()); }, 150); });
    if (IO && !reduce) new IntersectionObserver(function (en) { on = en[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(dib); }).observe(host);
  }
  document.querySelectorAll('[data-nodos]').forEach(nodos);

  // 9) Barra de mensaje que escribe sola: "Te cuento la historia de mi negocio" -> se envía -> vuelve a empezar
  document.querySelectorAll('[data-barra]').forEach(function (b) {
    var txt = b.querySelector('.barra-txt'); if (!txt || reduce || !IO) return;
    var frase = txt.getAttribute('data-frase') || txt.textContent, timer = 0, corriendo = false;
    function ciclo() {
      var i = 0; b.classList.remove('enviado'); txt.textContent = ''; b.classList.add('escribiendo');
      (function tipo() {
        if (!corriendo) return;
        i++; txt.textContent = frase.slice(0, i);
        if (i < frase.length) timer = setTimeout(tipo, 42 + Math.random() * 60);
        else timer = setTimeout(function () { b.classList.remove('escribiendo'); b.classList.add('enviado'); txt.textContent = ''; timer = setTimeout(ciclo, 3600); }, 900);
      })();
    }
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !corriendo) { corriendo = true; timer = setTimeout(ciclo, 400); }
      else if (!en[0].isIntersecting && corriendo) { corriendo = false; clearTimeout(timer); b.classList.remove('escribiendo', 'enviado'); txt.textContent = frase; }
    }, { threshold: 0.4 }).observe(b);
  });
})();

/* Medición de recorrido (Alt Data, 12/2026): GA4 "vio_seccion" (cada <section id> al llegar a media pantalla,
   una vez por visita) y "toco_boton" (botones y links a WhatsApp; boton = data-ref, data-boton o el texto).
   También los manda a Clarity como eventos para filtrar mapas de calor y grabaciones. */
(function () {
  var SITIO = 'landing';
  function ev(nombre, p) {
    p.sitio = SITIO;
    p.pagina = location.pathname;
    if (typeof window.gtag === 'function') window.gtag('event', nombre, p);
    if (typeof window.clarity === 'function') window.clarity('event', nombre + ':' + (p.seccion || p.boton));
  }
  if ('IntersectionObserver' in window) {
    var vistas = {};
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        io.unobserve(e.target);
        if (vistas[id]) return;
        vistas[id] = 1;
        ev('vio_seccion', { seccion: id });
      });
    }, { rootMargin: '0px 0px -50% 0px', threshold: 0 });
    document.querySelectorAll('section[id]').forEach(function (s) { io.observe(s); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a, button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var wa = /wa\.me\//.test(href);
    if (!wa && !a.hasAttribute('data-boton') && !/\bbtn\b/.test(a.className || '')) return;
    var nombre = a.getAttribute('data-ref') || a.getAttribute('data-boton') || (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    ev('toco_boton', { boton: nombre || '(sin texto)', destino: wa ? 'whatsapp' : href.slice(0, 80) });
  }, true);
})();
