#!/usr/bin/env node
/**
 * Milestone 1 Validation
 * Ensures all doctrine topics have required fields, citations exist, and no placeholder text.
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../src/data');
const DOCTRINE_DIR = path.join(DATA_DIR, 'doctrine');

const REQUIRED_TOPIC_FIELDS = ['slug', 'title', 'status', 'overview', 'christian', 'lds', 'highlights', 'disagreements', 'strongest_christian', 'strongest_lds'];
const REQUIRED_CITATION_FIELDS = ['id', 'kind', 'source', 'quote', 'url', 'date', 'confidence', 'primary'];

let errors = 0;

function fail(msg) {
  console.error('❌', msg);
  errors++;
}

function pass(msg) {
  console.log('✅', msg);
}

// Load citations
const citationsPath = path.join(DATA_DIR, 'citations.json');
if (!fs.existsSync(citationsPath)) {
  fail('citations.json not found');
  process.exit(1);
}
const citationsData = JSON.parse(fs.readFileSync(citationsPath, 'utf8'));
const citations = citationsData.citations || {};

pass('citations.json loaded');

// Validate each doctrine topic
const topics = fs.readdirSync(DOCTRINE_DIR).filter(f => f.endsWith('.json'));

topics.forEach(file => {
  const slug = file.replace('.json', '');
  const topicPath = path.join(DOCTRINE_DIR, file);
  let topic;

  try {
    topic = JSON.parse(fs.readFileSync(topicPath, 'utf8'));
  } catch (e) {
    fail(`${slug}: invalid JSON`);
    return;
  }

  // Check required fields
  REQUIRED_TOPIC_FIELDS.forEach(field => {
    if (!topic[field]) {
      fail(`${slug}: missing required field "${field}"`);
    }
  });

  if (topic.status !== 'complete') {
    fail(`${slug}: status must be "complete" for Milestone 1`);
  }

  // Check no placeholder text
  const jsonStr = JSON.stringify(topic);
  if (jsonStr.includes('TODO') || jsonStr.includes('placeholder') || jsonStr.includes('lorem')) {
    fail(`${slug}: contains placeholder text`);
  }

  // Check highlights have explanations
  if (Array.isArray(topic.highlights)) {
    topic.highlights.forEach((h, i) => {
      if (!h.explanation || h.explanation.length < 20) {
        fail(`${slug}: highlight ${i} missing or too short explanation`);
      }
    });
  }

  // Check citations referenced exist
  const allFootnotes = [
    ...(topic.christian.footnotes || []),
    ...(topic.lds.footnotes || [])
  ];
  allFootnotes.forEach(citId => {
    if (!citations[citId]) {
      fail(`${slug}: citation "${citId}" not found in citations.json`);
    }
  });

  pass(`${slug}: validated`);
});

// Final report
console.log('\n---');
if (errors === 0) {
  console.log('✅ All Milestone 1 validations passed.');
  process.exit(0);
} else {
  console.log(`❌ ${errors} error(s) found.`);
  process.exit(1);
}
