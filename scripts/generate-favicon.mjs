import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("src/app");
const svg = fs.readFileSync(path.join(root, "icon.svg"));

const svg16 = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
  <rect width="16" height="16" rx="3" fill="#0b2230"/>
  <polygon fill="#4fd2e8" points="8,1.6 13.4,4.7 13.4,11.3 8,14.4 2.6,11.3 2.6,4.7"/>
  <polygon fill="#0b2230" points="8,3.8 11.4,5.8 11.4,10.2 8,12.2 4.6,10.2 4.6,5.8"/>
  <polygon fill="#4fd2e8" points="8,5.6 9.9,6.7 9.9,9.3 8,10.4 6.1,9.3 6.1,6.7"/>
</svg>`);

function pngToIco(images) {
  const count = images.length;
  const headerSize = 6 + 16 * count;
  let offset = headerSize;
  const placed = images.map((img) => {
    const item = { ...img, offset };
    offset += img.buffer.length;
    return item;
  });
  const out = Buffer.alloc(offset);
  out.writeUInt16LE(0, 0);
  out.writeUInt16LE(1, 2);
  out.writeUInt16LE(count, 4);
  placed.forEach((img, i) => {
    const o = 6 + i * 16;
    out.writeUInt8(img.size >= 256 ? 0 : img.size, o);
    out.writeUInt8(img.size >= 256 ? 0 : img.size, o + 1);
    out.writeUInt8(0, o + 2);
    out.writeUInt8(0, o + 3);
    out.writeUInt16LE(1, o + 4);
    out.writeUInt16LE(32, o + 6);
    out.writeUInt32LE(img.buffer.length, o + 8);
    out.writeUInt32LE(img.offset, o + 12);
    img.buffer.copy(out, img.offset);
  });
  return out;
}

const img16 = await sharp(svg16).png().toBuffer();
const img32 = await sharp(svg, { density: 384 }).resize(32, 32).png().toBuffer();
const img48 = await sharp(svg, { density: 384 }).resize(48, 48).png().toBuffer();

fs.writeFileSync(path.join(root, "favicon.ico"), pngToIco([
  { size: 16, buffer: img16 },
  { size: 32, buffer: img32 },
  { size: 48, buffer: img48 },
]));

await sharp(svg, { density: 384 })
  .resize(180, 180)
  .flatten({ background: "#0b2230" })
  .png()
  .toFile(path.join(root, "apple-icon.png"));

console.log("Wrote src/app/favicon.ico and src/app/apple-icon.png");
