// Turns the source photos in /assets into WebP sets in /public/images.
// Run with `npm run images` whenever a source photo is added or replaced,
// then commit the output. Each entry: [source file, output name, widths].
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const SRC = 'assets';
const OUT = 'public/images';

const SETS = [
  ['WhatsApp 3.jpeg', 'cheddar-slices', [480, 960]],
  ['WhatsApp 4.jpeg', 'cheese-spread', [480, 960]],
  ['WhatsApp 2.jpeg', 'sauce-5l', [480, 960]],
  ['WhatsApp sauce.jpeg', 'master-sauces-range', [640, 1280]],
  ['WhatsApp 1.jpeg', 'master-sauces-banner', [640, 1170]],
  ['BCO.5393fd9b-486f-4939-9733-4c3b13b83818.png', 'mr-cheeze-sign', [480, 960]],
  ['bonsella_card-1024x180.png', 'bonsella-card', [512, 1024]],
  // AI-generated stand-ins (Higgsfield), unbranded food only. See PHOTOS-NEEDED.md.
  ['ai/hero-board.png', 'hero-board', [960, 1344]],
  ['ai/meat-good-russians.png', 'meat-good-russians', [480, 960]],
  ['ai/smokehouse.png', 'smokehouse', [640, 1200]],
  ['ai/polony-slicing.png', 'polony-slicing', [640, 1200]],
  ['ai/recipe-kota.png', 'recipe-kota', [480, 960]],
  ['ai/recipe-braai-burgers.png', 'recipe-braai-burgers', [480, 960]],
  ['ai/recipe-vienna-toastie.png', 'recipe-vienna-toastie', [480, 960]],
  ['ai/recipe-pap-russians.png', 'recipe-pap-russians', [480, 960]],
  ['ai/platter.png', 'platter', [480, 960]],
  ['ai/takeaway.png', 'takeaway', [480, 960]],
  ['ai/card-home.png', 'card-home', [480, 960]],
  ['ai/card-takeaway.png', 'card-takeaway', [480, 960]],
  ['ai/card-events.png', 'card-events', [480, 960]],
  ['ai/hero-mobile.png', 'hero-mobile', [540, 752]],
  ['ai/pick-meat.png', 'pick-meat', [360, 720]],
  ['ai/pick-cheese.png', 'pick-cheese', [360, 720]],
  ['ai/pick-sauce.png', 'pick-sauce', [360, 720]],
];

await mkdir(OUT, { recursive: true });
for (const [file, name, widths] of SETS) {
  for (const w of widths) {
    const info = await sharp(join(SRC, file))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 72, effort: 6 })
      .toFile(join(OUT, `${name}-${w}.webp`));
    console.log(`${name}-${w}.webp`, info.width + 'x' + info.height, Math.round(info.size / 1024) + 'KB');
  }
}

// Logo: keep as PNG (transparent, tiny) plus a WebP, and a square favicon.
await sharp(join(SRC, 'logomeatgood.png')).webp({ quality: 85 }).toFile(join(OUT, 'logo.webp'));
await sharp(join(SRC, 'logomeatgood.png')).png().toFile(join(OUT, 'logo.png'));
await sharp(join(SRC, 'logomeatgood.png'))
  .resize(180, 180, { fit: 'contain', background: { r: 251, g: 246, b: 238, alpha: 1 } })
  .png().toFile('public/apple-touch-icon.png');
await sharp(join(SRC, 'logomeatgood.png'))
  .resize(48, 48, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png().toFile('public/favicon.png');
// Open Graph share image: logo on cream, 1200x630.
const logo = await sharp(join(SRC, 'logomeatgood.png')).resize({ width: 560 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#FBF6EE' } })
  .composite([{ input: logo, gravity: 'center' }])
  .jpeg({ quality: 82 }).toFile(join(OUT, 'og-default.jpg'));
console.log('logo, favicon, og image done');
