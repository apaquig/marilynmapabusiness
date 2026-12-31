// Crea la versión de 720 px de las fotos usadas en tarjetas (servicios y proceso).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const data = fs.readFileSync('src/data/services.ts', 'utf8');
const images = new Set([...data.matchAll(/['"](\/images\/[^'"]+\.webp)['"]/g)].map((m) => m[1]));
for (const f of fs.readdirSync('public/images/process')) if (f.endsWith('.webp') && !f.endsWith('-720w.webp')) images.add(`/images/process/${f}`);

for (const src of images) {
  const input = path.join('public', src);
  const output = input.replace(/\.webp$/, '-720w.webp');
  if (!fs.existsSync(input) || fs.existsSync(output)) continue;
  // Recorte 16:9 centrado, igual que object-fit: cover
  await sharp(input).resize(720, 405, { fit: 'cover' }).webp({ quality: 76, effort: 6 }).toFile(output);
  console.log(output, fs.statSync(input).size, '->', fs.statSync(output).size);
}
