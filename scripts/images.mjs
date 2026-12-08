// Prepares client photos for the homepage: crop + WebP (sharp from node_modules). Run: node scripts/images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd(), "..");
const src = (f) => path.join(root, "design/build", f);
const out = path.resolve(process.cwd(), "public/img");
fs.mkdirSync(out, { recursive: true });

// Portrait crops (fractions of the source): left, top, width; height = width * 1.25 (4:5).
const portraits = {
  "team/stom.estetyczna9.jpg": ["p-derejko-ya", 0.2, 0.03, 0.6],
  "team/stom.estetyczna10.jpg": ["p-derejko-n", 0.2, 0.03, 0.6],
  "team/stom.estetyczna11.jpg": ["p-studenna", 0.12, 0.0, 0.76],
  "team/stom.estetyczna12.jpg": ["p-teklishyn", 0.07, 0.02, 0.86],
  "team/stom.estetyczna13.jpg": ["p-luchkova", 0.2, 0.03, 0.6],
  "team/stom.estetyczna14.jpg": ["p-husynin", 0.07, 0.02, 0.86],
  "team/stom.estetyczna15.jpg": ["p-romaniv", 0.2, 0.03, 0.6],
  "team/stom.estetyczna18.jpg": ["p-shmyhel", 0.2, 0.03, 0.6],
};

async function crop(file, l, t, w, h, name, widths, opts = {}) {
  const img = sharp(src(file));
  const m = await img.metadata();
  const box = { left: Math.round(l * m.width), top: Math.round(t * m.height), width: Math.round(w * m.width), height: Math.round(h * m.width) };
  box.height = Math.min(box.height, m.height - box.top);
  for (const width of widths) {
    // Small sources (400 px) keep the size label of the set; they are never upscaled.
    let p = sharp(src(file)).extract(box).resize({ width: Math.min(width, box.width) });
    if (opts.sat) p = p.modulate({ saturation: opts.sat });
    await p.webp({ quality: opts.q ?? 76 }).toFile(path.join(out, `${name}-${width}.webp`));
    const meta = await sharp(path.join(out, `${name}-${width}.webp`)).metadata();
    console.log(`${name}-${width}.webp`, meta.width, meta.height);
  }
}

for (const [file, [name, l, t, w]] of Object.entries(portraits)) {
  await crop(file, l, t, w, w * 1.25, name, [240, 400, 560], { sat: 0.88, q: 74 });
}
// Hero: facade, full portrait frame (2:3) and a 4:3 strip for phones.
await crop("img/gab26.jpg", 0, 0, 1, 1.5, "hero-house", [480, 667], { q: 72 });
await crop("img/gab26.jpg", 0, 0.12, 1, 0.75, "hero-house-strip", [400, 667], { q: 72 });
// Children's room: centre of the panorama, 4:3.
await crop("img/gab10.jpg", 0.24, 0, 0.5, 0.375, "kids-room", [480, 800], { q: 74 });
// CT interface.
await crop("img/X10_face-to-face.jpg", 0, 0, 1, 401 / 602, "ct-planmeca", [600], { q: 76 });
// Programme poster.
await crop("img/z&z.jpg", 0, 0, 1, 1, "zub-za-zub", [440], { q: 80 });
// Entrance and hall.
await crop("img/gab33.jpg", 0, 0, 1, 1.25, "hall", [480, 667], { q: 72 });
// Logo: the mark with the name and «Родинна стоматологія · 1989» for the header; the full logo for the footer.
const logo = path.join(root, "veon/research/1b/site/logo.png");
await sharp(logo).extract({ left: 0, top: 0, width: 1983, height: 650 }).resize({ height: 112 }).webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(out, "../logo.webp"));
await sharp(logo).resize({ width: 360 }).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(out, "../logo-full.webp"));
for (const f of ["logo.webp", "logo-full.webp"]) { const m = await sharp(path.join(out, "..", f)).metadata(); console.log(f, m.width, m.height); }
// Favicon: the tooth with the leaf.
await sharp(logo).extract({ left: 0, top: 0, width: 400, height: 650 }).resize({ width: 64, height: 64, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(out, "../favicon.png"));
