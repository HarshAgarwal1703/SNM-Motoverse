const fs = require("fs");
const path = require("path");
const convert = require("heic-convert");
const sharp = require("sharp");

const folder = process.argv[2];
const backup = process.argv[3];

(async () => {
  fs.mkdirSync(backup, { recursive: true });
  let done = 0, failed = 0;
  for (const name of fs.readdirSync(folder)) {
    if (!/\.(jpe?g|heic)$/i.test(name)) continue;
    const file = path.join(folder, name);
    try {
      const data = fs.readFileSync(file);
      // real HEIC files have "ftyp" + a HEIC brand at byte 4
      if (!/^ftyp(heic|heix|mif1|msf1)/.test(data.toString("latin1", 4, 12))) continue;
      fs.copyFileSync(file, path.join(backup, name));
      const jpg = await convert({ buffer: data, format: "JPEG", quality: 0.92 });
      const small = await sharp(Buffer.from(jpg))
        .resize({ width: 1400, height: 1800, fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 82 })
        .toBuffer();
      const target = file.replace(/\.heic$/i, ".jpg");
      fs.writeFileSync(target, small);
      if (target !== file) fs.unlinkSync(file);
      done++;
      console.log("converted", name);
    } catch (e) {
      failed++;
      console.log("FAILED", name, e.message);
    }
  }
  console.log(`Done: ${done} converted, ${failed} failed`);
})();
