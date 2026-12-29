# Architecture

Web Security Atlas 3.01 is intentionally built as a **single, zero-dependency,
offline-capable HTML application** (`index.html`, ~1.14 MB uncompressed). There is no
framework, bundler, CDN script, backend server, or external database.

## High-level design

```mermaid
flowchart TB
  subgraph Browser["Single HTML Document (index.html)"]
    Atlas["Interactive SVG Atlas<br/>52 topics · 7 tiers · 176 edges"]
    Detail["Full Topic Page<br/>Objectives · Workflow · Tiered labs · Notes"]
    Lib["Lab Library Overlay<br/>1,426 catalog records"]
    HQ["Training HQ<br/>5 campaigns · Quests · Mission briefs · Skills"]
    Cal["Study Calendar<br/>7-day draft planner · Spaced review"]
    PP["Linear Path + Auto Planner<br/>5-stage mastery ladder · Daily queue"]
    Data[("Embedded Data<br/>topics · sourceLabDB · labDatabase · topicLabTaxonomy")]
    Store[("Browser localStorage<br/>4 independent key namespaces")]
  end

  Data --> Atlas
  Data --> Detail
  Data --> Lib
  Data --> HQ
  Data --> Cal
  Data --> PP
  Atlas --> Store
  Detail --> Store
  HQ --> Store
  Cal --> Store
  PP --> Store
```

## Script blocks

`index.html` contains three inline `<script>` blocks:

1. **Startup error boundary** — registers global `error` and `unhandledrejection`
   listeners to surface unexpected runtime failures in `#startupError`.
2. **Core Atlas, Catalog, LearningOS, Training HQ, Topic Pages, and Study Calendar** —
   defines the 52 `topics`, 86 `labDatabase` entries, 1,426 `sourceLabDB` entries, 30
   `sourcePlatformNames` labels, 52 `topicLabTaxonomy` mappings, SVG layout/pan/zoom
   engine, `LearningOS` state module, Training HQ workspace, Topic Detail dialog, and
   weekly Study Calendar.
3. **Linear Path + Auto Planner (`#pathPlannerOverlay`)** — a self-contained IIFE
   module providing sequential topic paths, a 5-stage mastery ladder, and daily queue
   generation.

## Client-side persistence (`localStorage`)

All user state stays in the browser under four separate key namespaces:

| Key | Owner | Stores |
| --- | --- | --- |
| `web-security-atlas-learning-os-v1` | `LearningOS` / Training HQ | Completed lab IDs, bookmarked lab IDs, legacy notes, checked links, field notebook, quest state |
| `wsa-topic-note-v1:<topicId>` | Full Topic Page | Per-topic analyst field notes |
| `wsa.studyCalendar.v1` | Study Calendar | Scheduled sessions, custom tasks, duration, type (`lab`, `review`, `brief`), completion state |
| `wsa.pathPlanner.v2` | Linear Path + Auto Planner | Selected topic/mode/count, `statuses` map, `masteryLog`, `done`, and `today` queue (also reads legacy `wsa.pathPlanner.v1` on load) |

> Because the three newer overlays evolved independently, completion state is **not
> yet unified** across `LearningOS`, `Study Calendar`, and `Path + Auto Planner`.
> Check [CATALOG.md](CATALOG.md) and the README's *Known limitations* for details.

## Export formats

- **Export Map JSON** (`web-security-atlas.json`): exports the 52-topic atlas graph
  structure.
- **Export my progress JSON** (`web-security-atlas-progress.json` inside Training HQ):
  exports your `LearningOS` local progress state.

## Topic matching differences

- **Sidebar & Full Topic Page (`getNodeLabRows`)** match catalog entries via
  `topicLabTaxonomy[topicId]` taxonomy tags (plus fallback checks), giving tighter,
  topic-specific counts (for example, `184` resources for HTTP & Web Fundamentals and
  `226` for SQL Injection).
- **Linear Path + Auto Planner (`matching()`)** additionally matches topic
  `name`/`id`/`area` substrings across lab metadata fields, so it surfaces a broader
  candidate pool (for example, `428` matching rows for HTTP & Web Fundamentals).

## Tier & priority heuristics

- **Atlas Map tiers (1–7)** represent a suggested learning order, not an official
  certification syllabus.
- **Lab progression tiers (1–4: Warm-up, Core, Advanced, Expert)** and **Must-Solve
  candidates** are computed heuristically from metadata (`difficulty`, `level`,
  `title`, `type`, `urlRole`, and `url`) because `598` of `1,426` entries have an empty
  `difficulty` string.

## Relationship to WvulnLabs

This project and [WvulnLabs](https://github.com/VarshSec/wvulnlabs-roadmap) share the
same `wvlabos` catalog lineage (712 targets from `wvlabos(3).zip`), but serve different
needs:

| Aspect | Web Security Atlas 3.01 | WvulnLabs |
| --- | --- | --- |
| Primary shape | Visual SVG vulnerability map + study OS | Full practice workbench & telemetry tracker |
| Runtime | Single static HTML file (offline) | React 19 + Cloudflare Pages Functions + D1 |
| Persistence | Browser `localStorage` | Multi-user Cloudflare D1 (SQLite) |
| Timing & scoring | Manual mastery checklist | Server-timed sessions, attempts, hints, shared engine |
| Hosting | Double-click locally or GitHub Pages | Cloudflare Pages + Wrangler |
