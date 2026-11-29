/* Configuración del sitio. Después de cambiar algo aquí, ejecuta:  node build.mjs  */
export const SITE = {
  url: "https://mundonin.cl",
  name: "Mundonin",
  locale: "es_CL",

  /* Catálogo en otra plataforma. Vacío = "catálogo pendiente".
     Al pegar el enlace, aparecen los botones "Ver catálogo" en todo el sitio. */
  catalogUrl: "",

  /* Contacto y local (también se usa en los datos estructurados para Google) */
  waNumber: "56952890171",
  phoneDisplay: "+56 9 5289 0171",
  phoneTel: "+56952890171",
  streetAddress: "Feria Modelo de Ovalle, pasillo naranja, local 45",
  city: "Ovalle",
  region: "Región de Coquimbo",
  hoursText: "lunes, miércoles, viernes y sábado, de 9:30 a 17:00",
  hoursShort: "Lun, mié, vie y sáb de 9:30 a 17:00",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Feria+Modelo+de+Ovalle",

  /* Cloudflare Web Analytics: si activas la analítica con un clic en el proyecto de Pages, déjalo vacío.
     Si prefieres instalarla a mano, pega aquí el token del sitio. */
  cfAnalyticsToken: "",

  /* Medición de clics a WhatsApp: elige UNA herramienta y deja vacías las demás.
     Recomendada: Umami Cloud (gratis, sin cookies). Pega el "Website ID".
       umamiWebsiteId: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
       plausibleDomain: "mundonin.cl"   (Plausible, de pago)
       ga4Id: "G-XXXXXXXXXX"            (Google Analytics; usa cookies) */
  analytics: { umamiWebsiteId: "", plausibleDomain: "", ga4Id: "" },

  /* WhatsApp que recibe las opiniones de clientes (distinto del de atención). Formato: 56 + número sin espacios. */
  opinionesWaNumber: "56982202015",

  /* Enlace para dejar reseñas en Google (cuando el perfil de negocio esté verificado).
     En Google Business Profile: "Pedir reseñas" > copia el enlace. Vacío = no se muestra el botón. */
  googleReviewUrl: "",

  /* Suscripciones (opcionales) */
  brevoFormUrl: "",      // enlace del formulario de Brevo
  waChannelUrl: "",      // enlace al canal de WhatsApp

  /* Club */
  clubPrice: 4990,
  clubPayUrl: "",        // enlace de cobro (Mercado Pago o Flow)
  clubCancelUrl: "",     // enlace para darse de baja

  cats: ["Peluches","Animales","Juegos de mesa","Autos y carritos","Muñecas","Mochilas","Librería"]
};
