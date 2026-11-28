// Turns the original photographs in assets/ into web copies in public/ and writes
// content/photos.json (sizes + blur placeholders). Originals are never modified.
// Run: npm run images            (skips files that are already processed)
//      npm run images -- --force (re-process everything)
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const assets = path.join(root, "assets");
const force = process.argv.includes("--force");
const MAX = 2400; // long edge in px; next/image makes smaller sizes from this
const collections = JSON.parse(fs.readFileSync(path.join(root, "content/collections.json"), "utf8"));

async function processImage(src, outDir, name) {
  const out = path.join(outDir, name.replace(/\.(jpe?g|png)$/i, ".jpg"));
  fs.mkdirSync(outDir, { recursive: true });
  if (force || !fs.existsSync(out)) {
    await sharp(src).rotate().resize(MAX, MAX, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(out);
  }
  const meta = await sharp(out).metadata();
  const blur = await sharp(out).resize(16, 16, { fit: "inside" }).jpeg({ quality: 50 }).toBuffer();
  return { src: "/" + path.relative(path.join(root, "public"), out).split(path.sep).join("/"), width: meta.width, height: meta.height, blur: "data:image/jpeg;base64," + blur.toString("base64") };
}

const manifest = { collections: {}, portraits: {} };
for (const c of collections) {
  const dir = path.join(assets, c.folder);
  const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f) && !c.exclude.includes(f)).sort();
  if (!files.includes(c.cover)) throw new Error(`Cover ${c.cover} not found in ${c.folder}`);
  manifest.collections[c.slug] = [];
  for (const f of files) {
    const img = await processImage(path.join(dir, f), path.join(root, "public/photos", c.slug), f);
    manifest.collections[c.slug].push({ file: f, ...img });
  }
  console.log(`${c.slug}: ${files.length}`);
}

const portraitDir = path.join(assets, "02-photographer-portraits");
for (const f of fs.readdirSync(portraitDir).filter((f) => /\.jpe?g$/i.test(f)).sort()) {
  manifest.portraits[f] = await processImage(path.join(portraitDir, f), path.join(root, "public/photos/melvin"), f);
}
console.log(`portraits: ${Object.keys(manifest.portraits).length}`);

fs.writeFileSync(path.join(root, "content/photos.json"), JSON.stringify(manifest, null, 1));
console.log("wrote content/photos.json");
