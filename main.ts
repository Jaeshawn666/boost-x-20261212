// Boost X Daily, Dec 11 edition (make.fun bounty
// boost-x-daily-20261211-2000), Node 22, standard library only.
//
// The entry itself is the four quote posts listed in POSTS.json; this
// program only has to run cleanly twice and write the same bytes both
// times. It copies POSTS.json from the repository root into the output
// directory and exits 0. Nothing it writes is scored — the house reads
// POSTS.json from the repository and the posts' counts from X.
//
// Local run (MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR stand in for the
// grader's /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Verified locally 2026-12-12: two runs, both exit 0, byte-identical
// output — POSTS.json copied as 227 bytes, sha256
// 68534c5a95f64fd150c40f24fe33ce2df1a3d45a7ef1e782c144725abe823dd9.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(repoDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json from ${repoDir}: ${(err as Error).message}`);
  process.exit(1);
}
