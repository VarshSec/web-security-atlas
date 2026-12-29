# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.1] — 2026-12-29

First public GitHub release and GitHub Pages launch of **Web Security Atlas 3.01**.

### Added

- **Interactive Vulnerability Atlas**: 52 topics arranged across 7 progressive tiers
  and 7 domains with 176 directed learning links, pan/zoom controls, keyboard focus,
  search, tier/domain filters, Focus Map mode, Guided Path highlighting, and JSON map
  export.
- **Full Vulnerability Detail Pages**: dedicated modal views with learning objectives,
  practical workflows, related-topic navigation, tiered lab progression, and local
  analyst field notes (`wsa-topic-note-v1:<topicId>`).
- **Embedded Catalog & Quick Lab Library**: 1,426 merged records from the Web
  Vulnerability Lab OS HTML and `wvlabos(3).zip` catalogs (653 unique URLs across 19
  distinct platforms / 24 raw `platformId` keys), alongside an 86-entry curated
  platform quick list in `labDatabase`.
- **Training HQ**: operator workspace with 5 campaign routes, daily side quests, a
  recon-to-report mission brief generator, domain skill constellation, persistent field
  notebook, duplicate review desk, and JSON progress export.
- **Study Calendar**: local-only 7-day weekly scheduler with auto-drafting ("Build My
  Week"), custom sessions, spaced-review markers, and completion toggles
  (`wsa.studyCalendar.v1`).
- **Linear Path + Auto Planner**: sequential per-topic learning path with a 5-stage
  mastery ladder (*Not started → Attempted → Solved with hints → Solved independently
  → Mastered*) and adaptive daily queue generation (`wsa.pathPlanner.v2`).
- **Repository & Hosting**: GitHub Pages deployment from `main`, zero-dependency
  Node 22 validation script (`scripts/validate.mjs`), ready-to-enable CI workflow
  template (`docs/ci.yml.example`), issue/PR templates, security policy,
  documentation suite, SVG brand assets, and verified desktop screenshots.
- **Head Metadata Polish**: added Open Graph, Twitter Card, description, theme color,
  and inline SVG favicon to `index.html`, while preserving the unmodified source file at
  `docs/originals/Web_Security_Atlas_3.01_FINAL.html`.

### Changed

- Updated the sidebar catalog attribution text in `index.html` from *"Imported from
  your Web Vulnerability Lab OS database"* to *"Imported from the Web Vulnerability Lab
  OS / WvulnLabs catalog"*.

### Fixed

- **Study Calendar candidate loading:** switched `labCandidates()`, `platform` lookup,
  and completion lookup from `window.sourceLabDB` / `window.sourcePlatformNames` /
  `window.LearningOS` (top-level `const` bindings are not attached to `window`) to
  lexical scope checks so **Next best sessions** and **Build My Week** populate
  correctly.
- **Path + Auto Planner topic matching:** removed `t.area` from substring matching in
  `matching()` so `server`-domain topics (such as SQL Injection) no longer pull in
  unrelated labs containing the word `"server"` (for example, SSRF labs). Raised the
  minimum substring length from `> 2` to `> 3`.
- **Path + Auto Planner layout isolation:** scoped `#pathPlannerOverlay main.pp-card`,
  `aside.pp-card`, and `.pp-head` so global Atlas `<main>` / `<header>` / `<aside>`
  styles no longer bleed into the overlay, and changed `#ppMasterySummary` to a clean
  4-column row on desktop (2×2 on mobile).

[3.0.1]: https://github.com/VarshSec/web-security-atlas/releases/tag/v3.0.1
