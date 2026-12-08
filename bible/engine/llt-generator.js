#!/usr/bin/env node
/**
 * LLT-based Bible Comparison Generator
 * Uses Living Legacy Translation JSON as base text.
 * Generates side-by-side pages with LDS doctrinal differences highlighted.
 */

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
if (args.length < 2) {
  console.log('Usage: node bible/engine/llt-generator.js <book-slug> <chapter>');
  process.exit(1);
}

const [bookSlug, chapterStr] = args;
const chapter = parseInt(chapterStr, 10);

// Map book slugs to LLT paths
const bookMap = {
  'genesis': 'genesis',
  'exodus': 'exodus',
  // ... add more as needed
};

const lltBase = path.join(process.env.HOME || '/home/matt', 'Living-Legacy-Translation/json/llt');
const diffBase = path.join(__dirname, 'differences');
const templatePath = path.join(__dirname, 'template.html');

const lltFile = path.join(lltBase, bookSlug, `${chapter}.json`);
const diffFile = path.join(diffBase, `${bookSlug}-${chapter}.json`);
const outputDir = path.join(__dirname, '..', bookSlug, String(chapter));
const outputPath = path.join(outputDir, 'index.html');

if (!fs.existsSync(lltFile)) {
  console.error(`LLT file not found: ${lltFile}`);
  process.exit(1);
}

const lltData = JSON.parse(fs.readFileSync(lltFile, 'utf8'));
let diffData = { differences: [], commentary: '' };

if (fs.existsSync(diffFile)) {
  diffData = JSON.parse(fs.readFileSync(diffFile, 'utf8'));
}

const template = fs.readFileSync(templatePath, 'utf8');

// Build standard verses (LLT text)
let standardVerses = '';
lltData.verses.forEach(v => {
  standardVerses += `<div class="verse-row"><span class="verse-num">${v.number}</span><span>${v.text}</span></div>\n`;
});

// Build LDS view with highlights
let ldsVerses = '';
const diffs = diffData.differences || [];

lltData.verses.forEach(v => {
  let text = v.text;
  const verseDiffs = diffs.filter(d => d.verse === v.number);

  verseDiffs.forEach(diff => {
    if (diff.highlight_words) {
      diff.highlight_words.forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        const key = word.toLowerCase().replace(/\s+/g, '-');
        text = text.replace(regex, `<span class="diff-word">${word}<span class="asterisk" onclick="showDiff('${key}')">*</span></span>`);
      });
    }
  });

  ldsVerses += `<div class="verse-row"><span class="verse-num">${v.number}</span><span>${text}</span></div>\n`;
});

// Diffs JSON for popups
const diffsJson = {};
diffs.forEach(d => {
  if (d.highlight_words?.length) {
    const key = d.highlight_words[0].toLowerCase().replace(/\s+/g, '-');
    diffsJson[key] = d.explanation;
  }
});

let html = template
  .replace(/{{BOOK}}/g, lltData.book)
  .replace(/{{BOOK_SLUG}}/g, bookSlug)
  .replace(/{{CHAPTER}}/g, chapter)
  .replace(/{{BOOK_LONG}}/g, lltData.book_long_title || lltData.book)
  .replace(/{{COMMENTARY}}/g, diffData.commentary || `Comparison of ${lltData.book} ${chapter} using the Living Legacy Translation with LDS doctrinal differences highlighted.`)
  .replace(/{{STANDARD_VERSES}}/g, standardVerses)
  .replace(/{{LDS_VERSES}}/g, ldsVerses)
  .replace(/{{DIFFS_JSON}}/g, JSON.stringify(diffsJson));

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, html);

console.log(`Generated: ${outputPath} (${lltData.verse_count} verses)`);
