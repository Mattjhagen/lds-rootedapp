#!/usr/bin/env node
/**
 * Bible Comparison Page Generator (CSV-based, no native deps)
 * Usage: node bible/engine/generate.js genesis 2
 */

const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

const args = process.argv.slice(2);
if (args.length < 2) {
  console.log('Usage: node bible/engine/generate.js <book-slug> <chapter>');
  process.exit(1);
}

const [bookSlug, chapterStr] = args;
const chapter = parseInt(chapterStr, 10);
const bookTitle = bookSlug.charAt(0).toUpperCase() + bookSlug.slice(1);

const diffPath = path.join(__dirname, 'differences', `${bookSlug}-${chapter}.json`);
const templatePath = path.join(__dirname, 'template.html');
const csvPath = path.join(__dirname, '../../data/lds-scriptures/csv/lds-scriptures.csv');
const outputDir = path.join(__dirname, '..', bookSlug, String(chapter));
const outputPath = path.join(outputDir, 'index.html');

if (!fs.existsSync(diffPath)) {
  console.error(`Difference file not found: ${diffPath}`);
  process.exit(1);
}

const diffData = JSON.parse(fs.readFileSync(diffPath, 'utf8'));
const template = fs.readFileSync(templatePath, 'utf8');

// Read and parse CSV
const csvContent = fs.readFileSync(csvPath, 'utf8');
const records = parse(csvContent, {
  columns: true,
  skip_empty_lines: true
});

// Filter for this book + chapter
const verses = records.filter(r => 
  r.book_title.toLowerCase() === bookTitle.toLowerCase() && 
  parseInt(r.chapter_number) === chapter
);

if (verses.length === 0) {
  console.error(`No verses found for ${bookTitle} ${chapter}`);
  process.exit(1);
}

// Build standard verses HTML
let standardVerses = '';
verses.forEach(v => {
  standardVerses += `<div class="verse-row"><span class="verse-num">${v.verse_number}</span><span>${v.scripture_text}</span></div>\n`;
});

// Build LDS verses with highlights
let ldsVerses = '';
const diffs = diffData.differences || [];

verses.forEach(v => {
  let text = v.scripture_text;
  const verseDiffs = diffs.filter(d => d.verse === parseInt(v.verse_number));

  verseDiffs.forEach(diff => {
    if (diff.highlight_words) {
      diff.highlight_words.forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        const key = word.toLowerCase().replace(/\s+/g, '-');
        text = text.replace(regex, `<span class="diff-word">${word}<span class="asterisk" onclick="showDiff('${key}')">*</span></span>`);
      });
    }
  });

  ldsVerses += `<div class="verse-row"><span class="verse-num">${v.verse_number}</span><span>${text}</span></div>\n`;
});

// Build diffs JSON for popups
const diffsJson = {};
diffs.forEach(d => {
  if (d.highlight_words && d.highlight_words.length > 0) {
    const key = d.highlight_words[0].toLowerCase().replace(/\s+/g, '-');
    diffsJson[key] = d.explanation;
  }
});

// Replace placeholders
let html = template
  .replace(/{{BOOK}}/g, bookTitle)
  .replace(/{{BOOK_SLUG}}/g, bookSlug)
  .replace(/{{CHAPTER}}/g, chapter)
  .replace(/{{BOOK_LONG}}/g, diffData.book_long || bookTitle)
  .replace(/{{COMMENTARY}}/g, diffData.commentary || 'Comparison of standard KJV text with LDS interpretive differences.')
  .replace(/{{STANDARD_VERSES}}/g, standardVerses)
  .replace(/{{LDS_VERSES}}/g, ldsVerses)
  .replace(/{{DIFFS_JSON}}/g, JSON.stringify(diffsJson));

// Ensure output directory exists
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, html);

console.log(`Generated: ${outputPath} (${verses.length} verses)`);
