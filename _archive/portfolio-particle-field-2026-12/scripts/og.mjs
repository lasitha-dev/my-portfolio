// Renders public/og.png from the district map.
import sharp from "sharp";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../data/sri-lanka.ts", import.meta.url), "utf8");
const districts = JSON.parse(src.match(/District\[\] = (\[.*\]);/)[1]);
const path = (d) => d.rings.map((r) => "M" + r.map((p) => p.join(" ")).join("L") + "Z").join("");
const map = districts.map((d) => `<path d="${path(d)}" fill="${d.name === "Kandy" ? "#f2a93b" : "#132831"}" stroke="#3fb8af" stroke-width="1.6"/>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0b1418"/><g transform="translate(830 45) scale(.76)">${map}</g><g font-family="Arial, sans-serif" fill="#ece6da"><text x="70" y="250" font-size="72" font-weight="700">Lasitha</text><text x="70" y="332" font-size="72" font-weight="700">Athulathmudali</text><text x="72" y="400" font-size="32" fill="#f2a93b">Full-stack engineer, data &amp; AI</text><text x="72" y="452" font-size="27" fill="#a5b0b0">Systems that turn field data into decisions.</text></g></svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(new URL("../public/og.png", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1").replace(/%20/g, " "));
