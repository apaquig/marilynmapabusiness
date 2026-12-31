// Ciudades cuyas páginas /service-areas/<ciudad>/<servicio>/ se indexan por sí solas.
// Newark es la oficina física y tiene contenido propio. Las demás ciudades comparten
// ~90 % del texto con la página del servicio, así que su canonical apunta a ese servicio
// (/servicios/<servicio>/ o /en/services/<servicio>/) y salen del sitemap.
// Para volver a indexar una ciudad, añade su slug aquí y reescribe su contenido.
export const SELF_CANONICAL_CITIES = ['newark'];

export const isSelfCanonicalCity = (citySlug: string): boolean =>
  SELF_CANONICAL_CITIES.includes(citySlug);
