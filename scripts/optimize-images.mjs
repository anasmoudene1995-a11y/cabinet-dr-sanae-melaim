/**
 * Optimisation ponctuelle des images (npm run images).
 * Sources haute définition : assets/source/  →  images publiées : assets/images/
 * Les fichiers générés sont commités ; le build ne les recalcule pas.
 * Si les dimensions du logo changent, mettre à jour LOGO dans scripts/build.mjs.
 */
import sharp from "sharp";
import { statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = (f) => join(ROOT, "assets/source", f);
const out = (f) => join(ROOT, "assets/images", f);
const kb = (f) => `${(statSync(f).size / 1024).toFixed(1)} Ko`;

const jobs = [
  {
    // Emblème du header/footer : affiché à 86 px de haut maximum → 2× pour les écrans haute densité.
    from: src("logo-emblem.png"),
    to: out("logo-emblem.webp"),
    run: (img) => img.resize({ height: 176 }).webp({ quality: 90, alphaQuality: 100, effort: 6 })
  },
  {
    // Image Open Graph (aperçu lors des partages) : PNG optimisé, format le plus compatible.
    from: src("logo-dr-melaim.png"),
    to: out("og-image.png"),
    run: (img) => img.png({ palette: true, quality: 90, compressionLevel: 9, effort: 10 })
  }
];

for (const job of jobs) {
  const info = await job.run(sharp(job.from)).toFile(job.to);
  console.log(`${job.to.replace(ROOT + "/", "")} : ${info.width}×${info.height}, ${kb(job.from)} → ${kb(job.to)}`);
}
