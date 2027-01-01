// Run once from your project folder:  npm i -D sharp   then   node compress-images.mjs
// Shrinks big photos in place (same names). Originals are copied to ./image-backup
import sharp from "sharp";
import { copyFile, mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

let before = 0, after = 0;

async function walk(dir) {
  for (const item of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) await walk(file);
    else if (/\.(jpe?g|png|webp)$/i.test(item.name)) await shrink(file);
  }
}

async function shrink(file) {
  const { size } = await stat(file);
  if (size < 150 * 1024) return;

  const wide = /dainese2|agv1|banner|hero|snmbw/i.test(path.basename(file));
  const image = sharp(await readFile(file)).rotate().resize({ width: wide ? 1600 : 1000, withoutEnlargement: true });
  const ext = path.extname(file).toLowerCase();
  const output = await (ext === ".png"
    ? image.png({ palette: true, quality: 80 })
    : ext === ".webp"
      ? image.webp({ quality: 78 })
      : image.jpeg({ quality: 78, mozjpeg: true })
  ).toBuffer();
  if (output.length >= size) return;

  const backup = path.join("image-backup", file);
  await mkdir(path.dirname(backup), { recursive: true });
  await copyFile(file, backup);
  await writeFile(file, output);
  before += size;
  after += output.length;
  console.log(`${file}: ${(size / 1024) | 0} KB -> ${(output.length / 1024) | 0} KB`);
}

await walk("src/assets");
await walk("public/images");
console.log(`Saved ${((before - after) / 1048576).toFixed(1)} MB`);
