import fs from "node:fs";
import { SITE } from "./data/site.mjs";
import { ARTICLES } from "./data/articles.mjs";
import { TIPS } from "./data/tips.mjs";
import { CLUB_FAQS } from "./data/club-faqs.mjs";
import { CATEGORIES } from "./data/categories.mjs";
import { OPINIONES } from "./data/opiniones.mjs";
import { EDADES } from "./data/regalos.mjs";
import { esc, waHref, TINTS, READY, clp, fechaLarga, page, viewhead, toyStoreLd } from "./layout.mjs";

const frag = name => fs.readFileSync(new URL(`./imprimibles/${name}.html`, import.meta.url), "utf8");
const details = items => items.map(([q, a]) => `<details><summary>${esc(q.replace(" (*)", ""))}</summary><p>${esc(a)}</p></details>`).join("");
const catalogBtn = (label, cls = "") => `<a class="btn${cls ? " " + cls : ""}" href="${esc(SITE.catalogUrl)}" target="_blank" rel="noopener">${label}</a>`;
const waBtn = (label, text, cls = "") => `<a class="btn wa${cls ? " " + cls : ""}" href="${waHref(text)}" target="_blank" rel="noopener">${label}</a>`;
const ART_TAGS = ["Opinión", "Guía", "Reseña", "Consejo"];

/* ---------- opiniones ---------- */
const REDES = { instagram: ["Instagram", ["instagram.com"]], facebook: ["Facebook", ["facebook.com", "fb.com"]], tiktok: ["TikTok", ["tiktok.com"]] };
/* Solo se enlaza un perfil si es https y de Instagram, Facebook o TikTok */
function perfilSeguro(o) {
  if (!o.perfil || !REDES[o.red]) return "";
  try {
    const u = new URL(o.perfil);
    const ok = u.protocol === "https:" && REDES[o.red][1].some(h => u.hostname === h || u.hostname.endsWith("." + h));
    if (!ok) console.warn(`Opinión de ${o.nombre}: el perfil no es un enlace https de ${REDES[o.red][0]}; no se muestra.`);
    return ok ? u.href : "";
  } catch { console.warn(`Opinión de ${o.nombre}: enlace de perfil no válido.`); return ""; }
}
const stars = n => { const k = Math.max(1, Math.min(5, Math.round(n))); return `<span class="stars" role="img" aria-label="${k} de 5">${"★".repeat(k)}${"☆".repeat(5 - k)}</span>`; };
const opinionCard = o => {
  const perfil = perfilSeguro(o);
  return `<article class="opinion reveal">
  <div class="op-head"><b>${esc(o.nombre)}</b><span class="arttag">${o.tipo === "cliente" ? "Compró en Mundonin" : "Conoce Mundonin"}</span></div>
  ${stars(o.estrellas)}
  <blockquote>“${esc(o.texto)}”</blockquote>
  <p class="note">${fechaLarga(o.fecha)}${perfil ? ` · <a href="${esc(perfil)}" target="_blank" rel="nofollow ugc noopener">${REDES[o.red][0]}</a>` : ""}</p>
</article>`;
};
/* Módulo de la portada: muestra las últimas opiniones; si aún no hay, solo una invitación discreta */
const opinionesHome = () => OPINIONES.length
  ? `<section id="opinionesHome"><div class="wrap">
    <div class="sec-head reveal"><div><h2>💬 Lo que dicen de Mundonin</h2><p>Opiniones reales, publicadas con permiso.</p></div><a class="btn alt sm" href="/opiniones/">Ver todas</a></div>
    <div class="opiniones">${[...OPINIONES].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 3).map(opinionCard).join("")}</div>
  </div></section>`
  : `<section id="opinionesHome"><div class="wrap"><div class="panel catstate reveal">
    <div><h2>💬 ¿Ya nos conoces?</h2><p class="sub">Cuéntanos tu experiencia: tu opinión ayuda a otras familias.</p></div>
    <a class="btn alt" href="/opiniones/#opinar">Dejar mi opinión</a>
  </div></div></section>`;

/* Invitación a suscribirse por correo: solo aparece cuando hay un formulario de Brevo (brevoFormUrl en site.mjs) */
const emailCta = () => SITE.brevoFormUrl ? `<section><div class="wrap"><div class="panel catstate reveal">
  <div><h3>📧 Recibe las novedades por correo</h3><p class="sub">Te avisamos cuando abra el catálogo y cuando llegue algo nuevo. Puedes darte de baja cuando quieras.</p></div>
  <a class="btn" href="/avisame/">Suscribirme</a>
</div></div></section>` : "";

/* Bloque "catálogo" reutilizable al final de algunas páginas */
const catalogPanelSection = () => `<section><div class="wrap">${catalogPanel()}</div></section>`;

/* ---------- piezas reutilizables ---------- */
const artCard = (a, i) => `<article class="card artcard reveal" data-tag="${esc(a.tag)}" style="--d:${(i % 6) * 70}ms">
  <a class="thumb" href="/articulos/${a.slug}/" style="--tint:${TINTS[i % TINTS.length]}" tabindex="-1" aria-hidden="true"><span aria-hidden="true">${esc(a.emoji || "📰")}</span></a>
  <div class="body"><span class="arttag">${esc(a.tag)}</span><h3><a href="/articulos/${a.slug}/">${esc(a.title)}</a></h3><p>${esc(a.summary)}</p>
  <a class="btn sm" href="/articulos/${a.slug}/">Leer artículo</a></div></article>`;

const catalogPanel = h2 => `<div class="panel catstate reveal">
  <div>
    ${READY
      ? `<h2>🛍️ Mira nuestro catálogo</h2><p class="sub">Todos nuestros productos en un solo lugar. Cada uno llega en pocas unidades y muchos no se reponen.</p>`
      : `<h2>🛍️ Catálogo en línea: muy pronto</h2><p class="sub">Estamos ingresando todos los productos. Mientras tanto, escríbenos por WhatsApp o pasa por el local y te mostramos lo que tenemos.</p>`}
  </div>
  <div class="row">
    ${READY ? catalogBtn("🛍️ Ver catálogo") : `<a class="btn" href="/avisame/">🔔 Avisarme cuando abra</a>`}
    ${waBtn("Consultar por WhatsApp")}
  </div>
</div>`;

const A = SITE.analytics || {};
const clickTool = () => A.umamiWebsiteId ? "Umami" : A.plausibleDomain ? "Plausible" : A.ga4Id ? "Google Analytics" : "";
const FAQS = [
  ["¿Dónde están y cuándo atienden?", `Estamos en la ${SITE.streetAddress}, en ${SITE.city}. El local atiende ${SITE.hoursText}.`],
  ["¿Puedo comprar por la página?", READY
    ? "Puedes ver el catálogo en línea y consultarnos por WhatsApp para coordinar tu compra."
    : "El catálogo en línea se está terminando de armar. Mientras tanto, escríbenos por WhatsApp contándonos qué buscas, o visítanos en el local."],
  ["¿Los productos se vuelven a reponer?", "Casi nunca. Trabajamos con novedades que llegan en pocas unidades, y muchos modelos no vuelven. Si te gustó algo, no lo dejes para después."],
  ["¿Cómo me entero cuando abra el catálogo o lleguen novedades?", "Entra a “Avísame de novedades”, elige las categorías que te interesan y te escribimos apenas haya algo nuevo."],
  ["¿Hacen envíos? (*)", "Escríbenos por WhatsApp con tu comuna y te confirmamos si llegamos a tu zona y las opciones disponibles."],
  ["¿Qué medios de pago tienen? (*)", "Consúltanos por WhatsApp los medios de pago disponibles."],
  ["¿Cómo sé qué juguete es adecuado para la edad?", "Revisa la edad recomendada del envase y la sección de consejos. Si nos cuentas la edad por WhatsApp, te orientamos."],
  ["¿Qué hago si tengo un problema con un producto? (*)", "Escríbenos por WhatsApp contándonos qué pasó y lo vemos juntos."]
];

