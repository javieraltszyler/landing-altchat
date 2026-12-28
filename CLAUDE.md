# AltChat — Landing de captación (landing.altchat.io)

Landing de conversión para la gente que llega desde el Instagram de AltChat (@altchat.io) y desde anuncios de Meta. Un solo objetivo: que le escriban por WhatsApp a Sofía. No es la web institucional (esa es [`WebAltChat-Frontend`](../WebAltChat-Frontend/) → www.altchat.io), pero **se ve igual que ella**.

Se sirve en https://landing.altchat.io (Cloudflare Pages, deploy desde `main`). Versión actual: **v3 del 25/12/2026** (rama `landing-v3`). Abajo quedan las decisiones de la v2 (10/12/2026) como historia: donde choquen, manda la v3.

## v5 · Método CRECE (borrador 27/12/2026, sin publicar): manda sobre la v3 donde choquen

Pedido de Javier: la v4 (nunca publicada) "omite consultoría". La página se ordena por el Método CRECE, de Alt: Captar, Responder, Estructurar, Cuidar, Evaluar, un círculo con la consultoría en el centro. Se entra por una etapa o se pide el sistema completo. Definición: /trabajo/metodo-crece/METODO.md.

- Cinco bloques (id): hero con el círculo (`inicio`), las etapas (`metodo`), prueba (`testimonios`), lo que armamos es tuyo + Javier (`garantia`), tres preguntas y barra (`hablemos`).
- Las etapas vienen abiertas en el HTML; `landing.js` deja una por vez. `#etapa-cuidar` en la URL abre esa etapa.
- Códigos: `LP-IG-HERO`, `-CAPTAR`, `-RESPONDER`, `-ESTRUCTURAR`, `-CUIDAR`, `-EVALUAR`, `-COMPLETO`, `-FLOTANTE`, `-FINAL`. `?origen=` sigue igual.
- Mensaje: `Hola Sofía! Vengo de la landing de AltChat (<CÓDIGO>). Se me traba en: `. Los de etapa la nombran; COMPLETO dice "Quiero el sistema completo. Mi negocio es:".
- Eventos: `vio_seccion`, `toco_boton` (con `etapa` en los seis botones del método) y `abrio_etapa` (`etapa`, `desde`: lista o circulo).
- No sacar nunca la consultoría de esta página.

### v5b · movimiento (28/12/2026, sin publicar)

Mismos textos, links, códigos y eventos que la v5. Lo que cambia es cómo se ve y cómo se mueve.
- El círculo es HTML medido en `--u` (712 x 446 unidades, en `.aro`). Dos medias pistas que giran lo dibujan; `.luz` lo recorre en `--giro` (12 s) y `.prende` enciende cada letra con el mismo reloj: si se cambia `--giro` o `--arranca`, se acomoda todo solo.
- Ejemplos: la animación es CSS. `landing.js` pone `.anima` (primer cuadro, en pausa) al abrir la etapa y `.corre` cuando se ve. El elemento `.fin` es el último: al terminar, la luz baja por el riel (`.sigue`) y llama a la etapa siguiente (`.invita`).
- Las columnas de Evaluar miden 7 px por venta (`--v`): si cambia el número, cambia `--v`.
- Solo `transform` y `opacity`. Con movimiento reducido o sin JavaScript no hay animaciones y se ve todo.

### v5c · "Revisar mi operación" (28/12/2026, rama `revisar-mi-operacion`, sin publicar)

Plan de acción del 28/12 (/trabajo/redes/estrategia/PLAN-ACCION-2812.md): la landing es el link "Revisar mi operación" de la bio. Misma estructura, etapas, códigos y eventos que la v5b.
- H1 "Método CRECE: dónde se traba tu negocio"; bajada "Primero revisamos tu operación con vos. Después elegís si necesitás captar, responder, estructurar, cuidar o evaluar."
- Botón principal "Revisar mi operación". HERO, FLOTANTE y FINAL mandan `... (LP-IG-<BOTÓN>). Quiero revisar mi operación. Se me traba en: ` (el prefijo "Vengo de la landing de AltChat" queda igual porque Sofía lo reconoce así). Los de etapa y COMPLETO no cambian.
- Firma de Alt: header "Alt", title/og "Alt", pie "Primero entendemos tu negocio. Después armamos lo que falta." y "© 2026 Alt". AltChat queda solo en el dominio y el prefijo del mensaje.
- Consultoría en el centro del círculo: "Consultoría: primero revisamos tu operación". Sin precios.
- Boti: "el asistente de WhatsApp del Gobierno..." (ya no "chatbot").

