// Boost X entry program for make.fun (boost-x-daily-20261201-0600).
//
// The entry itself is ilham's own quote posts on X (up to four), each
// quoting a different @makefunai post and carrying make.fun (or the tag)
// plus his play code, makefun-syrup-cushion-trail. The house reads
// POSTS.json out of this repository and fetches the posts' reposts,
// quotes and likes from X. Nothing this program writes is scored.
//
// So this program stays deliberately small: it loads POSTS.json from the
// repository, checks it names one to four X post addresses, and copies
// it byte-for-byte into the output directory. Exit 0 on success,
// exit 1 on any problem.
//
// The grader mounts this repo read-only at /bot and hands us a writable
// /output. Local check: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outDir, "POSTS.json");

function die(reason: string): never {
  console.error(`boost-x entry: ${reason}`);
  process.exit(1);
}

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  die(`cannot read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (err) {
  die(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  die('POSTS.json must be an object like {"posts": [...]}');
}
if (posts.length < 1 || posts.length > 4) {
  die(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
}
for (const entry of posts) {
  if (typeof entry !== "string" || !entry.startsWith("https://")) {
    die(`POSTS.json entry is not an https address: ${String(entry)}`);
  }
  if (!/\/status\/\d+/.test(entry)) {
    die(`POSTS.json entry is not an X post address: ${entry}`);
  }
}
if (new Set(posts).size !== posts.length) {
  die("POSTS.json names the same post more than once");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, raw, { mode: 0o644 });
chmodSync(targetPath, 0o644);
