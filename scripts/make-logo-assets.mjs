/**
 * Builds web logo assets from the official artwork in public/downloads/:
 *   gcl_logo_crest.jpg → transparent crest PNGs + favicons
 *
 * Only the OUTER white background is removed (flood fill from the edges), so
 * the white field inside the shield is kept. Edges are feathered.
 * Usage: node scripts/make-logo-assets.mjs
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "public/downloads/gcl_logo_crest.jpg";
const HARD = 238; // min(r,g,b) above this = background white
const SOFT = 200; // between SOFT and HARD = anti-aliased edge (partial alpha)

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const px = (x, y) => (y * w + x) * 3;
const light = (i) => Math.min(data[i], data[i + 1], data[i + 2]);

// Flood fill from every border pixel through near-white pixels
const bg = new Uint8Array(w * h);
const stack = [];
for (let x = 0; x < w; x++) stack.push([x, 0], [x, h - 1]);
for (let y = 0; y < h; y++) stack.push([0, y], [w - 1, y]);
while (stack.length) {
  const [x, y] = stack.pop();
  if (x < 0 || y < 0 || x >= w || y >= h) continue;
  const k = y * w + x;
  if (bg[k] || light(px(x, y)) < HARD) continue;
  bg[k] = 1;
  stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
}

// RGBA with feathered edges next to removed background
const out = Buffer.alloc(w * h * 4);
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const k = y * w + x;
    const i = k * 3;
    const o = k * 4;
    out[o] = data[i];
    out[o + 1] = data[i + 1];
    out[o + 2] = data[i + 2];
    let a = 255;
    if (bg[k]) a = 0;
    else {
      const nearBg =
        (x > 0 && bg[k - 1]) || (x < w - 1 && bg[k + 1]) || (y > 0 && bg[k - w]) || (y < h - 1 && bg[k + w]);
      const l = light(i);
      if (nearBg && l > SOFT) a = Math.round(255 * (1 - (l - SOFT) / (HARD - SOFT + 17)));
    }
    out[o + 3] = Math.max(0, Math.min(255, a));
  }
}

mkdirSync("public/brand", { recursive: true });
const base = sharp(out, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 });
const trimmed = await base.png().toBuffer();

await sharp(trimmed).resize({ height: 512 }).png({ compressionLevel: 9 }).toFile("public/brand/gcl-crest.png");
await sharp(trimmed).resize({ height: 160 }).png({ compressionLevel: 9 }).toFile("public/brand/gcl-crest-160.png");

// Favicons: crest centred on a square transparent canvas
const square = async (size, file, pad = 0.06) => {
  const inner = Math.round(size * (1 - pad * 2));
  const crest = await sharp(trimmed).resize({ width: inner, height: inner, fit: "inside" }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: crest, gravity: "center" }])
    .png()
    .toFile(file);
};
await square(512, "src/app/icon.png");
// Apple touch icon needs an opaque background
const appleCrest = await sharp(trimmed).resize({ width: 150, height: 150, fit: "inside" }).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: { r: 247, g: 245, b: 239, alpha: 1 } } })
  .composite([{ input: appleCrest, gravity: "center" }])
  .png()
  .toFile("src/app/apple-icon.png");

console.log(`crest ${w}x${h}: background pixels removed = ${bg.reduce((a, b) => a + b, 0)}`);
