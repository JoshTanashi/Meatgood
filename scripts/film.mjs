// Brand film -> stop-and-go video (one MP4 per screen size), stills and hero image. Needs ffmpeg on PATH.
// Run `npm run film` after replacing anything in assets/film/, then commit public/film and src/data/film.json.
//
// The homepage plays one brand's part of the film when you reach that brand, then holds.
// Keyframes sit exactly on the clip boundaries so jumping to a brand is instant.
// Budget: the phone video must stay under 2.5 MB (HOMEPAGE.md section 5).
import { execFileSync } from 'node:child_process';
import { mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

const SRC = 'assets/film';
const OUT = 'public/film';
const SETS = { desktop: { size: 960, crf: 28 }, mobile: { size: 540, crf: 29 } };
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

const tmp = join(tmpdir(), 'mg-film');
await mkdir(tmp, { recursive: true });
const clips = (await readdir(join(SRC, 'clips'))).filter((f) => f.endsWith('.mp4')).sort();
await writeFile(join(tmp, 'list.txt'), clips.map((c) => `file '${join(process.cwd(), SRC, 'clips', c)}'`).join('\n'));
// Re-encode while joining so every clip shares one timing.
ff(['-f', 'concat', '-safe', '0', '-i', join(tmp, 'list.txt'), '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-r', '24', join(tmp, 'film.mp4')]);

// Clip boundaries (seconds) become segment edges and forced keyframes.
const probe = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const bounds = [0];
for (const c of clips) bounds.push(+(bounds.at(-1) + probe(join(SRC, 'clips', c))).toFixed(3));
const meta = { clips: bounds };
await mkdir(OUT, { recursive: true });
for (const [name, { size, crf }] of Object.entries(SETS)) {
  const file = join(OUT, `meal-${size}.mp4`);
  ff(['-i', join(tmp, 'film.mp4'), '-vf', `scale=${size}:${size}:flags=lanczos`, '-an', '-c:v', 'libx264', '-profile:v', 'high',
    '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', String(crf), '-g', '48', '-force_key_frames', bounds.slice(0, -1).join(','),
    '-movflags', '+faststart', file]);
  // VP9 copy for browsers without H.264 (open-source Chromium builds); Safari uses the MP4.
  const webm = join(OUT, `meal-${size}.webm`);
  ff(['-i', join(tmp, 'film.mp4'), '-vf', `scale=${size}:${size}:flags=lanczos`, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', String(crf + 12),
    '-g', '48', '-force_key_frames', bounds.slice(0, -1).join(','), '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', webm]);
  meta[name] = { mp4: `/film/meal-${size}.mp4`, webm: `/film/meal-${size}.webm`, size };
  const mb = async (f) => ((await stat(f)).size / 1048576).toFixed(2);
  console.log(`${name}: mp4 ${await mb(file)} MB, webm ${await mb(webm)} MB`);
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
