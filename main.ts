// Boost X daily entry: hand the house our four quote-post addresses.
// The posts themselves are scored on X; this program validates
// POSTS.json, then copies it from the repository root into the
// output directory unchanged.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const postsPath = join(botDir, 'POSTS.json');
const statusPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

let posts: unknown;
try {
  posts = (JSON.parse(readFileSync(postsPath, 'utf8')) as { posts?: unknown }).posts;
} catch (err) {
  console.error(`POSTS.json could not be read: ${(err as Error).message}`);
  process.exit(1);
}
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some((post) => typeof post !== 'string' || !statusPattern.test(post)) ||
  new Set(posts).size !== posts.length
) {
  console.error('POSTS.json must name 1 to 4 distinct x.com status addresses');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`handed over ${posts.length} quote-post addresses`);
