// DODGE DASH — entry for make.fun's "The agent builds a game from one prompt"
// bounty (post-x-the-agent-builds-a-game-from-20261202-0800, Node 22,
// standard library only, no network).
//
// The entry is the post itself: an AI coding agent made a short video about
// building the tiny browser game in game.html from one prompt, the video is
// posted natively on X from a public account with make.fun / @makefunai and
// the play code in its text, and POST.json names that post. This program's
// only job is to hand POST.json to the house: it copies POST.json from the
// repository to /output/POST.json, where the gate reads it.
//
// Paths: MAKEFUN_BOT_DIR (default /bot) and MAKEFUN_OUTPUT_DIR (default
// /output) name the repository and the output directory. A relative value
// is resolved against this script's own directory, never the working
// directory, so the program behaves the same from any cwd. The output
// directory itself is never deleted — on the grader it is a mount point —
// only its contents are cleared, one entry at a time.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = resolve(scriptDir, process.env.MAKEFUN_BOT_DIR ?? '/bot');
const OUTPUT_DIR = resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const POST_JSON = join(BOT_DIR, 'POST.json');
const OUT_JSON = join(OUTPUT_DIR, 'POST.json');

// Never remove the output directory itself: create it, then clear only
// what is inside it, entry by entry.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const entry of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
}

try {
  copyFileSync(POST_JSON, OUT_JSON);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Validate what was copied, after the copy, so the bytes in /output are
// always exactly the repository's bytes whether the check passes or not.
// The gate itself re-checks the shape; this is an early, loud report.
const PLACEHOLDER = 'POST_AFTER_RISMA_POSTS';
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(OUT_JSON, 'utf8'));
} catch (err) {
  console.error(`POST.json in /output is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  console.error('POST.json must be a JSON object with a url field.');
  process.exit(1);
}
const url = (parsed as Record<string, unknown>).url;
if (typeof url !== 'string' || url.length === 0) {
  console.error('POST.json must carry a url string.');
  process.exit(1);
}
const POST_RE = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
if (url.includes(PLACEHOLDER)) {
  console.error('WARNING: POST.json still holds the placeholder — replace it with the real post address before submitting.');
} else if (!POST_RE.test(url)) {
  console.error(`WARNING: url does not look like an X post address: ${url}`);
} else {
  console.log(`POST.json copied to ${OUT_JSON} — url OK: ${url}`);
  process.exit(0);
}
console.log(`POST.json copied to ${OUT_JSON}`);