const IMP = [
  { slug: "laberinto", em: "🧩", name: "Laberinto", blurb: "Nuevo cada vez, con tres niveles.",
    title: "Laberinto para imprimir gratis", h1: "🧩 Laberinto para imprimir",
    desc: "Laberintos para imprimir gratis, distintos cada vez y con tres niveles de dificultad. Imprímelo en casa o guárdalo como PDF.",
    intro: "Un laberinto nuevo cada vez, con tres niveles. Elige la dificultad y toca “Imprimir”." },
  { slug: "sopa", em: "🔤", name: "Sopa de letras", blurb: "Animales escondidos para encontrar.",
    title: "Sopa de letras de animales para imprimir", h1: "🔤 Sopa de letras de animales",
    desc: "Sopa de letras de animales para imprimir gratis, con dos niveles y solución. Ideal para niños y niñas que ya leen.",
    intro: "Animales escondidos para encontrar, en horizontal, vertical y, si quieres, en diagonal." },
  { slug: "colorear", em: "🖍️", name: "Para colorear", blurb: "El osito y el auto.",
    title: "Dibujos para colorear e imprimir", h1: "🖍️ Dibujos para colorear",
    desc: "Láminas para colorear gratis: el osito y el auto. Imprímelas en casa y pasen la tarde dibujando juntos.",
    intro: "Elige una lámina, imprímela y a colorear. Tenemos el osito y el auto." },
  { slug: "diploma", em: "🏅", name: "Diploma", blurb: "Con el nombre de quien juega.",
    title: "Diploma para niños para imprimir y personalizar", h1: "🏅 Diploma para imprimir",
    desc: "Diploma para niños y niñas con el nombre que quieras. Personalízalo, imprímelo y celebren un logro en familia.",
    intro: "Escribe el nombre, elige el motivo y toca “Imprimir”. Un detalle simple para celebrar." },
  { slug: "calendario", em: "📅", name: "Calendario de retos", blurb: "Una actividad por semana para toda la familia.",
    title: "Calendario de retos familiares para imprimir", h1: "📅 Calendario de retos familiares",
    desc: "Calendario mensual con un reto de juego por semana para hacer en familia. Elige el mes, imprímelo y márquenlo juntos.",
    intro: "Un reto por semana para jugar en familia. Elige el mes y marquen cada día que jueguen juntos." },
  { slug: "lista-utiles", em: "🎒", name: "Lista de útiles", blurb: "Checklist por nivel para el regreso a clases.",
    title: "Lista de útiles escolares para imprimir, por nivel", h1: "🎒 Lista de útiles para imprimir",
    desc: "Lista de útiles escolares para imprimir gratis, por nivel: pre-kínder y kínder, básica y media. Una base para no olvidar lo esencial en el regreso a clases.",
    intro: "Elige el nivel e imprime una lista base para no olvidar lo esencial. Revisa siempre la lista oficial de tu colegio." }
];

