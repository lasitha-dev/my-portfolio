// Renders public/og.png: the name beside a simplified architecture.
import sharp from "sharp";
const K = { client: "#7fb2ff", service: "#4fd0b0", data: "#b9a0ff" };
const n = (x, y, t, k, mine) => `<g><rect x="${x}" y="${y}" width="150" height="58" fill="#2a2e2f" stroke="#40474a"/><rect x="${x}" y="${y}" width="8" height="58" fill="${K[k]}"/><text x="${x + 22}" y="${y + 36}" font-size="20" fill="#eceeed">${t}</text>${mine ? `<path d="M${x + 130} ${y}h20v20z" fill="#ffb000"/>` : ""}</g>`;
const ys = [70, 190, 310, 430];
const names = ["User", "Task", "Notify", "Reporting"];
const wires = ys.map((y) => `<path d="M760 279C800 279 800 ${y + 29} 840 ${y + 29}M990 ${y + 29}H1030" fill="none" stroke="#6f7a7d" stroke-width="2"/>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Arial, sans-serif"><rect width="1200" height="630" fill="#17191a"/><g font-weight="700"><text x="60" y="250" font-size="62" fill="#eceeed">Lasitha</text><text x="60" y="318" font-size="62" fill="#eceeed">Athulathmudali</text></g><text x="62" y="378" font-size="28" fill="#ffb000">Full-stack engineer, data &amp; AI</text><text x="62" y="424" font-size="24" fill="#aeb6b6">Architectures you can take apart.</text>${wires}${n(610, 250, "Gateway", "service", true)}${ys.map((y, i) => n(840, y, names[i], "service", i === 3)).join("")}${ys.map((y) => n(1030, y, "MongoDB", "data")).join("")}</svg>`;
await sharp(Buffer.from(svg)).png().toFile(new URL("../public/og.png", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1").replace(/%20/g, " "));