## Decisiones v3 (Javier, 25/12/2026) — reemplazan a las anteriores donde choquen

Rama `landing-v3`. Pedido: "más espíritu de landing para cuando entren de Instagram. Un CTA muy claro de hablar [...] o de contame tu historia. Y arriba testimonios."

1. **Landing corta y mobile-first** para tráfico de Instagram: 7 bloques (antes ~13). Objetivo único: tocar el botón y escribirle a Sofía.
2. **Posicionamiento nuevo** (el mismo del rediseño de la web, rama `rediseno-historias`): "Escuchamos tu historia. Te armamos la tecnología." AltChat es un estudio que escucha cómo trabaja cada negocio y arma la tecnología a medida: chat de WhatsApp con IA que no parece bot, CRM, sistemas conectados, sitios web y landings. Analogía del restaurante: mozo = chat, libreta = CRM, cocina = sistemas conectados, vidriera = sitio web.
3. **CTA**: "Contale tu historia a Sofía". Debajo se explica qué pasa: se abre WhatsApp, Sofía hace 2 o 3 preguntas (qué negocio tenés, qué te gustaría resolver) y propone el siguiente paso. Sin formularios. Cierre con la barra que escribe sola "Te cuento la historia de mi negocio".
4. **Testimonios reales, grandes y arriba** (sección propia después del hero). Solo frases textuales de `WebAltChat-rediseno/_generador/testimonios.md`, **con nombre de pila + cargo + organización, sin apellido** ("en la mayoría de las empresas los inventan, nosotros estamos contando la verdad"). Línea visible: "Frases reales, textuales, de entrevistas con nuestros clientes". Dato: 91 % de 85 pacientes de ANAAR (buena o excelente). La frase de tiempo real es "En 15 o 20 días estaba funcionando" (Cristian, OSDIC y FOSDIC), también en el hero. Nunca reescribir ni inventar frases.
5. **Logos monocromos** blancos sobre el fondo oscuro, sin tarjeta blanca (`images/clientes-mono/`, generados con PIL desde la transparencia de cada PNG; ANAAR como SVG solo con la A). Natacha Seara va como wordmark en texto. John's Barber (no "Jhon's"). Gran Cooperativa, en producción.
6. **Sin ofertas inventadas**: nada de cupos, bonus, urgencia ni plazos que AltChat no ofrezca. La única garantía es la de propiedad total (punto 8).
7. Estética y micro-movimientos copiados (no enlazados) del rediseño de la web: Hanken Grotesk, acento `#00a8e8`, aparición escalonada, fondo de nodos en el cierre, charla animada, barra que escribe sola. Todo se apaga con `prefers-reduced-motion`.

8. **Garantía de propiedad total (decisión de Javier, 25/12/2026)**: "Lo que armamos es tuyo. Siempre." Es la reversión de riesgo de la landing y vale para **todos** los clientes (en la web institucional el código fuente se mencionaba solo para obras sociales, mutuales y cooperativas; para la landing Javier lo hace garantía general). Contenido: te entregamos todo el código fuente, los manuales y la documentación; sin ataduras ni contrato (si mañana querés seguir con otro equipo o modificarlo vos, podés); la plata queda en un producto tuyo, no en una licencia que se pierde si dejás de pagar; nos elegís para evolucionarlo y mantenerlo solo si querés. Se contrapone con el miedo real (quedar rehén de un proveedor, suscripción eterna, perder todo si te vas). Sello SVG igual al de la web (anillo que gira, se estampa y el tilde se dibuja). No agregar otras garantías, cupos ni bonus sin decisión de Javier.
9. **Emoción y recorrido narrativo** (Javier: "mucha emocionalidad, así se hacen las compras"): dolor (un día del negocio: 08:00 orgullo, 13:00 el teléfono que no para con burbujas que llegan, 23:00 la planilla y el domingo contestando mensajes) → giro ("Vos volvés a lo tuyo") → prueba → garantía → CTA. Imágenes: frames del video aprobado `Produccion audiovisual/historias-cine/nutri/nutricionista-cine-v2.mp4` (estilo luz de cine), recortados sin subtítulos, en `images/historia/*.webp` (~25 KB c/u, lazy), con la leyenda "Ilustraciones de ejemplo".
10. **AltChat es una consultoría de todo el negocio, no un vendedor de bots** (Javier, 25/12/2026): eyebrow del hero "Consultoría de tecnología para todo tu negocio" y "No vendemos bots" en Qué armamos.

