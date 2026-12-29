#!/usr/bin/env node
/**
 * Local-only Crossway ESV API fetcher for Ezekiel 40-48 (260 verses <= 500-verse cap).
 * Writes strictly to a gitignored private path outside src/, public/, and dist/.
 * Never logs or prints API key material.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CHAPTER_COUNTS = {
  40: 49,
  41: 26,
  42: 20,
  43: 27,
  44: 31,
  45: 25,
  46: 24,
  47: 23,
  48: 35,
};

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '..');
const DEFAULT_OUT_PATH = path.join(REPO_ROOT, 'bible-local', 'esv-ezek-40-48.private.json');
const DEFAULT_ENV_PATH = path.join(REPO_ROOT, '.env.local');

export function parseEnvFile(content) {
  const vars = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) vars[key] = value;
  }
  return vars;
}

export function assertSafePrivateOutputPath(outPath, repoRoot = REPO_ROOT) {
  const resolvedOut = path.resolve(repoRoot, outPath);
  const resolvedRoot = path.resolve(repoRoot);
  for (const forbidden of ['src', 'public', 'dist']) {
    const forbiddenDir = path.join(resolvedRoot, forbidden);
    if (resolvedOut === forbiddenDir || resolvedOut.startsWith(`${forbiddenDir}${path.sep}`)) {
      throw new Error(
        `Refusing to write private copyrighted scripture inside "${forbidden}/": ${resolvedOut}`,
      );
    }
  }
  return resolvedOut;
}

export function parseEsvChapterPassage(passageText, chapter, expectedCount) {
  const markerRe = /\[(\d+)\]\s*/g;
  const matches = [];
  let match = markerRe.exec(passageText);
  while (match !== null) {
    matches.push({ verse: Number(match[1]), start: match.index, textStart: markerRe.lastIndex });
    match = markerRe.exec(passageText);
  }

  const verses = {};
  for (let i = 0; i < matches.length; i += 1) {
    const current = matches[i];
    const next = matches[i + 1];
    const rawSlice = passageText.slice(current.textStart, next ? next.start : passageText.length);
    const cleaned = rawSlice.replace(/\s+/g, ' ').trim();
    if (!cleaned) {
      throw new Error(`Empty verse text parsed for Ezekiel ${chapter}:${current.verse}`);
    }
    verses[`${chapter}:${current.verse}`] = cleaned;
  }

  for (let v = 1; v <= expectedCount; v += 1) {
    if (!verses[`${chapter}:${v}`]) {
      throw new Error(`Missing verse Ezekiel ${chapter}:${v} in ESV response.`);
    }
  }
  const actualCount = Object.keys(verses).length;
  if (actualCount !== expectedCount) {
    throw new Error(
      `Expected ${expectedCount} verses for Ezekiel ${chapter}, parsed ${actualCount}.`,
    );
  }
  return verses;
}

function parseArgs(argv) {
  let outPath = DEFAULT_OUT_PATH;
  let dryRun = false;
  let help = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      help = true;
    } else if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--out' && argv[i + 1]) {
      outPath = argv[i + 1];
      i += 1;
    } else {
      throw new Error(`Unknown or incomplete argument: ${arg}`);
    }
  }

  return { outPath, dryRun, help };
}

function resolveEsvApiKey() {
  if (process.env.ESV_API_KEY?.trim()) {
    return process.env.ESV_API_KEY.trim();
  }
  if (existsSync(DEFAULT_ENV_PATH)) {
    const parsed = parseEnvFile(readFileSync(DEFAULT_ENV_PATH, 'utf8'));
    if (parsed.ESV_API_KEY?.trim()) {
      return parsed.ESV_API_KEY.trim();
    }
  }
  return '';
}

async function fetchEsvChapter(chapter, apiKey) {
  const url = new URL('https://api.esv.org/v3/passage/text/');
  url.searchParams.set('q', `Ezekiel ${chapter}`);
  url.searchParams.set('include-passage-references', 'false');
  url.searchParams.set('include-verse-numbers', 'true');
  url.searchParams.set('include-first-verse-numbers', 'true');
  url.searchParams.set('include-footnotes', 'false');
  url.searchParams.set('include-headings', 'false');
  url.searchParams.set('include-short-copyright', 'false');
  url.searchParams.set('include-copyright', 'false');

  const response = await fetch(url, {
    headers: { Authorization: `Token ${apiKey}` },
  });
  if (!response.ok) {
    throw new Error(`ESV API request failed for Ezekiel ${chapter} (HTTP ${response.status}).`);
  }
  const payload = await response.json();
  const passage = Array.isArray(payload.passages) ? payload.passages.join('\n') : '';
  if (!passage.trim()) {
    throw new Error(`ESV API returned empty passages array for Ezekiel ${chapter}.`);
  }
  return passage;
}

async function main() {
  const { outPath, dryRun, help } = parseArgs(process.argv.slice(2));
  if (help) {
    console.log(
      [
        'Usage: node scripts/fetch-esv-local.mjs [--out <path>] [--dry-run] [--help]',
        '',
        'Fetches Ezekiel 40-48 (260 verses) from the Crossway ESV API using ESV_API_KEY',
        'from the environment or .env.local, and writes a gitignored private JSON file',
        `for browser import (default: ${path.relative(REPO_ROOT, DEFAULT_OUT_PATH)}).`,
        'Refuses output paths inside src/, public/, or dist/.',
      ].join('\n'),
    );
    return;
  }

  const safeOut = assertSafePrivateOutputPath(outPath, REPO_ROOT);
  if (dryRun) {
    console.log(`Dry run OK. Target output: ${safeOut} (260 verses, Ezekiel 40-48).`);
    return;
  }

  const apiKey = resolveEsvApiKey();
  if (!apiKey) {
    throw new Error(
      'Missing ESV_API_KEY. Set it in your environment or copy .env.example to .env.local.',
    );
  }

  const allVerses = {};
  for (const [chStr, count] of Object.entries(CHAPTER_COUNTS)) {
    const chapter = Number(chStr);
    const passage = await fetchEsvChapter(chapter, apiKey);
    Object.assign(allVerses, parseEsvChapterPassage(passage, chapter, count));
  }

  const dataset = {
    translationId: 'esv',
    book: 'Ezekiel',
    version: 'ESV (Crossway API local export)',
    verses: allVerses,
  };

  mkdirSync(path.dirname(safeOut), { recursive: true });
  writeFileSync(safeOut, `${JSON.stringify(dataset, null, 2)}\n`, 'utf8');
  console.log(`Wrote ${Object.keys(allVerses).length} verses to ${safeOut}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
}
