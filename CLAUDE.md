# AltChat — Landing de captación (landing.altchat.io)

Landing de conversión para la gente que llega desde el Instagram de AltChat (@altchat.io) y desde anuncios de Meta. Un solo objetivo: que le escriban por WhatsApp a Sofía. No es la web institucional (esa es [`WebAltChat-Frontend`](../WebAltChat-Frontend/) → www.altchat.io), pero **se ve igual que ella**.

Se sirve en https://landing.altchat.io (Cloudflare Pages, deploy desde `main`). Rediseño completo del 10/12/2026 (rama `nueva-landing`), con estas decisiones de Javier, que reemplazan a las anteriores:

## Decisiones (Javier, 10/12/2026)

1. **Sin video de Javier.** Se sacó el iframe de YouTube (`0VcSnh5O7Hg`). La demo son charlas de ejemplo en HTML/CSS (`.phone`).
2. **CTA único: WhatsApp a Sofía**, la asistente virtual de AltChat: `5492616207141`. **Ya no se usa el 5491155670295** en esta landing.
   - Texto prellenado: `Hola Sofía! Vengo de la landing de AltChat (<CÓDIGO>). Quiero ver cómo quedaría en mi negocio`
   - Cada botón tiene su código (`data-ref` en el `<a>` y dentro del texto) para medir cuál convierte:

     | Código | Dónde está |
     |---|---|
     | `LP-IG-HEADER` | botón del header (fijo arriba) |
     | `LP-IG-HERO` | botón principal del hero |
     | `LP-IG-PYME` | "Para quién": comercios y pymes (v2) |
     | `LP-IG-PROF` | "Para quién": profesionales de la salud y servicios (v2) |
     | `LP-IG-EMPRESAS` | "Para quién": empresas, obras sociales, mutuales y cooperativas (v2) |
     | `LP-IG-RESENAS` | sección automatizaciones (ejemplo reseñas en Google) |
     | `LP-IG-ORG` | sección "Para organizaciones" (v2) |
     | `LP-IG-RUBROS` | debajo de las charlas por rubro |
     | `LP-IG-PASOS` | debajo de "Cómo funciona" |
     | `LP-IG-FINAL` | caja final "Probalo ahora" |
     | `LP-IG-FLOTANTE` | botón verde flotante (aparece al pasar el hero) |

   - `LP-IG-EMPRESAS` y `LP-IG-ORG` cierran con "Quiero hablar de un proyecto para mi organización" en vez de "...en mi negocio".
   - **Origen por URL**: `?origen=XXX` reemplaza `IG` por `XXX` en todos los códigos (ej. `landing.altchat.io/?origen=ADS-RESENAS` → `LP-ADS-RESENAS-HERO`). Sirve para distinguir anuncios, bio de Instagram, historias, etc. sin tocar el código. Lo hace `landing.js` (solo A-Z, 0-9 y guiones, máx. 24 caracteres).
3. **Coherente con www.altchat.io y el brand kit Alt** (`/trabajo/marca-alt/`): oscuro, Hanken Grotesk autoalojada (`fonts/`), un solo acento `#00a8e8`, degradado solo en texto, isotipo Alt + "AltChat" en Hanken 800. La base de `styles-landing.css` está copiada de `WebAltChat-Frontend/assets/css/main.css`: si cambia el diseño de la web, traer los cambios. **Ya no** se usa Montserrat ni la estética "promocional" (emojis, ❌/✅).
4. Solo AltChat y altchat.io. Nunca estoesalt.com.

## Posicionamiento y copy

- AltChat es un **estudio que arma sistemas a medida**: asistentes de WhatsApp con IA que charlan como una persona, **sin botones ni menús** (el diferencial central), turnos y recordatorios, pedido de reseñas en Google, CRM, landings con reservas. No "un bot más".
- **v2 (Javier, 10/12/2026): servicio integral, no solo turnos.** Mensaje: ordenamos y automatizamos la atención, la venta y la gestión de punta a punta (asistentes de WhatsApp con IA, webs y landings, CRM, automatizaciones, medición y campañas/Alt Data, sistemas a medida). Los turnos son UN ejemplo entre varios.
- Público muy variado: comercios y pymes, profesionales (salud y servicios) y empresas, obras sociales, mutuales y cooperativas. Titular amplio; profesional y claro (que no queme ante una obra social) pero cercano para un comercio.
- Español rioplatense, voseo, sin emojis, signos de pregunta solo de cierre.
- **Sin precios** en la landing.
- Datos y clientes: solo los de `/trabajo/marca-alt/08-hechos/hechos-verificados.md` y la lista aprobada por Javier (05/12/2026): OSDIC, FOSDIC, ANAAR, Gran Cooperativa, Dra. Natacha Seara, Jhon's Barber. **No nombrar Techsur.** COAR es ex cliente: no va acá.
- Boti: lo **dirigió Javier** (GCBA, 2022-2023). Nunca "AltChat hizo Boti".
- Toda charla inventada lleva la leyenda "Charla de ejemplo".

## Estructura

`index.html` (una página), `styles-landing.css`, `landing.js` (códigos de origen, Pixel, botón flotante, reveal y charlas animadas), `faqs.js` (preguntas como `<details>`, deja una abierta a la vez), `fonts/`, `images/` (isotipo, favicon, foto de Javier, logos de clientes y og-image, copiados de la web).

Secciones (v2): header · hero (charlas rotando: ferretería, obra social, barbería) · franja "Confiaron en nosotros" · qué hacemos (6 servicios) · para quién (3 perfiles con CTA propio) · "Nadie quiere hablar con un bot" (menú vs. charla) · ejemplos por rubro (pestañas, arranca por Cooperativa) · automatizaciones (ejemplo reseñas) · para organizaciones (integración, datos, equipos, escala) · cómo trabajamos (3 pasos) · respaldo (Javier/Boti/OSDE) · preguntas frecuentes (10) · CTA final · footer.

## Meta Pixel

Pixel `1233574771432345` en el `<head>` — **no removerlo** (lo usan las campañas). `PageView` al cargar y `Contact` al tocar cualquier botón de WhatsApp, con `content_name` = código del botón (ej. `LP-IG-HERO`).

## Otros

- `noindex, follow`: es una landing de tráfico pago; el SEO lo hace www.altchat.io.
- Al cambiar CSS/JS, subir el `?v=` en `index.html` (cache de Cloudflare).
- Preview local: `python3 -m http.server 8799` en la raíz.
- Commit/push a `main` solo con el OK de Javier (publica solo).
