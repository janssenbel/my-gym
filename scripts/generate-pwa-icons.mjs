import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// Minimal CRC32 table for valid PNG chunk generation
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter type 0 (None)
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

// Signed distance to a rounded box centered at (cx, cy) with half-extents (hx, hy) and radius r
function sdRoundedBox(px, py, cx, cy, hx, hy, r) {
  const qx = Math.abs(px - cx) - hx + r;
  const qy = Math.abs(py - cy) - hy + r;
  const outDist = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inDist = Math.min(Math.max(qx, qy), 0);
  return outDist + inDist - r;
}

function renderBarbellIcon(size, isMaskable = false) {
  const rgba = Buffer.alloc(size * size * 4);
  const scale = isMaskable ? 0.82 : 0.92;
  const angle = (-35 * Math.PI) / 180;
  const cosA = Math.cos(-angle);
  const sinA = Math.sin(-angle);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Normalized coordinates in [-1, 1]
      const nx = ((x + 0.5) / size) * 2 - 1;
      const ny = ((y + 0.5) / size) * 2 - 1;

      // Background dark slate #0f172a with subtle inner radial vignette
      let r = 15;
      let g = 23;
      let b = 42;
      const distCenter = Math.hypot(nx, ny);
      if (distCenter < 0.95) {
        const boost = Math.max(0, 1 - distCenter) * 14;
        r = Math.min(255, Math.round(r + boost * 0.8));
        g = Math.min(255, Math.round(g + boost));
        b = Math.min(255, Math.round(b + boost * 1.4));
      }

      // Rotate coordinates into barbell frame
      const ux = (nx * cosA - ny * sinA) / scale;
      const uy = (nx * sinA + ny * cosA) / scale;

      // Pixel anti-aliasing feather width in normalized units
      const aa = 2.5 / size;

      const blend = (dist, cr, cg, cb) => {
        if (dist < aa) {
          const alpha = Math.max(0, Math.min(1, 0.5 - dist / (2 * aa)));
          r = Math.round(r * (1 - alpha) + cr * alpha);
          g = Math.round(g * (1 - alpha) + cg * alpha);
          b = Math.round(b * (1 - alpha) + cb * alpha);
        }
      };

      // 1. Central Barbell Shaft (metallic slate-200 #e2e8f0)
      const dShaft = sdRoundedBox(ux, uy, 0, 0, 0.72, 0.055, 0.02);
      blend(dShaft, 226, 232, 240);

      // 2. Left & Right Outer Collars (#94a3b8)
      const dLeftCollar = sdRoundedBox(ux, uy, -0.74, 0, 0.04, 0.1, 0.02);
      const dRightCollar = sdRoundedBox(ux, uy, 0.74, 0, 0.04, 0.1, 0.02);
      blend(Math.min(dLeftCollar, dRightCollar), 148, 163, 184);

      // 3. Left & Right Outer Plates (Amber-400 #fbbf24)
      const dLeftOuter = sdRoundedBox(ux, uy, -0.61, 0, 0.06, 0.28, 0.03);
      const dRightOuter = sdRoundedBox(ux, uy, 0.61, 0, 0.06, 0.28, 0.03);
      blend(Math.min(dLeftOuter, dRightOuter), 251, 191, 36);

      // 4. Left & Right Inner Heavy Plates (Amber-500 #f59e0b)
      const dLeftInner = sdRoundedBox(ux, uy, -0.44, 0, 0.075, 0.4, 0.035);
      const dRightInner = sdRoundedBox(ux, uy, 0.44, 0, 0.075, 0.4, 0.035);
      blend(Math.min(dLeftInner, dRightInner), 245, 158, 11);

      const idx = (y * size + x) * 4;
      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = 255;
    }
  }

  return encodePNG(size, size, rgba);
}

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

fs.writeFileSync(
  path.join(publicDir, 'apple-touch-icon.png'),
  renderBarbellIcon(180, false)
);
fs.writeFileSync(
  path.join(publicDir, 'pwa-192x192.png'),
  renderBarbellIcon(192, false)
);
fs.writeFileSync(
  path.join(publicDir, 'pwa-512x512.png'),
  renderBarbellIcon(512, false)
);
fs.writeFileSync(
  path.join(publicDir, 'pwa-maskable-512x512.png'),
  renderBarbellIcon(512, true)
);

console.log('Generated barbell PNG icons in public/');
