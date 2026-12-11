import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

await mkdir('public/media', { recursive: true });
const images = [
  ['gautham2.jpeg', 'portrait', 900],
  ['project1.png', 'pure-harvest', 1200],
  ['Project2.png', 'department-fest', 1200],
  ['project3.png', 'microorganism', 1200],
  ['project4.png', 'steth-ai', 1200],
];
for (const [source, name, width] of images) {
  await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 85 }).toFile(`public/media/${name}.webp`);
}
const portrait = await sharp('gautham2.jpeg').resize(300, 400, { fit: 'cover' }).png().toBuffer();
const artwork = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f8fafc"/><circle cx="1160" cy="40" r="400" fill="#eef2ff"/>
  <text x="70" y="105" font-family="Arial,sans-serif" font-size="52" font-weight="700" fill="#0f172a">gk<tspan fill="#4f46e5">.</tspan></text>
  <text x="70" y="195" font-family="Arial,sans-serif" font-size="21" fill="#64748b" letter-spacing="2">GAUTHAM KRISHNA R.</text>
  <text x="70" y="283" font-family="Arial,sans-serif" font-size="55" font-weight="700" fill="#0f172a">Building intelligent</text>
  <text x="70" y="354" font-family="Arial,sans-serif" font-size="55" font-weight="700" fill="#4f46e5">digital experiences.</text>
  <text x="70" y="424" font-family="Arial,sans-serif" font-size="22" fill="#475569">Python · AI &amp; ML · Full-Stack Development</text>
  <text x="70" y="555" font-family="Arial,sans-serif" font-size="20" fill="#64748b">minionxy.github.io/portfolio</text>
  <rect x="800" y="95" width="330" height="440" rx="22" fill="#fff" stroke="#e2e8f0"/>
  <clipPath id="portrait"><rect x="815" y="110" width="300" height="400" rx="12"/></clipPath>
  <image x="815" y="110" width="300" height="400" clip-path="url(#portrait)" xlink:href="data:image/png;base64,${portrait.toString('base64')}"/>
</svg>`;
await sharp(Buffer.from(artwork)).png().toFile('public/social-preview.png');
console.log('Prepared original project images, portrait, and social preview.');
