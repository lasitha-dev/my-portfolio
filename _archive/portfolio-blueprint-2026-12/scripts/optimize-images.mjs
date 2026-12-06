// Usage: node scripts/optimize-images.mjs <folder with source PNGs>
import sharp from "sharp";
import { join } from "node:path";
const src = process.argv[2];
if (!src) throw new Error("Pass the folder that holds the source images.");
const out = (n) => new URL(`../public/images/${n}`, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1").replace(/%20/g, " ");
// Portrait source is 232x181, so it is cropped, upscaled once with Lanczos and shown small.
await sharp(join(src, "A.L.M._Athulathmudali.png")).extract({ left: 44, top: 14, width: 132, height: 165 }).resize(528, 660, { kernel: "lanczos3" }).flatten({ background: "#0B1418" }).webp({ quality: 84 }).toFile(out("portrait.webp"));
for (const [f, n] of [["AI_Smart_Diagnosis.png", "adrs-diagnosis"], ["09_National_Map_Legend_Disease_Selector_Geographic_Controls.png", "adrs-map"]])
  for (const w of [640, 1400]) await sharp(join(src, f)).resize(w).webp({ quality: 80 }).toFile(out(`${n}-${w}.webp`));
console.log("done");
