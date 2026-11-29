# Mundonin

Sitio estático de la juguetería (mundonin.cl). Se genera con Node, sin dependencias.

## Cómo se usa
```
node build.mjs
```
Genera todas las páginas en `docs/` y revisa enlaces internos, títulos, descripciones y `<h1>`.
Para publicar, sube la carpeta `docs/` (GitHub Pages con "main /docs", Netlify o Cloudflare Pages con directorio de salida `docs`).

## Dónde se edita
- `src/data/site.mjs`: dirección, horarios, WhatsApp, **enlace del catálogo (`catalogUrl`)**, Brevo y Club.
- `src/data/articles.mjs`, `tips.mjs`, `club-faqs.mjs`: textos de artículos, consejos y preguntas del Club.
- `src/pages.mjs`: cada página (texto, título y descripción para Google).
- `src/assets/`: estilos y scripts. `og.png` es la imagen que se ve al compartir.

Cuando el catálogo esté listo: pega su enlace en `catalogUrl`, ejecuta `node build.mjs` y sube `docs/`.

## Cloudflare Pages
- Proyecto conectado a este repositorio, rama `main`, directorio de salida `docs`. Comando de build: vacío (o `node build.mjs`).
- `build.mjs` genera `docs/_headers` (seguridad y caché) y `docs/_redirects` (direcciones cortas y `/wa`, enlace directo a WhatsApp para redes sociales).
- La redirección de `www.mundonin.cl` a `mundonin.cl` se crea en el panel (Rules > Redirect Rules), porque `_redirects` no distingue dominios.
- Analítica: actívala con un clic en el proyecto de Pages, o pega el token en `cfAnalyticsToken` (`src/data/site.mjs`).

## Medir clics a WhatsApp
- El sitio ya registra cada clic a WhatsApp (botones, botón flotante y formularios) con el nombre de la página y del botón, pero solo envía datos si hay una herramienta configurada.
- Elige una en `src/data/site.mjs`, campo `analytics`: `umamiWebsiteId` (recomendada, gratis y sin cookies), `plausibleDomain` o `ga4Id`. Luego `node build.mjs` y subir `docs/`.
- La política de privacidad se ajusta sola según la herramienta elegida.

## Formulario de correo (Brevo)
- Pega el enlace del formulario en `brevoFormUrl` (`src/data/site.mjs`). Aparece en `/avisame/` y se muestran invitaciones a suscribirse en artículos y en regreso a clases. Mientras esté vacío, nada de eso se ve.

## Categorías y regreso a clases
- Los textos de cada categoría están en `src/data/categories.mjs`. La guía de regreso a clases y la lista de útiles imprimible están en `src/pages.mjs` y `src/imprimibles/`.

## Opiniones de clientes
- La gente escribe en `/opiniones/` y el formulario deja el mensaje listo en WhatsApp, al número `opinionesWaNumber` de `src/data/site.mjs` (distinto del de atención) (nombre, relación, puntuación, opinión, perfil opcional y su permiso).
- Para publicar una: revísala, agrégala a `src/data/opiniones.mjs` (ahí hay una plantilla y las reglas), ejecuta `node build.mjs` y sube los cambios. Aparece en `/opiniones/` y las 3 más recientes en la portada.
- Cada opinión indica si la persona "Compró en Mundonin" o solo "Conoce Mundonin". Usa `cliente` solo si de verdad compró.
- Solo se enlazan perfiles https de Instagram, Facebook o TikTok. No se agregan estrellas ni datos de reseñas para Google.
- Cuando el perfil de Google esté verificado, pega el enlace para pedir reseñas en `googleReviewUrl` (`src/data/site.mjs`).

## Guía de regalos por edad
- Los textos de `/regalos/` y de cada edad (bebés, 1 año, 2, 3, 4 y 5, 6 y 7, 8 a 10, 11 o más) están en `src/data/regalos.mjs`. Para cambiar una idea, un consejo o una pregunta, edita ahí y ejecuta `node build.mjs`.
- Son consejos generales de juego y seguridad, sin precios ni stock. Cada idea enlaza a su categoría.
