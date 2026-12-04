// The World in One Day — Thursday 3 December 2026.
//
// make.fun's "Sum up 3 December's world news in one image". The poster is
// entry.png, a 1024 by 1024 broadsheet drawn from that day's checked news:
// the mine blast in the Strait of Hormuz, the Kyiv shopping-centre strike,
// the Nvidia Senate hearing, the Bitcoin slide, and the rest. This file is
// the whole program: it makes sure the picture in this folder really is the
// poster it claims to be, then hands it to the grader's output folder.
// It reads no network and writes exactly one file, so running it twice
// always leaves the same bytes behind.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The poster's name in this repository, and the limits the bounty sets.
const POSTER = "entry.png";
const BYTE_LIMIT = 1024 * 1024;
const SIDE_PX = 1024;

// A PNG file always opens with these eight bytes.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

// Where the grader wants the picture. The harness sets
// MAKEFUN_OUTPUT_DIR; running by hand drops it in ./out.
function outputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return resolve(fromEnv && fromEnv.length > 0 ? fromEnv : "out");
}

function posterPath(): string {
  return join(dirname(fileURLToPath(import.meta.url)), POSTER);
}

function fail(message: string): never {
  throw new Error(`entry.png check failed: ${message}`);
}

// Read the poster in and confirm it is a real PNG of the size the
// bounty asks for. A PNG keeps its width in bytes 16..19 and its height
// in bytes 20..23, both big-endian, so those four bytes each are enough
// to measure the picture without decoding a single pixel.
function loadPoster(): Buffer {
  const bytes = readFileSync(posterPath());
  if (bytes.length > BYTE_LIMIT) {
    fail(`is ${bytes.length} bytes, over the ${BYTE_LIMIT} byte limit`);
  }
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("is not a PNG file");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== SIDE_PX || height !== SIDE_PX) {
    fail(`is ${width} by ${height}, not ${SIDE_PX} by ${SIDE_PX}`);
  }
  return bytes;
}

function main(): void {
  const bytes = loadPoster();
  const folder = outputFolder();
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, POSTER), bytes);
  console.log(`wrote ${join(folder, POSTER)} (${bytes.length} bytes)`);
}

main();
