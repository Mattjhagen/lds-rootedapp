#!/usr/bin/env node
/**
 * Injects chapter navigation into existing Bible HTML files
 */

const fs = require('fs');
const path = require('path');

const bibleDir = path.join(__dirname, '..');

function getChapterLinks(bookSlug, currentChapter, totalChapters) {
  const prev = currentChapter > 1 ? currentChapter - 1 : null;
  const next = currentChapter < totalChapters ? currentChapter + 1 : null;

  const prevLink = prev 
    ? `<a href="/bible/${bookSlug}/${prev}/">← ${bookSlug.charAt(0).toUpperCase() + bookSlug.slice(1)} ${prev}</a>`
    : '<span></span>';

  const nextLink = next
    ? `<a href="/bible/${bookSlug}/${next}/">${bookSlug.charAt(0).toUpperCase() + bookSlug.slice(1)} ${next} →</a>`
    : '<span></span>';

  const center = `<span class="center">${bookSlug.charAt(0).toUpperCase() + bookSlug.slice(1)} · Chapter ${currentChapter} of ${totalChapters}</span>`;

  return `<div class="ch-nav">\n  ${prevLink}\n  ${center}\n  ${nextLink}\n</div>`;
}

function processBook(bookSlug, totalChapters) {
  const bookDir = path.join(bibleDir, bookSlug);
  
  if (!fs.existsSync(bookDir)) return;

  for (let ch = 1; ch <= totalChapters; ch++) {
    const chapterDir = path.join(bookDir, String(ch));
    const htmlPath = path.join(chapterDir, 'index.html');

    if (!fs.existsSync(htmlPath)) continue;

    let html = fs.readFileSync(htmlPath, 'utf8');

    // Remove existing ch-nav if present
    html = html.replace(/<div class="ch-nav">[\s\S]*?<\/div>/, '');

    // Insert new navigation after the subtitle span
    const navHtml = getChapterLinks(bookSlug, ch, totalChapters);
    html = html.replace(
      /(<span style="font-family:var\(--sans\);font-size:0\.9rem;color:var\(--secondary\);">.*?<\/span>)/,
      `$1\n\n    ${navHtml}`
    );

    fs.writeFileSync(htmlPath, html);
    console.log(`Updated navigation: ${bookSlug} ${ch}`);
  }
}

// Genesis has 50 chapters
processBook('genesis', 50);

// Exodus has 40 chapters (we only have up to 40 so far)
processBook('exodus', 40);

console.log('Chapter navigation injection complete.');
