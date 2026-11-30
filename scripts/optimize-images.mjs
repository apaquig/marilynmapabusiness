// Convierte las imágenes pesadas de public/images a WebP (más livianas) y las redimensiona.
// Uso: node scripts/optimize-images.mjs
// Los originales no se tocan aquí; las referencias del sitio deben apuntar al .webp.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('public/images');
const MIN_BYTES = 50 * 1024; // no tocar imágenes ya livianas
const QUALITY = 78;

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (/\.(png|jpe?g)$/i.test(name)) out.push(p);
  }
  return out;
}

let before = 0;
let after = 0;
for (const file of walk(root)) {
  const size = fs.statSync(file).size;
  if (size < MIN_BYTES) continue;
  const out = file.replace(/\.(png|jpe?g)$/i, '.webp');
  const maxWidth = file.includes(`${path.sep}lp${path.sep}`) ? 1400 : 1200;
  await sharp(file)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toFile(out);
  const newSize = fs.statSync(out).size;
  before += size;
  after += newSize;
  console.log(`${path.relative('public', file)}  ${Math.round(size / 1024)} KB -> ${Math.round(newSize / 1024)} KB`);
}
console.log(`\nTotal: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