### Códigos por botón (v3)

Texto prellenado: `Hola Sofía! Vengo de la landing de AltChat (<CÓDIGO>). Te cuento mi historia:`

| Código | Dónde está |
|---|---|
| `LP-IG-HEADER` | botón del header (fijo arriba) |
| `LP-IG-HERO` | botón principal del hero |
| `LP-IG-TESTIMONIOS` | debajo de los testimonios ("Contale la tuya a Sofía") |
| `LP-IG-ARMAMOS` | caja de "Qué armamos" (restaurante) |
| `LP-IG-GARANTIA` | debajo de la garantía "Lo que armamos es tuyo. Siempre." |
| `LP-IG-PASOS` | debajo de "Cómo sigue" |
| `LP-IG-FINAL` | barra de mensaje del cierre |
| `LP-IG-FLOTANTE` | botón verde flotante (aparece al pasar el hero) |

Retirados en v3: `LP-IG-PYME`, `LP-IG-PROF`, `LP-IG-EMPRESAS`, `LP-IG-RESENAS`, `LP-IG-ORG`, `LP-IG-RUBROS`. El `?origen=XXX` sigue igual (reemplaza `IG` en todos los códigos).

Secciones (v3): header · hero (CTA + qué pasa al tocar + frase de tiempo real; en compu, charla de ejemplo con Sofía al costado) · testimonios (destacado grande + tarjetas, carrusel en el celu, 91 %) · franja de logos monocromos · un día cualquiera (dolor + giro, con frames del video) · qué armamos (restaurante, 4 piezas) · garantía (sello) · cómo sigue (3 pasos + Javier/Boti; en el celu, acá va la charla de ejemplo) · preguntas frecuentes (5) · cierre con barra · footer.

## Decisiones v2 (Javier, 10/12/2026)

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
- Datos y clientes: solo los de `/trabajo/marca-alt/08-hechos/hechos-verificados.md` y la lista aprobada por Javier (05/12/2026): OSDIC, FOSDIC, ANAAR, Gran Cooperativa (en producción), Dra. Natacha Seara, John's Barber. **No nombrar Techsur.** COAR es ex cliente: no va acá.
- Boti: lo **dirigió Javier** (GCBA, 2022-2023). Nunca "AltChat hizo Boti".
- Toda charla inventada lleva la leyenda "Charla de ejemplo".

## Estructura

`index.html` (una página), `styles-landing.css`, `landing.js` (códigos de origen, Pixel, botón flotante, reveal y charlas animadas), `faqs.js` (preguntas como `<details>`, deja una abierta a la vez), `fonts/`, `images/` (isotipo, logo horizontal blanco, favicon, foto de Javier, logos de clientes y og-image, copiados de la web; `images/clientes-mono/` = logos monocromos de la v3).

Secciones (v2, reemplazadas por la v3): header · hero (charlas rotando: ferretería, obra social, barbería) · franja "Confiaron en nosotros" · qué hacemos (6 servicios) · para quién (3 perfiles con CTA propio) · "Nadie quiere hablar con un bot" (menú vs. charla) · ejemplos por rubro (pestañas, arranca por Cooperativa) · automatizaciones (ejemplo reseñas) · para organizaciones (integración, datos, equipos, escala) · cómo trabajamos (3 pasos) · respaldo (Javier/Boti/OSDE) · preguntas frecuentes (10) · CTA final · footer.

## Meta Pixel

Pixel `1233574771432345` en el `<head>` — **no removerlo** (lo usan las campañas). `PageView` al cargar y `Contact` al tocar cualquier botón de WhatsApp, con `content_name` = código del botón (ej. `LP-IG-HERO`).

## Otros

- `noindex, follow`: es una landing de tráfico pago; el SEO lo hace www.altchat.io.
- Al cambiar CSS/JS, subir el `?v=` en `index.html` (cache de Cloudflare).
- Preview local: `python3 -m http.server 8799` en la raíz.
- Commit/push a `main` solo con el OK de Javier (publica solo).

## Microsoft Clarity (25/12/2026)
Mapas de calor y grabaciones: proyecto "Altchat" (id zyrm2pg8ui), el mismo de www.altchat.io. Se distingue con la etiqueta `sitio=landing` (en la web `sitio=web`). No removerlo.
