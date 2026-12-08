# LDS Rooted

**https://lds.rootedapp.space**

A rigorous, Scripture-centered comparative study application examining the differences between historic biblical Christianity and the theology of The Church of Jesus Christ of Latter-day Saints (LDS).

## Mission

Equip Christians to understand LDS theology accurately, examine its scriptural foundations, identify theological disagreements, and engage in informed, respectful conversations — without caricature, selective quotation, or fabricated sources.

Truth should withstand honest examination. Approach every person with dignity and Christian charity.

## Milestone 1 (Current)

Five fully-sourced theological topics:

1. **Nature of God** — Trinity vs. LDS Godhead (eternal uncreated being, physical body, heavenly parents, oneness vs. distinct beings).
2. **Jesus Christ** — Eternal deity, relationship to the Father, incarnation, atonement, creator vs. exalted being.
3. **Salvation** — Grace, works, ordinances, baptism, exaltation, becoming like God.
4. **Scripture & Revelation** — 66-book canon vs. Book of Mormon, D&C, Pearl of Great Price, continuing revelation, Joseph Smith.
5. **Great Apostasy & Restoration** — Historical claim of total apostasy, loss of priesthood authority, Joseph Smith's First Vision accounts, restoration of the Church.

Each topic includes:
- Historic Christian position (with Catholic / Eastern Orthodox / Protestant distinctions where relevant).
- Official LDS position (primary Church publications prioritized).
- Biblical passages (KJV + ESV short excerpts, public domain).
- LDS canonical passages (short, attributed).
- Original-language notes where relevant.
- Historical development.
- Strongest arguments on each side.
- Expandable, source-backed footnotes with confidence levels and direct URLs.
- Color-coded highlights with explanations.

## Design

- Deep charcoal background, warm parchment reading surfaces.
- Muted green accent, gold footnote highlights.
- Serif body text, clean sans UI.
- Bottom-sheet footnote UX, synchronized split-pane comparison, sticky navigation.
- Fully responsive (desktop, tablet, mobile).

## Technical

- Static-first web application (no build step required for core viewing).
- All data local; no paid external APIs.
- Searchable in-memory index for passages and topics.
- LocalStorage-backed study notes and bookmarks.
- SEO-friendly public pages with structured data where appropriate.
- Served via http-server behind existing Cloudflare tunnel (purepulse-r510).

## Data Integrity

Every theological assertion is traceable to a primary or secondary source. Research status is marked on every module. Unfinished sections are clearly labeled rather than presented as established scholarship.

Public-domain texts only (KJV, short ESV excerpts with attribution). Official LDS publications cited with links to churchofjesuschrist.org. No full copyrighted translations or proprietary study materials reproduced.

## Development

See `IMPLEMENTATION_PLAN.md` for architecture, data models, and workflow.

Run locally:

```bash
npm install
npm start
# or
python3 -m http.server 3015
```

Open http://localhost:3015

## License

Content and code © 2026 Matt Hagen / PacMac Mobile LLC. All rights reserved. Scripture quotations are from the public domain King James Version or short excerpts of the ESV with attribution. LDS canonical passages are short quotations attributed to their official sources.

## Contributing

This is a research project. Contributions must include verifiable primary sources and pass the integrity checklist in `IMPLEMENTATION_PLAN.md`. No fabricated citations, no selective quotation without context, no partisan framing.

---

**We do not study another person's beliefs to caricature them. We study them to understand what they actually believe, why they believe it, and whether those beliefs are supported by the available evidence.**
