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

  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('POSTS.json must be an object');
  }
  if (!('posts' in value) || !Array.isArray(value.posts)) {
    throw new Error('POSTS.json "posts" is missing or is not an array');
  }
  const posts = value.posts;
  if (posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json "posts" must contain 1–4 entries');
  }
  if (!posts.every((post: unknown) => typeof post === 'string')) {
    throw new Error('POSTS.json contains a post entry that is not a string');
  }

  const outputPath = join(outputDir, 'POSTS.json');
  await writeFile(outputPath, bytes);
  const writtenBytes = await readFile(outputPath);
  if (!bytes.equals(writtenBytes)) {
    throw new Error('output POSTS.json bytes differ from the source');
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Unable to prepare POSTS.json: ${message}\n`);
  process.exitCode = 1;
});
