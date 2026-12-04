// The World in One Day — Thursday 3 December 2026.
//
// Entry for make.fun's news-image-20261203 bounty: sum up 3 December's
// world news in a single picture. That picture is entry.png, sitting next
// to this file — a 1024 by 1024 broadsheet of the day's verified headlines.
// This script does one thing: hand the picture, byte for byte, to the
// output folder the grader points at. Before copying it checks the file
// is really a PNG, really 1024 by 1024, and under the one-megabyte cap.
// A plain file copy is deterministic by nature, so running this twice
// always leaves identical bytes behind. No network, no image editing.

import {
  closeSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  openSync,
  readSync,
  statSync,
} from "node:fs";
import { join } from "node:path";

const ARTWORK = "entry.png";
const MAX_FILE_BYTES = 1_048_576;
const EXPECTED_EDGE = 1024;
const HEADER_LEN = 24;

// The eight bytes at the start of every PNG: 0x89, "PNG", CR, LF, 0x1A, LF.
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// Folder this script lives in, worked out from its own location.
const HERE = new URL(".", import.meta.url).pathname;

function abort(reason: string): never {
  throw new Error(`poster validation failed: ${reason}`);
}

// The grader sets MAKEFUN_OUTPUT_DIR; without it, use ./out next to the
// script so the result lands beside the entry instead of wherever the
// command happened to be run from.
function targetDir(): string {
  const envDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  return envDir === "" ? join(HERE, "out") : envDir;
}

function artworkPath(): string {
  return join(HERE, ARTWORK);
}

// Peek at just the first 24 bytes of the file: the 8-byte signature, the
// IHDR chunk's length (4 bytes) and type (4 bytes), then the width and
// height (4 bytes each, big-endian). Enough to prove the picture's shape
// without loading the whole file.
function readHeader(path: string): Buffer {
  const fd = openSync(path, "r");
  try {
    const head = Buffer.alloc(HEADER_LEN);
    const got = readSync(fd, head, 0, HEADER_LEN, 0);
    if (got < HEADER_LEN) {
      abort(`file is only ${got} bytes, too short to be a PNG`);
    }
    return head;
  } finally {
    closeSync(fd);
  }
}

function validateArtwork(path: string): void {
  if (!existsSync(path)) {
    abort(`missing file: ${path}`);
  }
  const size = statSync(path).size;
  if (size > MAX_FILE_BYTES) {
    abort(`file is ${size} bytes, above the ${MAX_FILE_BYTES}-byte cap`);
  }
  const head = readHeader(path);
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (head[i] !== PNG_MAGIC[i]) {
      abort("file does not start with a PNG signature");
    }
  }
  if (head.toString("ascii", 12, 16) !== "IHDR") {
    abort("first chunk is not IHDR, so this is not a standard PNG");
  }
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width !== EXPECTED_EDGE || height !== EXPECTED_EDGE) {
    abort(
      `picture is ${width}x${height}px, expected ${EXPECTED_EDGE}x${EXPECTED_EDGE}px`,
    );
  }
}

function main(): void {
  const source = artworkPath();
  validateArtwork(source);
  const destDir = targetDir();
  mkdirSync(destDir, { recursive: true });
  const dest = join(destDir, ARTWORK);
  copyFileSync(source, dest);
  console.log(`copied ${ARTWORK} (${statSync(dest).size} bytes) to ${dest}`);
}

main();
