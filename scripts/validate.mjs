#!/usr/bin/env node
/**
 * Zero-dependency integrity and syntax check for Web Security Atlas 3.01.
 * Run with: node scripts/validate.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const INDEX_PATH = path.join(ROOT, 'index.html');

const errors = [];
const warnings = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Required repository files
const requiredFiles = [
  'index.html',
  'README.md',
  'LICENSE',
  'CHANGELOG.md',
  'CONTRIBUTING.md',
  'CODE_OF_CONDUCT.md',
  'SECURITY.md',
  'SUPPORT.md',
  'public/banner.svg',
  'public/logo.svg',
  'public/og-image.png',
  'docs/README.md',
  'docs/ARCHITECTURE.md',
  'docs/CATALOG.md',
  'docs/getting-started.md',
  'docs/security.md',
  'docs/faq.md',
  'docs/originals/Web_Security_Atlas_3.01_FINAL.html',
];

for (const rel of requiredFiles) {
  assert(fs.existsSync(path.join(ROOT, rel)), `Missing required file: ${rel}`);
}

const html = fs.readFileSync(INDEX_PATH, 'utf8');
assert(html.length > 100_000, 'index.html looks unexpectedly small.');
assert(html.includes('<!DOCTYPE html>'), 'index.html is missing <!DOCTYPE html>.');

// 2. Check all real <script> blocks compile without syntax errors
const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert(scriptMatches.length === 3, `Expected 3 <script> blocks, found ${scriptMatches.length}`);

scriptMatches.forEach((m, i) => {
  try {
    new vm.Script(m[1], { filename: `index.html:script[${i}]` });
  } catch (err) {
    errors.push(`Syntax error in script block ${i}: ${err.message}`);
  }
});

// 3. Verify no javascript: or data: HTML href attributes (favicon data URI on <link> is allowed)
const badHrefs = html.match(/href\s*=\s*["']\s*(?:javascript:|vbscript:)/gi);
assert(!badHrefs, `Found unsafe href scheme(s): ${badHrefs?.join(', ')}`);

const anchorDataHrefs = html.match(/<a\b[^>]*href\s*=\s*["']\s*data:/gi);
assert(!anchorDataHrefs, `Found unsafe data: URL on <a> tag(s): ${anchorDataHrefs?.length}`);

// 4. Verify DOM IDs referenced in JS exist in HTML
const htmlIds = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]));
const jsWithoutHugeData = scriptMatches
  .map((m) => m[1])
  .join('\n')
  .split(/\r?\n/)
  .filter(
    (line) =>
      !line.startsWith('const sourceLabDB =') &&
      !line.startsWith('const labDatabase =') &&
      !line.startsWith('const topicLabTaxonomy =')
  )
  .join('\n');

const refIds = new Set([
  ...[...jsWithoutHugeData.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)].map((m) => m[1]),
  ...[...jsWithoutHugeData.matchAll(/\$\(['"]([^'"]+)['"]\)/g)].map((m) => m[1]),
]);

const missingIds = [...refIds].filter((id) => !htmlIds.has(id)).sort();
assert(missingIds.length === 0, `JS references missing DOM IDs: ${missingIds.join(', ')}`);

// 5. Audit embedded datasets (topics, labDatabase, sourceLabDB, topicLabTaxonomy)
const topicsMatch = html.match(/const topics = (\[[\s\S]*?\]);/);
assert(Boolean(topicsMatch), 'Could not locate topics array.');
const topics = topicsMatch ? vm.runInNewContext(`(${topicsMatch[1]})`) : [];
const topicIds = new Set(topics.map((t) => t.id));
assert(topics.length === 52, `Expected 52 topics, found ${topics.length}`);
assert(topicIds.size === topics.length, 'Duplicate topic IDs detected.');

let directedLinks = 0;
for (const t of topics) {
  for (const target of t.links || []) {
    if (!topicIds.has(target)) {
      errors.push(`Topic "${t.id}" links to unknown topic "${target}"`);
    } else {
      directedLinks += 1;
    }
  }
}

const labDbMatch = html.match(/const labDatabase = (\[.*\]);/);
assert(Boolean(labDbMatch), 'Could not locate labDatabase array.');
const labDatabase = labDbMatch ? JSON.parse(labDbMatch[1]) : [];
assert(labDatabase.length === 86, `Expected 86 labDatabase entries, found ${labDatabase.length}`);

const srcMatch = html.match(/const sourceLabDB = (\[.*\]);\r?\n/);
assert(Boolean(srcMatch), 'Could not locate sourceLabDB array.');
const sourceLabDB = srcMatch ? JSON.parse(srcMatch[1]) : [];
assert(sourceLabDB.length === 1426, `Expected 1426 sourceLabDB entries, found ${sourceLabDB.length}`);

const srcIds = new Set();
const badUrls = [];
for (const row of sourceLabDB) {
  assert(Boolean(row.id), 'Found sourceLabDB entry with missing id.');
  if (srcIds.has(row.id)) errors.push(`Duplicate sourceLabDB id: ${row.id}`);
  srcIds.add(row.id);

  if (row.url) {
    if (!/^https?:\/\//i.test(row.url)) {
      badUrls.push(`${row.id}: ${row.url}`);
    }
  } else {
    warnings.push(`sourceLabDB entry "${row.id}" has an empty URL.`);
  }
}
assert(badUrls.length === 0, `Non-HTTP(S) URLs in sourceLabDB: ${badUrls.slice(0, 5).join(', ')}`);

const taxMatch = html.match(/const topicLabTaxonomy = (\{.*\});/);
assert(Boolean(taxMatch), 'Could not locate topicLabTaxonomy object.');
const taxonomy = taxMatch ? JSON.parse(taxMatch[1]) : {};
for (const t of topics) {
  assert(Array.isArray(taxonomy[t.id]), `Missing topicLabTaxonomy mapping for "${t.id}"`);
}

// 6. Check relative markdown image/file links in README.md exist locally
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const localImgRefs = [...readme.matchAll(/<img[^>]+src="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((src) => !/^https?:\/\//i.test(src));

for (const imgPath of localImgRefs) {
  assert(fs.existsSync(path.join(ROOT, imgPath)), `README references missing image: ${imgPath}`);
}

const uniqueUrls = new Set(sourceLabDB.map((r) => r.url).filter(Boolean)).size;
const rawPlatforms = new Set(sourceLabDB.map((r) => r.platformId).filter(Boolean)).size;

console.log('Web Security Atlas 3.01 — Validation Summary');
console.log(`  Script blocks checked : ${scriptMatches.length}`);
console.log(`  Topics                : ${topics.length} (${directedLinks} valid directed edges)`);
console.log(`  labDatabase entries   : ${labDatabase.length}`);
console.log(`  sourceLabDB entries   : ${sourceLabDB.length} (${uniqueUrls} unique URLs, ${rawPlatforms} raw platformIds)`);
console.log(`  DOM IDs verified      : ${refIds.size}`);
console.log(`  index.html size       : ${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB`);

if (warnings.length) {
  console.warn('\nWarnings:');
  warnings.forEach((w) => console.warn(`  - ${w}`));
}

if (errors.length) {
  console.error('\nATLAS VALIDATION FAILED:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log('\nATLAS VALIDATION PASSED');
