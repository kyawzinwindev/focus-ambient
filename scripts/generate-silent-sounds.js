// Generates minimal valid silent MP3 placeholders (MPEG1 Layer III, 44.1kHz, 128kbps, mono).
// Usage: node scripts/generate-silent-sounds.js
const fs = require('fs');
const path = require('path');

const FRAME_SIZE = 417; // floor(144 * 128000 / 44100), no padding
const SECONDS = 2;
const FRAMES = Math.ceil((SECONDS * 44100) / 1152);

const frame = Buffer.alloc(FRAME_SIZE); // zeroed side info + data = silence
frame[0] = 0xff;
frame[1] = 0xfb; // sync, MPEG1, Layer III, no CRC
frame[2] = 0x90; // 128kbps, 44.1kHz, no padding
frame[3] = 0xc0; // mono

const mp3 = Buffer.concat(Array.from({ length: FRAMES }, () => frame));
const dir = path.join(__dirname, '..', 'assets', 'sounds');
fs.mkdirSync(dir, { recursive: true });

for (const name of ['rain', 'fireplace', 'wind', 'cafe', 'ocean']) {
  fs.writeFileSync(path.join(dir, `${name}.mp3`), mp3);
}
console.log(`Wrote 5 silent mp3 files (${mp3.length} bytes each) to ${dir}`);
