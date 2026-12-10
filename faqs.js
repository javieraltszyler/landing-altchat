/* AltChat · landing: preguntas frecuentes.
   Las preguntas están en index.html como <details> (andan sin JS).
   Esto solo deja una abierta a la vez, para que en el celu no quede una lista eterna. */
(function () {
  var items = document.querySelectorAll('.faq details');
  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      items.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
