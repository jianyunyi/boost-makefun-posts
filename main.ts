/**
 * Validate POSTS.json and copy its original bytes to the output directory.
 * Run locally: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function main(): Promise<void> {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  await mkdir(outputDir, { recursive: true });
  const bytes = await readFile(join(botDir, 'POSTS.json'));
  const value: unknown = JSON.parse(bytes.toString('utf8'));

  if (typeof value !== 'object' || value === null || !('posts' in value)) {
    throw new Error('POSTS.json must contain a "posts" array');
  }
  const posts = value.posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4 ||
      !posts.every((post: unknown) => typeof post === 'string')) {
    throw new Error('POSTS.json "posts" must be an array of 1–4 strings');
  }

  await writeFile(join(outputDir, 'POSTS.json'), bytes);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Unable to prepare POSTS.json: ${message}\n`);
  process.exitCode = 1;
});
