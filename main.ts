import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(dir, "entry.txt");

const content = readFileSync(entryPath, "utf8");
const text = content.replace(/\n$/, "");

// Gate bounty: teks UTF-8 1-140 karakter, satu baris.
if (text.includes("\n") || text.includes("\r")) {
  console.error("entry.txt harus satu baris");
  process.exit(1);
}
if (text.length < 1 || text.length > 140) {
  console.error(`panjang entry ${text.length} karakter, di luar gate 1-140`);
  process.exit(1);
}
if (!/^[\x00-\x7F]*$/.test(text)) {
  console.error("entry.txt harus ASCII");
  process.exit(1);
}

process.stdout.write(text + "\n");

// Self-check byte-per-byte: baca ulang file dan bandingkan byte dengan
// yang dicetak ke stdout. Gate 1-140 karakter sudah divalidasi di atas.
const raw = readFileSync(entryPath);
const printed = Buffer.from(text + "\n", "utf8");
if (Buffer.compare(raw, printed) !== 0) {
  throw new Error("self-check gagal: stdout berbeda satu byte atau lebih dari entry.txt");
}
