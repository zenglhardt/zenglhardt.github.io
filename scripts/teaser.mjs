// Makes a publication teaser that fits the site's 16:10 figure frame.
//
//   npm run teaser -- <image> <citation-key> [--photo] [--crop left,top,width,height]
//
// Diagrams (the default): flattens transparency onto white, trims the white
// margins and any thin box drawn around the figure, then centres it on a white
// 16:10 canvas with an even margin, so every figure sits in the frame the same way.
// --photo: fills the whole 16:10 frame instead, cropping the edges (for photos).
// --crop: cuts out part of the source first, in source pixels (e.g. one panel of a figure).
//
// Writes src/assets/teasers/<key>.png (diagrams) or .jpg (photos) and removes the
// key's teaser in any other format, since the site picks teasers up by key.
import sharp from 'sharp';
import { readdir, unlink } from 'node:fs/promises';
import path from 'node:path';

const W = 1200; // 16:10, enough for the 340px phone preview on a 3x screen
const H = 750;
const MARGIN = 0.06; // white space around a diagram, as a share of the frame

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const [, value] = args.splice(i, 2);
  return value ?? true;
};
const photo = args.includes('--photo') && args.splice(args.indexOf('--photo'), 1);
const crop = flag('--crop');
const [input, key] = args;
if (!input || !key || !/^[a-z0-9][a-z0-9-]*$/.test(key)) {
  console.error('usage: npm run teaser -- <image> <citation-key> [--photo] [--crop left,top,width,height]');
  process.exit(1);
}

let img = sharp(input).flatten({ background: '#ffffff' });
if (crop) {
  const [left, top, width, height] = String(crop).split(',').map(Number);
  img = sharp(await img.extract({ left, top, width, height }).toBuffer());
}

// Never enlarge: a small source makes a smaller (still 16:10) teaser instead of a blurry one.
let out;
if (photo) {
  const m = await sharp(await img.toBuffer()).metadata();
  const s = Math.min(1, m.width / W, m.height / H);
  out = img.resize(Math.round(W * s), Math.round(H * s), { fit: 'cover', position: 'attention' }).jpeg({ quality: 88, mozjpeg: true });
} else {
  // Trim repeatedly: white margin, then a drawn border, then the white inside it.
  let buf = await img.png().toBuffer();
  for (let i = 0; i < 4; i++) {
    const before = (await sharp(buf).metadata()).width;
    try {
      buf = await sharp(buf).trim({ threshold: 40 }).toBuffer();
    } catch {
      break; // nothing left to trim
    }
    const meta = await sharp(buf).metadata();
    if (meta.width === before) break;
  }
  const m = await sharp(buf).metadata();
  const s = Math.min(1, Math.max(m.width / (W * (1 - 2 * MARGIN)), m.height / (H * (1 - 2 * MARGIN))));
  const [w, h] = [Math.round(W * s), Math.round(H * s)];
  const fitted = await sharp(buf).resize({ width: Math.round(w * (1 - 2 * MARGIN)), height: Math.round(h * (1 - 2 * MARGIN)), fit: 'inside' }).toBuffer();
  out = sharp({ create: { width: w, height: h, channels: 3, background: '#ffffff' } })
    .composite([{ input: fitted, gravity: 'center' }])
    .png({ compressionLevel: 9, palette: false });
}

const dir = 'src/assets/teasers';
const ext = photo ? '.jpg' : '.png';
for (const f of await readdir(dir)) {
  if (path.parse(f).name === key && path.extname(f) !== ext) await unlink(path.join(dir, f));
}
await out.toFile(path.join(dir, key + ext));
console.log(`wrote ${dir}/${key}${ext}`);
