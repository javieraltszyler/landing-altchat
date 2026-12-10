/* AltChat · landing.altchat.io
   - Código de origen en los links de WhatsApp (?origen=ADS → LP-ADS-HERO)
   - Evento de Meta Pixel "Contact" al tocar cualquier botón de WhatsApp
   - Botón flotante, reveal de secciones y charlas animadas (igual que la web) */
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
        if (my !== token || threads.length < 2) return;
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
})();
