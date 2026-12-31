import fs from 'node:fs';
import path from 'node:path';

/**
 * Atributos para fotos de tarjeta (16:9, unos 300 a 380 px de ancho).
 * Si existe la versión pequeña "<nombre>-720w.webp", el celular la usa en lugar de la grande.
 * Para crearla: node scripts/card-images.mjs
 */
export function cardImage(src: string) {
  const small = src.replace(/\.webp$/, '-720w.webp');
  const hasSmall = small !== src && fs.existsSync(path.join(process.cwd(), 'public', small));
  return {
    src,
    width: 640,
    height: 360,
    ...(hasSmall ? { srcset: `${small} 720w, ${src} 1200w`, sizes: '(max-width: 700px) 92vw, 340px' } : {}),
  };
}
