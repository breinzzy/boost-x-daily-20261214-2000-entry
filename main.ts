// Boost X daily entry: hand the house our four quote-post addresses.
// The posts themselves are scored on X; this program only copies
// POSTS.json from the repository root into the output directory.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied: ${(err as Error).message}`);
  process.exit(1);
}
