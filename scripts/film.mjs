// Brand film -> scroll frames, stills and hero image. Needs ffmpeg on PATH.
// Run `npm run film` after replacing anything in assets/film/, then commit public/film and src/data/film.json.
//
// Budgets: the phone set must stay under 2.5 MB (HOMEPAGE.md section 5). The page crossfades
// neighbouring frames, so a low frame rate still scrubs smoothly.
import { execFileSync } from 'node:child_process';
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

const SRC = 'assets/film';
const OUT = 'public/film';
const SETS = { desktop: { size: 960, fps: 8, q: 60 }, mobile: { size: 540, fps: 5, q: 52 } };
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

const tmp = join(tmpdir(), 'mg-film');
await mkdir(tmp, { recursive: true });
const clips = (await readdir(join(SRC, 'clips'))).filter((f) => f.endsWith('.mp4')).sort();
await writeFile(join(tmp, 'list.txt'), clips.map((c) => `file '${join(process.cwd(), SRC, 'clips', c)}'`).join('\n'));
// Re-encode while joining so every clip shares one timing.
ff(['-f', 'concat', '-safe', '0', '-i', join(tmp, 'list.txt'), '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-r', '24', join(tmp, 'film.mp4')]);

const meta = {};
for (const [name, { size, fps, q }] of Object.entries(SETS)) {
  const dir = join(OUT, name);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  ff(['-i', join(tmp, 'film.mp4'), '-vf', `hqdn3d=2:2:3:3,fps=${fps},scale=${size}:${size}:flags=lanczos`,
    '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', join(dir, 'f%03d.webp')]);
  const files = await readdir(dir);
  let bytes = 0;
  for (const f of files) bytes += (await stat(join(dir, f))).size;
  meta[name] = { count: files.length, size };
  console.log(`${name}: ${files.length} frames, ${(bytes / 1048576).toFixed(2)} MB`);
}

// Keyframe stills: Save-Data fallback, posters and share image.
await mkdir(join(OUT, 'stills'), { recursive: true });
const stills = (await readdir(join(SRC, 'stills'))).filter((f) => f.endsWith('.png')).sort();
for (const [i, f] of stills.entries()) {
  for (const w of [540, 960]) {
    await sharp(join(SRC, 'stills', f)).resize(w).webp({ quality: 62, effort: 6 }).toFile(join(OUT, 'stills', `k${i + 1}-${w}.webp`));
  }
}
meta.stills = stills.length;

// Hero: the polony and Russian keyframe (K2), and a 1200x630 share image from the finished meal (K7).
for (const w of [720, 1280]) {
  await sharp(join(SRC, 'stills', stills[1])).resize(w).webp({ quality: 66, effort: 6 }).toFile(`public/images/hero-meal-${w}.webp`);
}
const meal = await sharp(join(SRC, 'stills', stills[6])).resize(630, 630).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0E0B09' } })
  .composite([{ input: meal, left: 570, top: 0 }])
  .jpeg({ quality: 80 }).toFile('public/images/og-meal.jpg');

await writeFile('src/data/film.json', JSON.stringify(meta, null, 2) + '\n');
console.log('wrote src/data/film.json', meta);
