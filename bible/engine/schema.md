# Bible Comparison Engine — Data Schema

Each chapter has a JSON file at:
`bible/engine/differences/<book-slug>-<chapter>.json`

## Schema

```json
{
  "book": "Genesis",
  "chapter": 1,
  "standard_text": [
    { "verse": 1, "text": "In the beginning God created the heaven and the earth." },
    ...
  ],
  "differences": [
    {
      "verse": 1,
      "highlight_words": ["created"],
      "type": "interpret",
      "color": "orange",
      "explanation": {
        "christian": "Creation ex nihilo...",
        "lds": "Organization of existing matter...",
        "sources": "Abraham 3:24; 4:1"
      }
    }
  ],
  "commentary": "System-generated commentary for the whole chapter..."
}
```

## Fields

- `book`: Canonical book name
- `chapter`: Chapter number
- `standard_text`: Array of verses from the imported public-domain dataset
- `differences`: Per-verse word-level highlights with explanations
- `commentary`: Overall chapter-level analysis

This schema allows the generator to produce consistent, high-quality comparison pages.
