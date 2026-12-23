#!/usr/bin/env node
/**
 * Build the installable lists from sources/ and lists.json.
 *
 *   node scripts/build-lists.mjs          write every list
 *   node scripts/build-lists.mjs --check  exit 1 if a list is out of date
 *
 * Each list is { name, sources: [...] } with every source copied whole from
 * sources/<id>.json, in the order lists.json gives. Edit sources/ and
 * lists.json, never the .min.json files.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const lists = JSON.parse(readFileSync(join(root, 'lists.json'), 'utf8'));

const sources = new Map();
for (const file of readdirSync(join(root, 'sources')).filter((f) => f.endsWith('.json'))) {
  const source = JSON.parse(readFileSync(join(root, 'sources', file), 'utf8'));
  if (`${source.id}.json` !== file) throw new Error(`${file}: id is "${source.id}", expected the file name`);
  sources.set(source.id, source);
}

const listed = new Set();
let stale = false;
for (const [out, { name, sources: ids }] of Object.entries(lists)) {
  if (new Set(ids).size !== ids.length) throw new Error(`${out}: a source is listed twice`);
  const body = JSON.stringify({
    name,
    sources: ids.map((id) => {
      if (!sources.has(id)) throw new Error(`${out}: no sources/${id}.json`);
      listed.add(id);
      return sources.get(id);
    }),
  });
  const path = join(root, out);
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== body) {
      console.error(`${out} is out of date: run node scripts/build-lists.mjs`);
      stale = true;
    }
  } else {
    writeFileSync(path, body);
    console.log(`${out}: ${ids.length} sources`);
  }
}

const unlisted = [...sources.keys()].filter((id) => !listed.has(id));
if (unlisted.length) console.warn(`In sources/ but in no list: ${unlisted.join(', ')}`);
if (stale) process.exit(1);
