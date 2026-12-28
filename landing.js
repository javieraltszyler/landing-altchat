/* AltChat · landing.altchat.io
   - Código de origen en los links de WhatsApp (?origen=ADS → LP-ADS-HERO)
   - Evento de Meta Pixel "Contact" al tocar cualquier botón de WhatsApp
   - Botón flotante, reveal de secciones y las cinco etapas del Método CRECE
   - v5b: el círculo se dibuja y lo recorre una luz; cada ejemplo se anima al abrir su etapa (CSS,
     landing.js solo pone las clases .anima, .corre, .pasada, .sigue e .invita)
   - Micro-movimientos copiados del rediseño de la web (WebAltChat-rediseno/assets/js/main.js):
     aparición escalonada, fondo de nodos y barra que escribe sola.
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

  // 3) Botón flotante: aparece cuando el botón del hero ya no se ve. Se esconde mientras está
  //    a la vista el método (cada etapa tiene su botón) y al llegar a la barra del cierre,
  //    así nunca hay dos llamados a la vez en pantalla
  var flot = document.querySelector('.wa-float');
  var heroBtn = document.querySelector('.hero .btn-primary');
  if (flot && heroBtn && 'IntersectionObserver' in window) {
    var paso = false, enMetodo = false, cierra = false;
    var barra = document.querySelector('.barra-msg'), etapasBox = document.querySelector('.metodo .wrap');
    var flotar = function () { flot.classList.toggle('on', paso && !enMetodo && !cierra); };
    new IntersectionObserver(function (en) {
      var e = en[en.length - 1]; paso = !e.isIntersecting && e.boundingClientRect.top < 0; flotar();
    }).observe(heroBtn);
    if (etapasBox) new IntersectionObserver(function (en) { enMetodo = en[en.length - 1].isIntersecting; flotar(); }).observe(etapasBox);
    if (barra) new IntersectionObserver(function (en) {
      var e = en[en.length - 1]; cierra = e.isIntersecting || e.boundingClientRect.top < 0; flotar();
    }).observe(barra);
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

  // 5) Método CRECE: una etapa abierta por vez (en el HTML vienen las cinco abiertas).
  //    Se abren desde la lista o tocando una letra del círculo de arriba.
  var etapas = Array.prototype.slice.call(document.querySelectorAll('.etapa'));
  var ancho = window.matchMedia('(min-width: 901px)');
  var mueve = !reduce && 'IntersectionObserver' in window && !!Element.prototype.animate;
  var SUAVE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
  function deEtapa(id) { return etapas.filter(function (e) { return e.getAttribute('data-etapa') === id; })[0]; }

  // El texto de la búsqueda, letra por letra (el lector de pantalla lo recibe entero)
  if (mueve) document.querySelectorAll('[data-tipea]').forEach(function (p) {
    var t = p.textContent, v = document.createElement('span');
    v.setAttribute('aria-hidden', 'true');
    t.split('').forEach(function (l, i) { var s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--n', i); s.textContent = l; v.appendChild(s); });
    p.textContent = ''; p.appendChild(v);
    var o = document.createElement('span'); o.className = 'solo-lector'; o.textContent = t; p.appendChild(o);
  });

  // El ejemplo se anima una vez por apertura, recién cuando se ve, y se pausa si sale de la pantalla
  var mira = mueve && new IntersectionObserver(function (en) {
    en.forEach(function (x) { x.target.classList.toggle('corre', x.isIntersecting); });
  }, { threshold: 0.35 });
  function largar(e) {
    var ej = e.querySelector('.ej');
    if (ej.classList.contains('anima')) { ej.classList.remove('anima', 'corre'); void ej.offsetWidth; }
    mira.unobserve(ej);
    ej.classList.add('anima'); mira.observe(ej);
  }
  // Cuando termina, la luz baja por el riel y llama a la etapa que sigue (de Evaluar vuelve a Captar)
  if (mueve) etapas.forEach(function (e, i) {
    var ej = e.querySelector('.ej');
    ej.addEventListener('animationend', function (ev) {
      if (!ev.target.classList.contains('fin') || !ej.classList.contains('corre')) return;
      e.classList.add('sigue');
      var otra = etapas[(i + 1) % etapas.length];
      otra.classList.add('invita');
    });
    e.addEventListener('animationend', function (ev) { if (ev.animationName === 'invita') e.classList.remove('invita'); });
  });

  // Lo que se corre de lugar al abrir o cerrar, para deslizarlo en vez de que salte
  var corren = etapas.concat(Array.prototype.slice.call(document.querySelectorAll('.site-header, .hero, .metodo .section-head, .metodo .completo, .metodo ~ section, .site-footer')));
  var enCurso = [];
  function abrir(id, desde) {
    var desliza = mueve && desde === 'lista' && !ancho.matches;
    var antes, toque;
    var boton = desde === 'lista' && deEtapa(id || abierta) && deEtapa(id || abierta).querySelector('button');
    if (boton) toque = boton.getBoundingClientRect().top;
    if (desliza) {
      antes = corren.map(function (x) { return x.getBoundingClientRect().top; });
      enCurso.forEach(function (a) { a.cancel(); }); enCurso = [];
    }
    var paso = true;
    etapas.forEach(function (e) {
      var si = e.getAttribute('data-etapa') === id, p = e.querySelector('.panel');
      if (si) paso = false;
      e.classList.remove('sigue', 'invita');
      e.classList.toggle('pasada', !!id && paso);
      e.querySelector('button').setAttribute('aria-expanded', si ? 'true' : 'false');
      if (mueve && desde === 'lista' && !si && !p.hidden) {
        p.classList.add('sale');
        var f = p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-out' });
        f.onfinish = f.oncancel = function () { p.classList.remove('sale'); };
      } else p.classList.remove('sale');
      p.hidden = !si;
      p.classList.toggle('entra', si && !!desde);
      if (si && mueve) largar(e);
    });
    abierta = id;
    // La fila tocada no salta si se cerró una de más arriba. Si estaba muy abajo, sube para que se vea
    // lo que se abrió: el lugar final se fija de una y lo de abajo desliza todo en un solo movimiento
    if (boton) {
      if (id && !ancho.matches && (toque < 0 || toque > window.innerHeight * 0.3)) toque = 14;
      window.scrollBy({ top: boton.getBoundingClientRect().top - toque, behavior: 'instant' });
    }
    // Solo lo que se ve: cada bloque que se mueve es una capa más para el celular
    var despues = desliza && corren.map(function (x) { return x.getBoundingClientRect(); });
    if (desliza) corren.forEach(function (x, i) {
      var q = despues[i], t = q.top, d = antes[i] - t;
      if (Math.abs(d) < 1 || Math.min(t, antes[i]) > window.innerHeight * 1.3 || Math.max(t, antes[i]) + q.height < 0) return;
      enCurso.push(x.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 520, easing: SUAVE }));
    });
  }
  function avisar(id, desde) {
    if (typeof window.gtag === 'function') window.gtag('event', 'abrio_etapa', { etapa: id, desde: desde, sitio: 'landing', pagina: location.pathname });
    if (typeof window.clarity === 'function') window.clarity('event', 'abrio_etapa:' + id);
  }
  var abierta = '';
  if (etapas.length) {
    abrir(deEtapa(location.hash.replace('#etapa-', '')) ? location.hash.replace('#etapa-', '') : 'captar');
    etapas.forEach(function (e) {
      var b = e.querySelector('button'), id = e.getAttribute('data-etapa');
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-expanded') === 'true') { if (!ancho.matches) abrir('', 'lista'); return; }
        abrir(id, 'lista');
        avisar(id, 'lista');
      });
    });
    document.querySelectorAll('.aro a').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        var id = a.getAttribute('data-etapa'), fila = document.getElementById('etapa-' + id);
        ev.preventDefault();
        abrir(id, 'circulo');
        fila.querySelector('button').focus({ preventScroll: true });
        // En compu la fila no tiene caja propia: se va al principio del método
        (ancho.matches ? document.getElementById('metodo') : fila).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        avisar(id, 'circulo');
      });
    });
    window.addEventListener('resize', function () {
      if (ancho.matches && !abierta) abrir('captar');
    });
  }

  // 5b) El círculo se pausa cuando no se ve
  var aro = document.querySelector('.aro');
  if (aro && mueve) new IntersectionObserver(function (en) { aro.classList.toggle('quieto', !en[en.length - 1].isIntersecting); }).observe(aro);

  // 5c) Los testimonios y el dato entran de a uno, y el número cuenta hacia arriba
  if (mueve) {
    var ip = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        ip.unobserve(x.target); x.target.classList.add('in');
        var n = x.target.querySelector('[data-cuenta]'); if (!n) return;
        var fin = +n.getAttribute('data-cuenta'), t0 = performance.now();
        (function cuenta(t) {
          var u = Math.min(1, Math.max(0, (t - t0 - 150) / 1300));
          n.textContent = Math.round(fin * (1 - Math.pow(1 - u, 3))) + ' %';
          if (u < 1) requestAnimationFrame(cuenta);
        })(t0);
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.prueba > *').forEach(function (x) { ip.observe(x); });
  }

  // 7) Aparición escalonada: cada hijo de .rv-stagger entra un poquito después
  document.querySelectorAll('.rv-stagger').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', i); });
    if (g.classList.contains('prueba') && mueve) return; // estos los larga 5c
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

  // 9) Barra de mensaje que escribe sola: "Te cuento dónde se me traba" -> se envía -> vuelve a empezar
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
    var datos = { boton: nombre || '(sin texto)', destino: wa ? 'whatsapp' : href.slice(0, 80) };
    if (a.getAttribute('data-etapa')) datos.etapa = a.getAttribute('data-etapa');
    ev('toco_boton', datos);
  }, true);
})();