/* ---------- construcción ---------- */
export function buildPages() {
  const out = [];
  const add = (p, extra = {}) => out.push({ path: p.path, html: page(p), ...extra });

  /* Inicio */
  add({
    path: "/",
    title: "Mundonin · Juguetería en Ovalle | Feria Modelo, local 45",
    desc: "Mundonin, juguetería y librería en la Feria Modelo de Ovalle (pasillo naranja, local 45). Peluches, juegos de mesa, autos, animales y útiles. Consulta por WhatsApp.",
    ld: [toyStoreLd(), { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url + "/", inLanguage: "es-CL" }],
    body: `<section class="hero">
  <div class="floaters" aria-hidden="true">
    <span style="left:4%;top:12%">🧸</span><span style="left:46%;top:6%;animation-delay:-2s">🚗</span>
    <span style="left:90%;top:14%;animation-delay:-4s">🦄</span><span style="left:8%;top:78%;animation-delay:-3s">🎲</span>
    <span style="left:52%;top:84%;animation-delay:-5s">🐘</span><span style="left:92%;top:72%;animation-delay:-1s">🎒</span>
  </div>
  <div class="wrap">
    <div>
      <h1>Juguetes y útiles para <span>todas las edades</span>, en la Feria Modelo de Ovalle</h1>
      <p>Peluches, juegos de mesa, autos, animales, mochilas y artículos de librería. Llegan en pocas unidades y muchos no se reponen. ${READY
        ? "Mira el catálogo y consúltanos por WhatsApp, desde donde estés."
        : "Estamos terminando de subir el catálogo en línea: mientras tanto, escríbenos por WhatsApp o visítanos."}</p>
      <div class="cta">
        ${READY ? catalogBtn("🛍️ Ver catálogo") : ""}
        ${waBtn("Escríbenos por WhatsApp")}
        ${READY ? "" : `<a class="btn alt" href="/avisame/">🔔 Avisarme cuando abra</a>`}
        <a class="btn alt" href="/como-llegar/">📍 Cómo llegar</a>
      </div>
    </div>
    <div class="place">
      <div class="stat">🛍️ ${READY ? "Catálogo en línea disponible" : "Catálogo en línea: muy pronto"}</div><br>
      <b>📍 ${esc(SITE.streetAddress.split(",").slice(0, 1).join(""))}</b>
      <p>Pasillo naranja, local 45.</p>
      <p><b>Abierto:</b> ${esc(SITE.hoursText)}.</p>
    </div>
  </div>
</section>

<section id="accesos">
  <div class="wrap">
    <div class="tiles">
      <a class="tile reveal" href="/catalogo/"><span class="em" aria-hidden="true">🛍️</span><h3>Catálogo</h3><p>${READY ? "Todos nuestros productos." : "Muy pronto en línea."}</p></a>
      <a class="tile reveal" style="--d:70ms" href="/jugar-en-familia/"><span class="em" aria-hidden="true">🎮</span><h3>En familia</h3><p>Juegos para hacer juntos e imprimibles gratis.</p></a>
      <a class="tile reveal" style="--d:140ms" href="/articulos/"><span class="em" aria-hidden="true">📰</span><h3>Consejos y opiniones</h3><p>Artículos para elegir mejor cada juguete.</p></a>
      <a class="tile reveal" style="--d:210ms" href="/club/"><span class="em" aria-hidden="true">⭐</span><h3>Club Mundonin</h3><p>Una cajita digital cada mes, con cupón para la juguetería.</p></a>
      <a class="tile reveal" style="--d:280ms" href="/nosotros/"><span class="em" aria-hidden="true">🧡</span><h3>Nosotros</h3><p>Nuestra historia, preguntas y cómo llegar.</p></a>
    </div>
  </div>
</section>

<section id="catalogoEstado"><div class="wrap">${catalogPanel()}</div></section>

<section id="categorias">
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Lo que encontrarás</h2><p>Elige una categoría y mira cómo escoger según la edad.</p></div><a class="btn alt sm" href="/categorias/">Ver categorías</a></div>
    <div class="chips">${CATEGORIES.map(c => `<a class="chip" href="/categorias/${c.slug}/">${c.em} ${esc(c.name)}</a>`).join("")}</div>
  </div>
</section>

<section id="regalosEdad">
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>🎁 ¿Qué regalo busco?</h2><p>Ideas según la edad del niño o la niña.</p></div><a class="btn alt sm" href="/regalos/">Ver la guía</a></div>
    <div class="chips">${EDADES.map(e => `<a class="chip" href="/regalos/${e.slug}/">${e.em} ${esc(e.short)}</a>`).join("")}</div>
  </div>
</section>

<section id="regresoClases">
  <div class="wrap">
    <div class="panel catstate reveal">
      <div><h2>🎒 Regreso a clases</h2><p class="sub">Lista de útiles imprimible, guía para elegir mochila y cotización por WhatsApp.</p></div>
      <a class="btn" href="/regreso-a-clases/">Preparar el regreso a clases</a>
    </div>
  </div>
</section>

${opinionesHome()}

<section id="suscribete">
  <div class="wrap">
    <div class="panel reveal" style="display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap">
      <div><h3>🔔 Que no se te pase lo que llega</h3><p class="sub" style="margin:2px 0 0">Te avisamos primero cuando abra el catálogo y cuando llegue algo nuevo. Los productos son de pocas unidades y no siempre se reponen.</p></div>
      <a class="btn" href="/avisame/">Quiero recibir novedades</a>
    </div>
  </div>
</section>

<section id="ultimosArt">
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>📰 Lo último en consejos y opiniones</h2><p>Lecturas cortas para elegir mejor.</p></div><a class="btn alt sm" href="/articulos/">Ver todos</a></div>
    <div class="grid fit">${ARTICLES.slice(0, 3).map(artCard).join("")}</div>
  </div>
</section>`
  });

  /* Catálogo */
  add({
    path: "/catalogo/", crumbs: [{ name: "Catálogo" }],
    title: "Catálogo de juguetes y librería | Mundonin Ovalle",
    desc: READY
      ? "Catálogo de Mundonin: peluches, juegos de mesa, autos, animales, muñecas, mochilas y útiles. Pocas unidades de cada uno; consulta por WhatsApp."
      : "El catálogo en línea de Mundonin se está terminando de armar. Mientras tanto, consulta por WhatsApp o visítanos en la Feria Modelo de Ovalle.",
    body: `${viewhead("🛍️ Catálogo", READY ? "Todos nuestros productos. Cada uno llega en pocas unidades y muchos no se reponen." : "Estamos ingresando todos nuestros productos. Muy pronto podrás verlos aquí.", [{ name: "Catálogo" }])}
<section id="catalogo"><div class="wrap">${catalogPanel()}</div></section>
<section>
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Lo que encontrarás</h2><p>Juguetes y útiles para todas las edades, en estas categorías.</p></div></div>
    <div class="chips">${CATEGORIES.map(c => `<a class="chip" href="/categorias/${c.slug}/">${c.em} ${esc(c.name)}</a>`).join("")}</div>
  </div>
</section>
${READY ? "" : `<section id="mientras">
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Mientras tanto</h2><p>Así puedes conseguir lo que buscas hoy.</p></div></div>
    <div class="steps">
      <div class="step reveal"><span class="em" aria-hidden="true">💬</span><h3>Escríbenos</h3><p>Cuéntanos qué buscas, la edad y tu presupuesto, y te decimos qué tenemos.</p></div>
      <div class="step reveal" style="--d:70ms"><span class="em" aria-hidden="true">📍</span><h3>Visítanos</h3><p>${esc(SITE.streetAddress)}. <a href="/como-llegar/">Cómo llegar</a>.</p></div>
      <div class="step reveal" style="--d:140ms"><span class="em" aria-hidden="true">🔔</span><h3>Pide que te avisemos</h3><p>Te escribimos apenas el catálogo esté abierto. <a href="/avisame/">Avísame</a>.</p></div>
    </div>
  </div>
</section>`}`
  });

  /* Avísame */
  add({
    path: "/avisame/", crumbs: [{ name: "Avísame de novedades" }],
    title: "Avísame de novedades | Mundonin",
    desc: "Pide que te avisemos cuando abra el catálogo de Mundonin y cuando lleguen novedades. Elige las categorías que te interesan.",
    body: `${viewhead("🔔 Avísame de novedades", "Muchos productos no se reponen, así que lo mejor es enterarse primero.", [{ name: "Avísame de novedades" }])}
<section id="avisame">
  <div class="wrap">
    <div class="panel reveal">
      <h2 style="font-size:1.4rem">Cuéntanos qué te interesa</h2>
      <p class="sub">Te avisamos cuando abra el catálogo y cuando llegue algo nuevo.</p>
      <form id="notifyForm">
        <p style="margin:0 0 6px;font-weight:700;font-size:.85rem;color:var(--muted)">Me interesa</p>
        <div class="chkgrid" id="nCats" style="margin-bottom:12px">${SITE.cats.map(c => `<label class="chk"><input type="checkbox" value="${esc(c)}"> ${esc(c)}</label>`).join("")}</div>
        <div class="row">
          <div style="flex:1;min-width:150px"><label for="nName">Tu nombre (opcional)</label><input type="text" id="nName" maxlength="40" autocomplete="given-name"></div>
          <div style="flex:2;min-width:200px"><label for="nWhat">¿Buscas algo en particular? (opcional)</label><input type="text" id="nWhat" maxlength="80" placeholder="Ej: dinosaurio grande, mochila, ludo"></div>
          <div style="flex:1;min-width:120px"><label for="nAge">Edad (opcional)</label><input type="text" id="nAge" maxlength="20" placeholder="Ej: 4 años"></div>
        </div>
        <div class="row" style="margin-top:12px">
          <button class="btn wa" type="submit">Quiero novedades por WhatsApp</button>
          ${SITE.waChannelUrl ? `<a class="btn alt" href="${esc(SITE.waChannelUrl)}" target="_blank" rel="noopener">Unirme al canal de WhatsApp</a>` : ""}
        </div>
        <p class="note" style="margin-top:10px">Al enviar se abre WhatsApp con tu mensaje. Usamos tus datos solo para avisarte lo que pediste. Más en la <a href="/politica-de-privacidad/">política de privacidad</a>.</p>
      </form>
      ${SITE.brevoFormUrl ? `<div style="margin-top:16px"><p class="note">Con tu correo te enviaremos novedades de Mundonin y podrás darte de baja cuando quieras. Más en la <a href="/politica-de-privacidad/">política de privacidad</a>.</p><iframe src="${esc(SITE.brevoFormUrl)}" title="Suscripción por correo" loading="lazy" style="width:100%;height:440px;border:0"></iframe></div>` : ""}
    </div>
  </div>
</section>`
  });

  /* Jugar en familia */
  add({
    path: "/jugar-en-familia/", crumbs: [{ name: "Jugar en familia" }],
    title: "Jugar en familia: memorice, ideas y retos | Mundonin",
    desc: "Juegos para hacer en familia: memorice de animales, ideas de qué jugar según la edad y un reto familiar cada semana. Gratis, desde el celular.",
    body: `${viewhead("🎮 Jugar en familia", "Juegos para hacer juntos, desde el celular o con los juguetes que tengan en casa.", [{ name: "Jugar en familia" }])}
<section id="familia">
  <div class="wrap">
    <div class="famgrid">
      <div class="panel reveal">
        <h2 style="font-size:1.3rem">🧠 Memorice de animales</h2>
        <p class="sub">Encuentra las parejas. Pásale el celular a otro y compitan por menos intentos.</p>
        <div class="row">
          <div><label for="memLevel">Nivel</label><select id="memLevel"><option value="6">Fácil (6 parejas)</option><option value="8">Normal (8 parejas)</option></select></div>
          <button class="btn alt sm" id="memRestart" type="button">Nueva partida</button>
          <b id="memMoves" aria-live="polite">Intentos: 0</b>
        </div>
        <div class="memgrid" id="memgrid"></div>
        <p id="memMsg" aria-live="polite"></p>
      </div>
      <div class="panel reveal" style="--d:120ms">
        <h2 style="font-size:1.3rem">🎲 ¿A qué jugamos hoy?</h2>
        <p class="sub">Dinos cuántos son y qué edad tiene el menor. Te damos una idea.</p>
        <div class="row">
          <div><label for="iAge">Edad</label><select id="iAge"><option value="1">1 a 2 años</option><option value="3" selected>3 a 4 años</option><option value="5">5 a 6 años</option><option value="7">7 a 8 años</option><option value="9">9 a 10 años</option><option value="11">11 o más</option></select></div>
          <div><label for="iPlayers">Personas</label><select id="iPlayers"><option value="2">2</option><option value="3" selected>3 o 4</option><option value="5">5 o más</option></select></div>
          <button class="btn" id="ideaBtn" type="button"><span id="dice">🎲</span> Sorpréndeme</button>
        </div>
        <div id="ideaOut" aria-live="polite"></div>
      </div>
    </div>
    <div class="challenge reveal">
      <h2 style="font-size:1.2rem">⭐ Reto familiar de la semana</h2>
      <p id="challengeText"></p>
      <button class="btn sm" id="challengeShare" type="button">Compartir el reto</button>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="panel reveal">
      <h2 style="font-size:1.3rem">🖨️ ¿Prefieren jugar en papel?</h2>
      <p class="sub">Laberintos, sopas de letras, láminas para colorear, diplomas y un calendario de retos, gratis.</p>
      <a class="btn" href="/imprimibles/">Ver imprimibles gratis</a>
    </div>
  </div>
</section>`
  });

  /* Imprimibles: portada y una página por hoja */
  add({
    path: "/imprimibles/", crumbs: [{ name: "Imprimibles gratis" }],
    title: "Imprimibles gratis para niños: laberintos, sopas de letras y más | Mundonin",
    desc: "Hojas para imprimir gratis: laberintos, sopas de letras de animales, dibujos para colorear, diplomas y un calendario de retos familiares.",
    body: `${viewhead("🖨️ Imprimibles gratis", "Hojas para imprimir en casa: pasen la tarde jugando juntos.", [{ name: "Imprimibles gratis" }])}
<section>
  <div class="wrap">
    <p class="reveal" style="max-width:60ch">Elige una hoja, personalízala si quieres y toca “Imprimir”. En el cuadro de impresión puedes elegir “Guardar como PDF” para compartirla por WhatsApp.</p>
    <div class="stages" style="margin-top:14px">
      ${IMP.map((m, i) => `<a class="stage reveal" style="--d:${i * 70}ms" href="/imprimibles/${m.slug}/"><span class="em" aria-hidden="true">${m.em}</span><h3>${m.name}</h3><p>${m.blurb}</p></a>`).join("\n      ")}
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="panel reveal">
      <h2 style="font-size:1.3rem">⭐ ¿Quieres material nuevo cada mes?</h2>
      <p class="sub">El Club Mundonin trae una cajita digital mensual con cosas para imprimir, un juego para coleccionar y una actividad en familia.</p>
      <a class="btn alt" href="/club/">Conocer el Club</a>
    </div>
  </div>
</section>`
  });
  for (const m of IMP) {
    const others = IMP.filter(x => x.slug !== m.slug);
    add({
      path: `/imprimibles/${m.slug}/`, css: ["imprimibles.css"], js: ["imprimibles.js"],
      crumbs: [{ name: "Imprimibles gratis", path: "/imprimibles/" }, { name: m.name }],
      title: m.title, desc: m.desc,
      body: `${viewhead(m.h1, m.intro + " Si quieres, elige “Guardar como PDF” en el cuadro de impresión.", [{ name: "Imprimibles gratis", path: "/imprimibles/" }, { name: m.name }])}
<section>
  <div class="wrap">
${frag(m.slug)}
    <div class="noprint related">
      <h2 style="font-size:1.3rem;margin:10px 0">Más imprimibles gratis</h2>
      <div class="stages">${others.map(o => `<a class="stage" href="/imprimibles/${o.slug}/"><span class="em" aria-hidden="true">${o.em}</span><h3>${o.name}</h3><p>${o.blurb}</p></a>`).join("")}</div>
    </div>
  </div>
</section>`
    });
  }

  /* Consejos */
  add({
    path: "/consejos/", crumbs: [{ name: "Consejos rápidos" }],
    title: "Consejos para elegir juguetes, regalar y jugar en familia | Mundonin",
    desc: "Ideas simples para elegir bien un juguete, cuidar la seguridad de los más chicos, jugar en familia y regalar sin equivocarte.",
    body: `${viewhead("💡 Consejos rápidos", "Ideas simples para elegir, regalar y cuidar los juguetes.", [{ name: "Consejos rápidos" }])}
<section id="consejos">
  <div class="wrap">
    <div class="tips">${TIPS.map((g, i) => `<div class="tipgroup reveal" style="--d:${i * 80}ms"><h2 style="font-size:1.25rem;margin-bottom:6px">${g.t}</h2>${details(g.items)}</div>`).join("")}</div>
    <p class="note" style="margin-top:12px">Son consejos generales. Ante cualquier duda sobre el desarrollo o la salud de tu hijo o hija, consulta a su pediatra.</p>
    <p style="margin-top:14px"><a class="btn alt" href="/articulos/">Leer los artículos completos</a></p>
  </div>
</section>`
  });

  /* Artículos: lista y una página por artículo */
  const tags = ["Todos", ...ART_TAGS.filter(t => ARTICLES.some(a => a.tag === t))];
  add({
    path: "/articulos/", crumbs: [{ name: "Artículos y opiniones" }],
    title: "Artículos y opiniones sobre juguetes y regalos | Mundonin",
    desc: "Guías y opiniones de Mundonin: qué regalar según la edad, cómo elegir peluches, juegos de mesa, mochilas y autos, y cómo jugar en familia.",
    body: `${viewhead("📰 Artículos y opiniones", "Artículos de Mundonin sobre juguetes, regalos y juegos en familia.", [{ name: "Artículos y opiniones" }])}
<section id="articulos">
  <div class="wrap">
    <div class="chips" id="artChips" role="group" aria-label="Tipo de artículo">${tags.map(t => `<button class="chip" type="button" aria-pressed="${t === "Todos"}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>
    <div class="grid" id="artGrid">${ARTICLES.map(artCard).join("")}</div>
    <div class="panel reveal" style="margin-top:18px">
      <h2 style="font-size:1.3rem">✍️ ¿Compraste algo en Mundonin?</h2>
      <p class="sub">Cuéntanos tu opinión sobre el juguete. Si nos das permiso, la publicamos aquí para ayudar a otras familias.</p>
      <a class="btn" href="/opiniones/#opinar">Dejar mi opinión</a>
    </div>
  </div>
</section>`
  });
  ARTICLES.forEach((a, idx) => {
    const url = `${SITE.url}/articulos/${a.slug}/`;
    const paras = a.body.split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
    const rel = ARTICLES.filter(x => x.id !== a.id).sort((x, y) => (y.cat === a.cat) - (x.cat === a.cat) || y.created - x.created).slice(0, 3);
    add({
      path: `/articulos/${a.slug}/`, ogType: "article",
      crumbs: [{ name: "Artículos y opiniones", path: "/articulos/" }, { name: a.title }],
      title: a.title, desc: a.summary,
      ld: [{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, datePublished: a.date, dateModified: a.date,
        inLanguage: "es-CL", mainEntityOfPage: url, author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name, url: SITE.url + "/" } }],
      body: `<div class="viewhead"><div class="wrap"><nav class="crumbs" aria-label="Ruta"><a href="/">Inicio</a> › <a href="/articulos/">Artículos y opiniones</a> › <span aria-current="page">${esc(a.title)}</span></nav></div></div>
<section>
  <div class="wrap">
    <article class="artbody">
      <span class="arttag">${esc(a.tag)}</span>
      <h1 style="font-size:clamp(1.6rem,4vw,2.2rem);margin:8px 0">${esc(a.title)}</h1>
      <p class="note">Equipo Mundonin · <time datetime="${a.date}">${fechaLarga(a.date)}</time></p>
      ${paras}
      <div class="row" style="margin:18px 0">
        <button class="btn" type="button" data-share="${esc(a.title)} · Mundonin">Compartir artículo</button>
        ${waBtn("Preguntar por WhatsApp", `Hola Mundonin, leí el artículo “${a.title}” y quisiera consultar por un producto.`)}
        ${READY ? catalogBtn("Ver el catálogo", "alt") : ""}
      </div>
    </article>
    <div class="artrel">
      <div class="sec-head"><div><h2>Te puede interesar</h2></div><a class="btn alt sm" href="/articulos/">Ver todos</a></div>
      <div class="grid fit">${rel.map(artCard).join("")}</div>
    </div>
  </div>
</section>
${emailCta()}`
    }, { lastmod: a.date });
  });

  /* Club */
  add({
    path: "/club/", crumbs: [{ name: "Club Mundonin" }],
    title: "Club Mundonin: una cajita digital de juegos cada mes",
    desc: "Club Mundonin: cada mes material para imprimir, un juego para coleccionar, una actividad en familia y un cupón de descuento en la juguetería.",
    body: `${viewhead("⭐ Club Mundonin", "Una cajita digital cada mes con cosas para imprimir, un juego para coleccionar y una actividad para hacer en familia. Más un cupón de descuento en la juguetería.", [{ name: "Club Mundonin" }])}
<section id="clubBeneficios">
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Qué trae cada cajita</h2><p>Todo pensado para jugar en familia, mes a mes.</p></div></div>
    <div class="tiles">
      <div class="tile reveal"><span class="em" aria-hidden="true">🖨️</span><h3>Para imprimir</h3><p>Laberintos, sopas de letras, láminas para colorear y juegos para recortar.</p></div>
      <div class="tile reveal" style="--d:70ms"><span class="em" aria-hidden="true">🧩</span><h3>Un juego para coleccionar</h3><p>Un juego de mesa, o una parte de uno, que se va completando mes a mes.</p></div>
      <div class="tile reveal" style="--d:140ms"><span class="em" aria-hidden="true">🏕️</span><h3>Juego manual de fin de semana</h3><p>Una actividad para hacer con las manos, en familia, con instrucciones paso a paso.</p></div>
      <div class="tile reveal" style="--d:210ms"><span class="em" aria-hidden="true">🎟️</span><h3>Cupón de descuento</h3><p>Cada mes, un cupón para canjear en la juguetería de la Feria Modelo.</p></div>
      <div class="tile reveal" style="--d:280ms"><span class="em" aria-hidden="true">📧</span><h3>Novedades por correo</h3><p>Te contamos qué trae la cajita antes de cada entrega.</p></div>
      <div class="tile reveal" style="--d:350ms"><span class="em" aria-hidden="true">💳</span><h3>Pago simple y sin ataduras</h3><p>Cobro mensual con tarjeta. Te das de baja online cuando quieras.</p></div>
    </div>
  </div>
</section>
<section id="clubPack">
  <div class="wrap">
    <div class="panel reveal">
      <h2 style="font-size:1.3rem">🎁 Prueba primero: material de muestra gratis</h2>
      <p class="sub">Mira cómo son las hojas antes de decidir. Ya hay laberintos, sopas de letras, láminas para colorear, diplomas y un calendario de retos.</p>
      <div class="row">
        <a class="btn" href="/imprimibles/">Ver imprimibles gratis</a>
        ${waBtn("Preguntar por el Club por WhatsApp", "Hola Mundonin, quiero saber más del Club Mundonin.")}
      </div>
    </div>
  </div>
</section>
<section id="unirme">
  <div class="wrap">
    <div class="famgrid">
      <div class="panel reveal" style="border:3px solid var(--brand)">
        <h2 style="font-size:1.3rem">Club Mundonin</h2>
        <p style="margin:6px 0"><span class="price" style="font-size:2.2rem">${clp(SITE.clubPrice)}</span> <span class="note">al mes</span></p>
        <ul style="padding-left:20px;margin:8px 0 0">
          <li>Material para imprimir cada mes</li>
          <li>Un juego de mesa, o parte de uno, para coleccionar</li>
          <li>Un juego manual para hacer en un fin de semana en familia</li>
          <li>Cupón mensual de descuento en la juguetería</li>
          <li>Correos con las novedades de cada cajita</li>
          <li>Pago mensual con tarjeta y baja online cuando quieras</li>
        </ul>
      </div>
      <div class="panel reveal" style="--d:100ms">
        <h2 style="font-size:1.3rem">Quiero unirme</h2>
        <p class="sub">Completa tus datos y sigue al paso final. No guardamos tus datos en esta web.</p>
        <form id="clubForm" class="form-grid" style="grid-template-columns:1fr">
          <div><label for="cName">Tu nombre</label><input type="text" id="cName" maxlength="40" required></div>
          <div><label for="cMail">Tu correo</label><input type="text" id="cMail" inputmode="email" maxlength="80" required placeholder="nombre@correo.cl"></div>
          <div><label for="cAge">Edad del niño o niña</label><select id="cAge"><option>3 a 5 años</option><option>6 a 8 años</option><option>9 años o más</option></select></div>
          <div class="row"><button class="btn" type="submit">Quiero unirme al Club</button></div>
        </form>
        <p class="note" style="margin-top:10px">Usamos tu nombre y tu correo solo para gestionar el Club. Más en la <a href="/politica-de-privacidad/">política de privacidad</a>.</p>
        <p class="note" style="margin-top:10px">¿Ya eres socio? <a href="#" id="clubCancel">Darme de baja</a></p>
      </div>
    </div>
  </div>
</section>
<section id="clubFaq">
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Preguntas del Club</h2></div></div>
    <div class="panel reveal">${details(CLUB_FAQS)}</div>
  </div>
</section>`
  });

  /* Nosotros */
  add({
    path: "/nosotros/", crumbs: [{ name: "Nuestra historia" }],
    title: "Nuestra historia: Mundonin nació del cariño",
    desc: "La historia de Mundonin, el local de juguetes y librería de la Feria Modelo de Ovalle que sigue abierto gracias al cariño de la familia.",
    body: `${viewhead("🧡 Nuestra historia", "Quiénes somos y por qué seguimos aquí.", [{ name: "Nuestra historia" }])}
<section id="historia">
  <div class="wrap">
    <div class="story" style="grid-template-columns:1fr">
      <div>
        <h2>Mundonin nació del cariño</h2>
        <blockquote>
          <p>Lleva el nombre de quien soñó este local de feria en Ovalle y lo atendió con ganas todos los días. Hoy lo sigue su esposa, con el mismo cariño.</p>
          <p>Este invierno las lluvias golpearon fuerte al local, y lo levantamos de nuevo con esfuerzo y apoyo de la familia. Seguimos aquí, con las puertas abiertas, y con juguetes, peluches, juegos y útiles para toda la familia.</p>
          <p>Gracias por elegirnos. Cada compra ayuda a que este sueño siga vivo.</p>
        </blockquote>
      </div>
    </div>
    <p style="margin-top:16px"><a class="btn" href="/como-llegar/">📍 Cómo llegar</a> <a class="btn alt" href="/preguntas-frecuentes/">Preguntas frecuentes</a></p>
  </div>
</section>`
  });

  /* Preguntas frecuentes */
  add({
    path: "/preguntas-frecuentes/", crumbs: [{ name: "Preguntas frecuentes" }],
    title: "Preguntas frecuentes | Mundonin",
    desc: "Respuestas a lo que más nos consultan: horarios, cómo comprar, reposición de productos, envíos, medios de pago y qué juguete elegir según la edad.",
    body: `${viewhead("❓ Preguntas frecuentes", "Lo que más nos consultan.", [{ name: "Preguntas frecuentes" }])}
<section id="preguntas"><div class="wrap"><div class="panel reveal">${details(FAQS)}</div>
<p style="margin-top:16px">Más información: <a href="/compras-a-distancia/">compras a distancia, envíos y pagos</a> · <a href="/cambios-y-devoluciones/">cambios y devoluciones</a> · <a href="/politica-de-privacidad/">política de privacidad</a>.</p>
<p style="margin-top:12px">¿No encontraste lo que buscabas? ${waBtn("Escríbenos por WhatsApp")}</p></div></section>`
  });

  /* Cómo llegar */
  add({
    path: "/como-llegar/", crumbs: [{ name: "Cómo llegar" }],
    title: "Juguetería en la Feria Modelo de Ovalle: cómo llegar y horarios | Mundonin",
    desc: `Mundonin está en la ${SITE.streetAddress}, ${SITE.city}. Abierto lun, mié, vie y sáb de 9:30 a 17:00. WhatsApp ${SITE.phoneDisplay}.`,
    ld: [toyStoreLd()],
    body: `${viewhead("📍 Cómo llegar", "Juguetería y librería en la Feria Modelo de Ovalle.", [{ name: "Cómo llegar" }])}
<section id="local">
  <div class="wrap">
    <div class="place">
      <b>${esc(SITE.streetAddress)}</b>
      <p>${esc(SITE.city)}, ${esc(SITE.region)}.</p>
      <p><b>Abierto:</b> ${esc(SITE.hoursText)}.</p>
      <p><b>Teléfono / WhatsApp:</b> <a href="tel:${SITE.phoneTel}">${esc(SITE.phoneDisplay)}</a></p>
      <p style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px">
        <a class="btn sm" target="_blank" rel="noopener" href="${esc(SITE.mapsUrl)}">Abrir en Google Maps</a>
        ${waBtn("WhatsApp", undefined, "sm")}
      </p>
    </div>
    <p style="max-width:60ch;margin-top:16px">Busca el <b>pasillo naranja</b> dentro de la Feria Modelo y el <b>local 45</b>. Atendemos cuatro días a la semana; si vienes de lejos, escríbenos antes por WhatsApp y te confirmamos que tengamos lo que buscas.</p>
  </div>
</section>`
  });

  /* Categorías: portada y una página por categoría */
  add({
    path: "/categorias/", crumbs: [{ name: "Categorías" }],
    title: "Categorías de juguetes y librería en Ovalle | Mundonin",
    desc: "Peluches, animales, juegos de mesa, autos y carritos, mochilas y librería en Ovalle. Elige una categoría y mira cómo escoger según la edad.",
    body: `${viewhead("Categorías", "Elige una categoría y mira cómo escoger según la edad. Todo llega en pocas unidades.", [{ name: "Categorías" }])}
<section>
  <div class="wrap">
    <div class="tiles">
      ${CATEGORIES.map((c, i) => `<a class="tile reveal" style="--d:${i * 60}ms" href="/categorias/${c.slug}/"><span class="em" aria-hidden="true">${c.em}</span><h3>${esc(c.name)}</h3><p>${esc(c.short)}</p></a>`).join("\n      ")}
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="panel catstate reveal">
      <div><h2>🎒 Regreso a clases</h2><p class="sub">Lista de útiles imprimible, guía para elegir mochila y cotización por WhatsApp.</p></div>
      <a class="btn" href="/regreso-a-clases/">Preparar el regreso a clases</a>
    </div>
  </div>
</section>
${catalogPanelSection()}`
  });

  for (const c of CATEGORIES) {
    const arts = ARTICLES.filter(a => a.cat === c.cat).slice(0, 3);
    const others = CATEGORIES.filter(x => x.slug !== c.slug);
    const lower = c.name.toLowerCase();
    add({
      path: `/categorias/${c.slug}/`,
      crumbs: [{ name: "Categorías", path: "/categorias/" }, { name: c.name }],
      title: c.title, desc: c.desc,
      body: `${viewhead(c.h1, c.sub, [{ name: "Categorías", path: "/categorias/" }, { name: c.name }])}
<section>
  <div class="wrap">
    <div class="artbody legal">
      <p>${esc(c.intro)}</p>
      <h2>Qué mirar según la edad</h2>
      <ul class="agelist">${c.ages.map(([a, t]) => `<li><b>${esc(a)}</b>${esc(t)}</li>`).join("")}</ul>
      <h2>Consejos para elegir</h2>
      <ul>${c.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <h2>Preguntas frecuentes</h2>
      ${details(c.faqs)}
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="panel catstate reveal">
      <div>
        <h2>${c.em} ¿Buscas ${esc(lower)}?</h2>
        <p class="sub">${READY ? "Mira el catálogo o escríbenos y te ayudamos a elegir." : "Escríbenos y te contamos qué tenemos hoy: cambia seguido porque llega en pocas unidades."}</p>
      </div>
      <div class="row">
        ${waBtn(`Consultar por ${lower}`, `Hola Mundonin, quiero consultar por ${lower}. (Vi la página ${SITE.url}/categorias/${c.slug}/)`)}
        ${READY ? catalogBtn("🛍️ Ver el catálogo", "alt") : `<a class="btn alt" href="/avisame/">🔔 Avísame cuando haya ${esc(lower)}</a>`}
      </div>
    </div>
  </div>
</section>
${["mochilas", "libreria"].includes(c.slug) ? `<section><div class="wrap"><div class="panel reveal"><h2 style="font-size:1.3rem">🎒 Regreso a clases</h2><p class="sub">Lista de útiles imprimible, cómo elegir mochila y cotización por WhatsApp.</p><a class="btn alt" href="/regreso-a-clases/">Ver la guía</a></div></div></section>` : ""}
${arts.length ? `<section>
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Para leer</h2><p>Artículos relacionados con ${esc(lower)}.</p></div></div>
    <div class="grid">${arts.map(artCard).join("")}</div>
  </div>
</section>` : ""}
<section>
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Otras categorías</h2></div><a class="btn alt sm" href="/categorias/">Ver todas</a></div>
    <div class="chips">${others.map(o => `<a class="chip" href="/categorias/${o.slug}/">${o.em} ${esc(o.name)}</a>`).join("")}</div>
  </div>
</section>`
    });
  }

  /* Regreso a clases */
  const a3 = ARTICLES.find(a => a.id === "a3");
  const REGRESO_FAQS = [
    ["¿Cuándo conviene comprar los útiles?", "Cuando tengas la lista oficial del colegio. Revisarla con tiempo evita comprar a última hora, y de cada producto tenemos pocas unidades."],
    ["¿Puedo mandarles la lista de mi colegio?", "Sí. Usa el formulario de esta página o escríbenos por WhatsApp y te contamos qué tenemos de lo que necesitas."],
    ["¿Qué compro primero?", "Lo esencial: cuadernos, lápices y estuche. Los lápices de colores y otros artículos se pueden ir completando durante el año."],
    ["¿Hacen envíos?", "Escríbenos con tu comuna y te confirmamos. Más detalles en compras a distancia, envíos y pagos."]
  ];
  add({
    path: "/regreso-a-clases/", crumbs: [{ name: "Regreso a clases" }],
    title: "Regreso a clases: lista de útiles, mochilas y estuches | Mundonin",
    desc: "Prepara el regreso a clases con calma: lista de útiles imprimible por nivel, cómo elegir mochila y estuche, y cotiza tu lista por WhatsApp en Mundonin, Ovalle.",
    body: `${viewhead("🎒 Regreso a clases", "Prepárate con calma: lo esencial primero y el resto a medida que avanza el año.", [{ name: "Regreso a clases" }])}
<section id="cotiza">
  <div class="wrap">
    <div class="famgrid">
      <div class="panel reveal">
        <h2 style="font-size:1.3rem">Cotiza tu lista por WhatsApp</h2>
        <p class="sub">Cuéntanos el curso y pega la lista del colegio. Te contamos qué tenemos de lo que necesitas.</p>
        <form id="utilesForm" class="form-grid" style="grid-template-columns:1fr">
          <div><label for="uName">Tu nombre (opcional)</label><input type="text" id="uName" maxlength="40" autocomplete="given-name"></div>
          <div><label for="uCurso">Curso</label><select id="uCurso"><option>Pre-kínder o kínder</option><option selected>1° a 4° básico</option><option>5° a 8° básico</option><option>Enseñanza media</option></select></div>
          <div><label for="uLista">Lista de útiles (opcional)</label><textarea id="uLista" rows="5" maxlength="900" placeholder="Pega aquí la lista o escribe lo que necesitas"></textarea></div>
          <div class="row"><button class="btn wa" type="submit">Enviar mi lista por WhatsApp</button></div>
        </form>
        <p class="note" style="margin-top:10px">Al enviar se abre WhatsApp con tu mensaje. Usamos tus datos solo para responderte. Más en la <a href="/politica-de-privacidad/">política de privacidad</a>.</p>
      </div>
      <div class="panel reveal" style="--d:100ms">
        <h2 style="font-size:1.3rem">🖨️ Lista de útiles imprimible</h2>
        <p class="sub">Una base por nivel para no olvidar lo esencial. Revisa siempre la lista oficial de tu colegio.</p>
        <a class="btn" href="/imprimibles/lista-utiles/">Imprimir la lista</a>
      </div>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Cómo armar la lista sin gastar de más</h2><p>Cuatro pasos simples.</p></div></div>
    <div class="steps">
      <div class="step reveal"><span class="em" aria-hidden="true">1️⃣</span><h3>Espera la lista oficial</h3><p>Cada colegio pide cosas distintas. Mejor comprar con la lista en la mano.</p></div>
      <div class="step reveal" style="--d:70ms"><span class="em" aria-hidden="true">2️⃣</span><h3>Primero lo esencial</h3><p>Cuadernos, lápices y estuche. Lo demás puede llegar después.</p></div>
      <div class="step reveal" style="--d:140ms"><span class="em" aria-hidden="true">3️⃣</span><h3>Completa con calma</h3><p>Lápices de colores, regla y otros útiles se van sumando durante el año.</p></div>
      <div class="step reveal" style="--d:210ms"><span class="em" aria-hidden="true">4️⃣</span><h3>Marca todo con el nombre</h3><p>Un estuche sin nombre es un estuche perdido.</p></div>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="artbody legal">
      <h2>Cómo elegir la mochila</h2>
      <ul>
        <li>Espalda acolchada y tirantes anchos y ajustables.</li>
        <li>Cierres firmes y que el niño o la niña pueda ponérsela solo.</li>
        <li>Como referencia, cargada no debería pasar del 10% de su peso.</li>
        <li>Que tenga el diseño que le gusta: se la querrá poner.</li>
      </ul>
      <p><a href="/categorias/mochilas/">Ver más sobre mochilas</a> · <a href="/categorias/libreria/">Ver más sobre útiles y librería</a>${a3 ? ` · <a href="/articulos/${a3.slug}/">Leer la guía de mochila y útiles</a>` : ""}</p>
      <h2>Preguntas frecuentes</h2>
      ${details(REGRESO_FAQS)}
      <p>Más información: <a href="/compras-a-distancia/">compras a distancia, envíos y pagos</a>.</p>
    </div>
  </div>
</section>
${emailCta()}
<section>
  <div class="wrap">
    <div class="panel catstate reveal">
      <div><h2>¿Prefieres escribirnos directo?</h2><p class="sub">Cuéntanos el curso y qué necesitas.</p></div>
      ${waBtn("Escribir por WhatsApp", "Hola Mundonin, quiero consultar por útiles y mochilas para el regreso a clases. (Vi la página " + SITE.url + "/regreso-a-clases/)")}
    </div>
  </div>
</section>`
  });

  /* Guía de regalos por edad */
  const artById = id => ARTICLES.find(a => a.id === id);
  add({
    path: "/regalos/", crumbs: [{ name: "Regalos por edad" }],
    title: "Qué regalar según la edad: guía de regalos para niños | Mundonin",
    desc: "Guía de regalos para niños por edad, de bebés a 11 años o más: cómo juegan, qué elegir y qué evitar. Ideas para acertar, con ayuda en Ovalle.",
    body: `${viewhead("🎁 Qué regalar según la edad", "Ideas para acertar con cada niño o niña, de bebés a preadolescentes.", [{ name: "Regalos por edad" }])}
<section>
  <div class="wrap">
    <p class="reveal" style="max-width:62ch">Cada edad juega distinto. Elige la del niño o la niña y mira cómo juega, qué ideas sirven y qué conviene evitar. Todos nuestros productos llegan en pocas unidades, así que si algo te gusta, consúltalo pronto.</p>
    <div class="tiles" style="margin-top:16px">
      ${EDADES.map((e, i) => `<a class="tile reveal" style="--d:${i * 60}ms" href="/regalos/${e.slug}/"><span class="em" aria-hidden="true">${e.em}</span><h3>${esc(e.short)}</h3><p>${esc(e.sub)}</p></a>`).join("\n      ")}
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="artbody legal">
      <h2>La fórmula de los tres regalos</h2>
      <p>Si no quieres un solo regalo grande, piensa en tres: <b>uno pequeño</b>, para abrir primero y dar alegría de inmediato; <b>uno principal</b>, el que se va a usar todos los días; y <b>uno para compartir</b>, que se juega en familia. Cada guía por edad trae ideas para los tres.</p>
      <h2>Según la ocasión</h2>
      <ul>
        ${["a7", "a8", "a10"].map(artById).filter(Boolean).map(a => `<li><a href="/articulos/${a.slug}/">${esc(a.title)}</a></li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="panel catstate reveal">
      <div><h2>¿Prefieres que te ayudemos?</h2><p class="sub">Cuéntanos la edad y cuánto quieres gastar, y te sugerimos opciones.</p></div>
      ${waBtn("Pedir una recomendación", "Hola Mundonin, busco un regalo. Les cuento la edad y mi presupuesto: ")}
    </div>
  </div>
</section>`
  });

  EDADES.forEach((e, i) => {
    const prev = EDADES[i - 1], next = EDADES[i + 1];
    const others = EDADES.filter(x => x.slug !== e.slug);
    const arts = (i >= 5 ? ["a3", "a7", "a10"] : ["a7", "a8", "a10"]).map(artById).filter(Boolean);
    add({
      path: `/regalos/${e.slug}/`,
      crumbs: [{ name: "Regalos por edad", path: "/regalos/" }, { name: e.short }],
      title: e.title, desc: e.desc,
      body: `${viewhead(e.h1, e.sub, [{ name: "Regalos por edad", path: "/regalos/" }, { name: e.short }])}
<section>
  <div class="wrap">
    <div class="artbody legal">
      <p>${esc(e.intro)}</p>
      <h2>Cómo juegan a esta edad</h2>
      <ul>${e.como.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <h2>Ideas según lo que le gusta</h2>
      <ul class="agelist">${e.ideas.map(([n, t, s]) => `<li><b><a href="/categorias/${s}/">${esc(n)}</a></b>${esc(t)}</li>`).join("")}</ul>
      <h2>Un regalo pequeño, uno principal y uno para compartir</h2>
      <ul>
        <li><b>Pequeño:</b> ${esc(e.formula.pequeno)}</li>
        <li><b>Principal:</b> ${esc(e.formula.principal)}</li>
        <li><b>Para compartir:</b> ${esc(e.formula.compartir)}</li>
      </ul>
      <h2>Mejor evitar</h2>
      <ul>${e.evitar.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <h2>Preguntas frecuentes</h2>
      ${details(e.faqs)}
      <p class="note">Son consejos generales. Ante cualquier duda sobre el desarrollo o la salud de tu hijo o hija, consulta a su pediatra.</p>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="panel catstate reveal">
      <div>
        <h2>🎁 ¿Buscas un regalo para un ${esc(e.label)}?</h2>
        <p class="sub">${READY ? "Mira el catálogo o escríbenos y te ayudamos a elegir." : "Escríbenos y te sugerimos opciones de lo que tenemos hoy: llega en pocas unidades y cambia seguido."}</p>
      </div>
      <div class="row">
        ${waBtn("Pedir una recomendación", `Hola Mundonin, busco un regalo para un ${e.label}. (Vi la página ${SITE.url}/regalos/${e.slug}/)`)}
        ${READY ? catalogBtn("🛍️ Ver el catálogo", "alt") : `<a class="btn alt" href="/avisame/">🔔 Avísame de novedades</a>`}
      </div>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Otras edades</h2></div><a class="btn alt sm" href="/regalos/">Ver la guía completa</a></div>
    <div class="chips">${others.map(o => `<a class="chip" href="/regalos/${o.slug}/">${o.em} ${esc(o.short)}</a>`).join("")}</div>
    <p style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">${prev ? `<a class="btn alt sm" href="/regalos/${prev.slug}/">← ${esc(prev.short)}</a>` : ""}${next ? `<a class="btn alt sm" href="/regalos/${next.slug}/">${esc(next.short)} →</a>` : ""}</p>
  </div>
</section>
${arts.length ? `<section>
  <div class="wrap">
    <div class="sec-head reveal"><div><h2>Para leer</h2><p>Más ideas para elegir mejor.</p></div></div>
    <div class="grid fit">${arts.map(artCard).join("")}</div>
  </div>
</section>` : ""}`
    });
  });

  /* Opiniones de clientes */
  add({
    path: "/opiniones/", crumbs: [{ name: "Opiniones" }],
    title: "Opiniones de clientes | Mundonin",
    desc: "Lo que dicen quienes conocen Mundonin. Cada opinión es real y se publica con permiso de quien la escribe. También puedes dejar la tuya.",
    body: `${viewhead("💬 Opiniones", "Lo que dicen quienes nos conocen. Cada opinión es real y se publica con permiso de quien la escribe.", [{ name: "Opiniones" }])}
<section id="lista-opiniones">
  <div class="wrap">
    ${OPINIONES.length
      ? `<div class="opiniones">${OPINIONES.map(opinionCard).join("")}</div>`
      : `<div class="panel reveal"><h2 style="font-size:1.3rem">Estamos comenzando</h2><p class="sub">Mundonin tiene años en la Feria Modelo, pero esta página es nueva. Si nos conoces, cuéntanos tu experiencia: tu opinión va a ayudar a otras familias a decidirse.</p><a class="btn" href="#opinar">Dejar mi opinión</a></div>`}
  </div>
</section>
<section id="opinar">
  <div class="wrap">
    <div class="famgrid">
      <div class="panel reveal">
        <h2 style="font-size:1.3rem">Cuéntanos tu experiencia</h2>
        <p class="sub">Escribe tu opinión y se abre WhatsApp con tu mensaje listo para enviar. La revisamos antes de publicarla.</p>
        <form id="opinionForm" class="form-grid" style="grid-template-columns:1fr">
          <div><label for="oName">Tu nombre, como quieres que aparezca</label><input type="text" id="oName" maxlength="40" required placeholder="Ej: María P."></div>
          <div><label for="oRel">Tu relación con Mundonin</label><select id="oRel"><option value="cliente">Compré en Mundonin</option><option value="conocido">Conozco a la familia o la página</option></select></div>
          <div><label for="oStars">Puntuación</label><select id="oStars"><option value="5">5 · Excelente</option><option value="4">4 · Muy buena</option><option value="3">3 · Buena</option><option value="2">2 · Regular</option><option value="1">1 · Mala</option></select></div>
          <div><label for="oText">Tu opinión</label><textarea id="oText" rows="5" maxlength="500" required placeholder="Cuéntanos qué compraste o qué te pareció, y cómo fue la atención."></textarea></div>
          <div><label for="oRed">Red social (opcional)</label><select id="oRed"><option value="">Ninguna</option><option>Instagram</option><option>Facebook</option><option>TikTok</option></select></div>
          <div><label for="oPerfil">Tu usuario o el enlace a tu perfil (opcional)</label><input type="text" id="oPerfil" maxlength="120" placeholder="Ej: @usuario o https://www.instagram.com/usuario"></div>
          <label class="chk" style="align-items:flex-start;border-radius:14px"><input type="checkbox" id="oOk" required style="margin-top:4px"> <span>Autorizo a Mundonin a publicar mi opinión, mi nombre y, si lo indico, el enlace a mi perfil en mundonin.cl. Puedo pedir que la retiren cuando quiera.</span></label>
          <div class="row"><button class="btn wa" type="submit">Enviar mi opinión por WhatsApp</button></div>
        </form>
        <p class="note" style="margin-top:10px">Usamos tus datos solo para publicar tu opinión. Más en la <a href="/politica-de-privacidad/">política de privacidad</a>.</p>
      </div>
      <div class="panel reveal" style="--d:100ms">
        <h2 style="font-size:1.3rem">Cómo publicamos las opiniones</h2>
        <ul style="padding-left:20px;margin:8px 0 0">
          <li>Publicamos solo opiniones reales, con el permiso de quien las escribe.</li>
          <li>Indicamos si la persona compró en Mundonin o si nos conoce y aún no ha comprado.</li>
          <li>Revisamos cada una antes de publicarla. No publicamos insultos, datos de contacto ni mensajes de terceros.</li>
          <li>Publicamos opiniones positivas y también críticas constructivas.</li>
        </ul>
        ${SITE.googleReviewUrl ? `<p style="margin-top:14px"><a class="btn alt" href="${esc(SITE.googleReviewUrl)}" target="_blank" rel="noopener">⭐ Dejar una reseña en Google</a></p>` : ""}
      </div>
    </div>
  </div>
</section>`
  });

  /* Páginas legales */
  const updated = `<p class="note">Última actualización: ${fechaLarga("2026-11-28")}.</p>`;
  const legalWrap = inner => `<section><div class="wrap"><div class="artbody legal">\n${updated}\n${inner}\n</div></div></section>`;

  add({
    path: "/politica-de-privacidad/", crumbs: [{ name: "Política de privacidad" }],
    title: "Política de privacidad | Mundonin",
    desc: "Cómo Mundonin usa tus datos: qué recibimos por WhatsApp y correo, con quién los compartimos, cuánto tiempo los guardamos y cómo ejercer tus derechos.",
    body: `${viewhead("Política de privacidad", "Qué datos recibimos, para qué los usamos y cómo los cuidamos.", [{ name: "Política de privacidad" }])}
${legalWrap(`<h2>1. Quiénes somos</h2>
<p>Mundonin es una juguetería y librería ubicada en la ${esc(SITE.streetAddress)}, ${esc(SITE.city)}. Este sitio es mundonin.cl. Para cualquier consulta sobre tus datos, escríbenos por WhatsApp al ${esc(SITE.phoneDisplay)}.</p>

<h2>2. Qué datos recibimos y para qué</h2>
<ul>
<li><b>Mensajes de WhatsApp.</b> Los botones de la página abren WhatsApp con un mensaje ya escrito. Solo recibimos lo que tú decides enviar (por ejemplo tu nombre, tu comuna, la edad aproximada del niño o niña y lo que buscas). Lo usamos para responder tu consulta y coordinar una compra, un envío o un retiro.</li>
<li><b>“Avísame de novedades”.</b> Las categorías que elijas y lo que busques, para avisarte cuando abra el catálogo o llegue algo nuevo.</li>
<li><b>Club Mundonin.</b> Tu nombre, tu correo y el tramo de edad, para gestionar tu suscripción y enviarte la información de cada cajita. El cobro se hace en una plataforma de pago externa: Mundonin no guarda los datos de tu tarjeta.</li>
<li><b>Opiniones.</b> Si nos envías una opinión para publicar, usamos tu nombre, tu opinión y, si lo indicas, el enlace a tu perfil de Instagram, Facebook o TikTok, solo para mostrarlos en mundonin.cl con tu permiso. Puedes pedir que los retiremos en cualquier momento.</li>
<li><b>Boletín por correo.</b> Cuando activemos el formulario de correo, usaremos tu correo solo para enviarte novedades de Mundonin. Podrás darte de baja en cualquier correo.</li>
<li><b>Estadísticas de visitas.</b> Usamos Cloudflare Web Analytics para saber cuántas personas visitan cada página. No usa cookies y no te identifica personalmente.${clickTool() ? ` También medimos cuántas veces se toca cada botón de WhatsApp con ${clickTool()}, sin guardar tu nombre ni tu número.` : ""}</li>
</ul>
<p>De los niños y niñas solo pedimos la edad aproximada, nunca su nombre ni otros datos. Este sitio está pensado para adultos.</p>

<h2>3. Lo que este sitio no hace</h2>
<p>Este sitio no tiene cuentas de usuario ni base de datos: lo que escribes en los formularios solo se usa para armar el mensaje de WhatsApp que tú envías. ${A.ga4Id ? "Google Analytics usa cookies para medir visitas y clics; puedes bloquearlas desde tu navegador. No usamos cookies de publicidad." : "No usamos cookies de seguimiento ni de publicidad."}</p>

<h2>4. Servicios de terceros</h2>
<ul>
<li><b>WhatsApp (Meta):</b> para conversar contigo.</li>
<li><b>Cloudflare:</b> aloja el sitio y mide las visitas.</li>
${clickTool() ? `<li><b>${clickTool()}:</b> mide los clics en los botones de WhatsApp.</li>` : ""}
<li><b>Google Fonts:</b> carga las tipografías de las páginas; Google recibe tu dirección IP al pedirlas.</li>
<li><b>Brevo y plataforma de pagos:</b> solo cuando se activen el boletín por correo y el cobro del Club.</li>
</ul>
<p>No vendemos ni cedemos tus datos a terceros para fines comerciales.</p>

<h2>5. Cuánto tiempo los guardamos</h2>
<p>Conservamos tus mensajes mientras sea necesario para atenderte y para cumplir obligaciones legales y tributarias. Tu correo se mantiene hasta que te des de baja.</p>

<h2>6. Tus derechos</h2>
<p>Puedes pedirnos acceder a tus datos, corregirlos, eliminarlos u oponerte a que los usemos (según la Ley 19.628). También puedes pedir en cualquier momento que dejemos de enviarte novedades. Escríbenos por WhatsApp y lo hacemos.</p>

<h2>7. Cambios a esta política</h2>
<p>Actualizaremos esta política cuando entre en vigencia la nueva ley de protección de datos personales (Ley 21.719) o si cambia la forma en que usamos tus datos. La fecha de arriba indica la última revisión.</p>
<p>${waBtn("Escríbenos por WhatsApp", "Hola Mundonin, quiero hacer una consulta sobre mis datos personales.")}</p>`)}`
  });

  add({
    path: "/cambios-y-devoluciones/", crumbs: [{ name: "Cambios y devoluciones" }],
    title: "Cambios y devoluciones | Mundonin",
    desc: "Cambios y devoluciones en Mundonin: garantía legal por fallas, derecho a retracto de 10 días en compras a distancia y cómo pedirlos por WhatsApp.",
    body: `${viewhead("Cambios y devoluciones", "Queremos que compres con tranquilidad. Esto es lo que puedes pedir y cómo hacerlo.", [{ name: "Cambios y devoluciones" }])}
${legalWrap(`<h2>Si el producto tiene una falla</h2>
<p>La Ley del Consumidor (Ley 19.496) te da garantía legal: si un producto nuevo llega con una falla o no sirve para lo que debía, dentro de los 3 meses desde que lo recibes puedes pedir su reparación gratuita, un cambio o la devolución del dinero. No cubre daños por mal uso.</p>
<ul>
<li>Escríbenos por WhatsApp contando qué pasó y enviando una foto.</li>
<li>Ten a mano tu boleta o comprobante de compra.</li>
<li>Guarda el producto con su empaque, si lo conservas.</li>
</ul>

<h2>Si compraste a distancia: derecho a retracto</h2>
<p>Si compraste por internet o por WhatsApp, sin ver el producto en persona, puedes arrepentirte dentro de 10 días desde que lo recibes. Para eso el producto debe estar sin uso, completo y en su empaque original. Te devolvemos el dinero y coordinamos contigo cómo devolver el producto. El derecho de retracto tiene excepciones legales, por ejemplo los productos hechos a pedido o personalizados.</p>

<h2>Compras hechas en el local</h2>
<p>Los cambios por gusto, cuando el producto no tiene falla, dependen de cada caso. Escríbenos o pasa por el local y lo conversamos.</p>

<h2>Cómo pedirlo</h2>
<p>Por WhatsApp, indicando qué compraste, cuándo y qué necesitas. Te respondemos en los horarios de atención: ${esc(SITE.hoursText)}.</p>
<p>${waBtn("Pedir un cambio o devolución", "Hola Mundonin, quiero hacer una consulta sobre un cambio o devolución.")}</p>
<p class="note">Este resumen explica tus derechos de forma simple y no reemplaza el texto de la ley.</p>`)}`
  });

  add({
    path: "/compras-a-distancia/", crumbs: [{ name: "Compras a distancia" }],
    title: "Compras a distancia, envíos y pagos | Mundonin",
    desc: "Cómo comprar a distancia en Mundonin: consulta por WhatsApp, confirmación de disponibilidad, envíos según tu comuna, medios de pago y retiro en la Feria Modelo de Ovalle.",
    body: `${viewhead("Compras a distancia, envíos y pagos", "Cómo comprar en Mundonin sin ir al local.", [{ name: "Compras a distancia" }])}
${legalWrap(`<h2>Cómo comprar</h2>
<ul>
<li><b>1. Escríbenos por WhatsApp.</b> Cuéntanos qué producto te interesa o qué buscas, la edad y tu presupuesto.</li>
<li><b>2. Confirmamos disponibilidad.</b> De cada producto tenemos pocas unidades y muchos no se reponen, por eso siempre confirmamos que siga disponible antes de cerrar.</li>
<li><b>3. Acordamos pago y entrega.</b> Te decimos los medios de pago y si el producto va por envío o lo retiras en el local.</li>
<li><b>4. Pagas y recibes.</b> Conserva tu comprobante de compra.</li>
</ul>

<h2>Precios</h2>
<p>Los precios se informan en pesos chilenos (CLP). Te confirmamos el valor final por WhatsApp antes de que pagues.</p>

<h2>Envíos</h2>
<p>Escríbenos con tu comuna y te confirmamos si llegamos a tu zona, las opciones disponibles, el costo y el plazo, siempre antes de que pagues.</p>

<h2>Retiro en el local</h2>
<p>Puedes retirar tu compra en la ${esc(SITE.streetAddress)}, ${esc(SITE.city)}. Atendemos ${esc(SITE.hoursText)}. <a href="/como-llegar/">Ver cómo llegar</a>.</p>

<h2>Medios de pago</h2>
<p>Te informamos los medios de pago disponibles por WhatsApp, al coordinar tu compra.</p>

<h2>Si quieres cambiar o devolver</h2>
<p>Revisa <a href="/cambios-y-devoluciones/">cambios y devoluciones</a>: ahí explicamos la garantía legal y el derecho a retracto de 10 días en compras a distancia.</p>

<h2>Quién vende</h2>
<p>Mundonin, ${esc(SITE.streetAddress)}, ${esc(SITE.city)}, ${esc(SITE.region)}. WhatsApp y teléfono: <a href="tel:${SITE.phoneTel}">${esc(SITE.phoneDisplay)}</a>.</p>
<p>${waBtn("Consultar por un producto")}</p>`)}`
  });

  /* 404 */
  add({
    path: "/404.html", noindex: true,
    title: "Página no encontrada | Mundonin",
    desc: "La página que buscas no existe. Vuelve al inicio de Mundonin.",
    body: `${viewhead("Ups, esta página no existe", "Puede que el enlace haya cambiado.")}
<section><div class="wrap"><p><a class="btn" href="/">Volver al inicio</a> <a class="btn alt" href="/catalogo/">Ver el catálogo</a></p></div></section>`
  }, { noSitemap: true, file: "404.html" });

  return out;
}
