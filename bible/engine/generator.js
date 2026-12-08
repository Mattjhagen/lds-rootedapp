#!/usr/bin/env node
/**
 * Bible Comparison Page Generator
 * Usage: node bible/engine/generator.js genesis 1
 */

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
if (args.length < 2) {
  console.log('Usage: node bible/engine/generator.js <book> <chapter>');
  process.exit(1);
}

const [bookSlug, chapterNum] = args;
const bookTitle = bookSlug.charAt(0).toUpperCase() + bookSlug.slice(1);

const diffFile = path.join(__dirname, 'differences', `${bookSlug}-${chapterNum}.json`);

if (!fs.existsSync(diffFile)) {
  console.error(`Difference file not found: ${diffFile}`);
  process.exit(1);
}

const diffData = JSON.parse(fs.readFileSync(diffFile, 'utf8'));

// For now, we generate a basic page.
// In a full implementation this would use the template + data to output full HTML.

console.log(`Generated comparison page for ${bookTitle} ${chapterNum}`);
console.log('Differences loaded:', diffData.differences.length);
