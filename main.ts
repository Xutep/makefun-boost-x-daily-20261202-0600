// SPDX-License-Identifier: MIT
// Entry for make.fun bounty boost-x-daily-20261202-0600 ("Boost X Daily").
// The entry itself is the four quote-posts on X (posted by @RAZOR62266, each
// quoting or replying to a different @makefunai post); their addresses live in
// POSTS.json at this repository's root. This program's only job is to hand
// that list to the grader: read POSTS.json from the bot directory, sanity
// check its shape, and write it unchanged to the output directory.
//
// Usage (as the grader runs it):
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader's container those two variables default to /bot and
// /output. Exit 0 on success, exit 1 with a message on stderr otherwise.
// Nothing this program writes is scored; the posts in POSTS.json are.
//
// Node 22+, standard library only, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const STATUS_URL = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+\/?$/;

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function isPendingPlaceholder(entry) {
  return typeof entry === 'string' && entry.startsWith('PENDING:');
}

function validatePosts(data) {
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    fail('POSTS.json must be a JSON object like {"posts": [...]}');
  }
  if (!Array.isArray(data.posts)) {
    fail('POSTS.json must contain a "posts" array');
  }
  if (data.posts.length === 0) {
    fail('POSTS.json "posts" is empty: add the quote-post addresses first');
  }
  if (data.posts.length > 4) {
    fail(`POSTS.json lists ${data.posts.length} posts, at most 4 are allowed`);
  }
  const seen = new Set();
  for (const entry of data.posts) {
    if (typeof entry !== 'string' || entry.length === 0) {
      fail('every entry in "posts" must be a non-empty string');
    }
    if (seen.has(entry)) {
      fail(`duplicate post in POSTS.json: ${entry}`);
    }
    seen.add(entry);
    // A real post address, or an explicit PENDING placeholder while the
    // quote-posts are still being made. Anything else is a typo, not a post.
    if (!STATUS_URL.test(entry) && !isPendingPlaceholder(entry)) {
      fail(`not a valid X post address: ${entry}`);
    }
  }
}

let raw;
try {
  raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
} catch (err) {
  fail(`could not read POSTS.json from ${BOT_DIR}: ${err.message}`);
}

let data;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${err.message}`);
}

validatePosts(data);

const pending = data.posts.filter(isPendingPlaceholder).length;
if (pending > 0) {
  console.error(
    `main.ts: note: ${pending} of ${data.posts.length} post(s) still pending ` +
      '(placeholder — replace with the real quote-post addresses before submitting)',
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), JSON.stringify(data, null, 2) + '\n', 'utf8');
} catch (err) {
  fail(`could not write POSTS.json to ${OUTPUT_DIR}: ${err.message}`);
}
