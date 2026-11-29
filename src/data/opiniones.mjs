/* Opiniones publicadas en /opiniones/ y en la portada.

   Cómo publicar una opinión:
   1. La persona la envía por WhatsApp desde la página (el mensaje trae sus datos y su permiso).
   2. Revísala: debe ser real, sin insultos ni datos de contacto, y con el permiso de quien la escribió.
   3. Copia la plantilla de abajo, completa los datos y agrégala a la lista OPINIONES.
   4. Ejecuta  node build.mjs  y sube los cambios.

   Campos:
   - nombre:   como quiere aparecer la persona (por ejemplo "María P.").
   - tipo:     "cliente"  si compró en Mundonin (se muestra "Compró en Mundonin")
               "conocido" si conoce la familia o la página pero no ha comprado (se muestra "Conoce Mundonin")
               Usa "cliente" solo cuando estés segura de que compró.
   - estrellas: 1 a 5.
   - texto:    la opinión, tal como la escribió (se puede recortar, sin cambiar el sentido).
   - fecha:    "AAAA-MM-DD".
   - red y perfil (opcionales): "instagram", "facebook" o "tiktok", y el enlace público a su perfil.
               Solo se aceptan enlaces https de esas tres redes.

   Plantilla:
   { nombre: "María P.", tipo: "cliente", estrellas: 5, texto: "Muy buena atención y el peluche llegó perfecto.",
     fecha: "2026-12-05", red: "instagram", perfil: "https://www.instagram.com/usuario" },
*/
export const OPINIONES = [
];
