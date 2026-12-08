# LDS Rooted — Implementation Plan

**Domain:** `lds.rootedapp.space`  
**GitHub:** `Mattjhagen/lds-rootedapp`  
**Stack:** Static-first web app (HTML/CSS/JS), served via http-server on dedicated port, Cloudflare tunnel (purepulse-r510), same pattern as Rooted Daily.

**Design language (from LLT/Rooted):**
- Deep charcoal / near-black background (`#0a0e12` or `#111827`).
- Warm parchment reading surfaces (`#fdf6ec`, `#faf3e6`).
- Muted green accent (`#4a735d`, `#3d6b4f`).
- Gold footnote accents (`#d4af37`).
- Serif body (`Crimson Text` / `Lora`), Inter sans.
- Bottom-sheet footnote UX, verse-level interactions, sticky nav.
- SEO-friendly static pages where possible; SPA navigation for comparison engine.

**Architecture:**
- `public/` — static assets, index.html, app shell.
- `src/data/` — canonical scripture JSON (public domain KJV + short excerpts only), doctrine modules, citations.
- `src/components/` — reusable UI modules (compare pane, doctrine card, footnote, search, tabs).
- `src/lib/` — search index, cross-reference engine, citation resolver.
- `scripts/` — build/validation scripts (node/python) for ingesting public-domain sources.
- `tests/` — deterministic checks (JSON validity, citation integrity, no placeholder text).

**Data models (Milestone 1):**
- `scripture_passage`: { book, chapter, verse_start, verse_end, text_kjv, text_esv?, source, translation }.
- `lds_passage`: { work, reference, text, note?, source_url? }.
- `doctrine_topic`: { slug, title, christian, lds, bible_refs[], lds_refs[], footnotes[], status }.
- `citation`: { id, kind, source, quote, url, date, confidence, primary }.
- `highlight`: { type: 'agree'|'interpret'|'diff'|'contradict'|'additional', color, explanation }.

**Milestone 1 scope (5 topics, fully sourced):**
1. Nature of God — Trinity vs. LDS Godhead.
2. Jesus Christ — Eternal deity and relation to the Father.
3. Salvation — Grace, works, ordinances, exaltation.
4. Scripture — Biblical canon vs. additional LDS scripture.
5. Great Apostasy & Restoration claims.

Each topic includes: overview, biblical passages (KJV + ESV where public), LDS canonical passages (short), official LDS refs (Topical Guide / Bible Dictionary / D&C / BoM), historic Christian sources (creeds, patristic), expandable source-backed footnotes, balanced analysis, color-coded highlights.

**UI sections (Milestone 1):**
- Scripture Comparison (split-pane, synchronized scroll, translation toggle, verse sheet with footnotes, highlight legend).
- Doctrine Explorer (5 topic cards, expandable, footnote modals).
- Historical Research (First Vision accounts, BoM translation, Book of Abraham papyri, apostasy claim — all with primary sources).
- Debate Prep (select topic → structured guide: strongest arguments, scripture, objections, responses).
- Study Notes (localStorage-backed, exportable).

**Search & cross-reference:**
- In-memory index for passages and topics.
- Clickable refs open the comparison pane with context.
- No external paid APIs; all data local.

**Copyright & integrity:**
- Public-domain KJV, ESV short excerpts with attribution.
- Official LDS short quotations with attribution and links to churchofjesuschrist.org.
- No full copyrighted translations or proprietary study materials.
- Every assertion traceable; "research status" flag on unfinished modules.

**Deployment:**
- Port: 3015 (new, not conflicting with existing sites).
- Tunnel: add `lds.rootedapp.space → http://localhost:3015` to `~/.cloudflared/config.yml`.
- Service: systemd unit `ldsrooted.service` (optional later).
- Static hosting pattern matches Rooted Daily.

**Development workflow:**
- Work in `public/` for immediate static preview.
- `npm run dev` (http-server) or `python3 -m http.server`.
- Tests run on `npm test` (node scripts that validate JSON + required fields).
- Commit only when a module passes validation and has source citations.

**Next after M1:**
- Expand to full 66-book KJV + cross-reference engine.
- Add JST comparisons, Topical Guide integration, Book of Mormon full text (public excerpts), historical timeline.
- User accounts / Supabase sync for saved notes (future).
- Full-text search (Fuse.js or built-in).

**Guiding constraints:**
- Never fabricate scripture, history, or citations.
- Distinguish primary vs. secondary sources.
- Mark research status clearly.
- Prioritize official LDS publications over third-party commentary.
- Distinguish Catholic / Eastern Orthodox / Protestant positions where they differ.
- The objective is truth, not confirmation bias.
