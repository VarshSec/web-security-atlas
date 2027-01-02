<div align="center">

<a href="https://varshsec.github.io/web-security-atlas/"><img src="public/banner.svg" alt="Web Security Atlas 3.01 — All web security labs. One combined platform." width="100%" /></a>

### All web security labs. One combined platform.

An open-source, zero-dependency hub that unifies **1,426 catalog records** and
**86 curated practice entries** across **PortSwigger Academy, OWASP Juice Shop,
WebGoat, DVWA, bWAPP, OverTheWire Natas, SQLi Labs, TryHackMe, Hack The Box Academy,
PentesterLab, Hacker101, Root-Me, picoCTF, crAPI**, and more — organized onto a
**52-topic interactive vulnerability atlas** with **Training HQ**, a **Study
Calendar**, and a **Linear Path + Auto Planner**.

[**Launch Live App ↗**](https://varshsec.github.io/web-security-atlas/) · [Included Platforms](#all-included-platforms) · [Docs](docs/README.md) · [Features](#what-it-does) · [Architecture](#architecture) · [Contributing](#contributing)

[![Validation](https://img.shields.io/badge/validation-passing-3ee58f)](scripts/validate.mjs)
[![Pages](https://img.shields.io/badge/GitHub%20Pages-live-3ee58f?logo=github&logoColor=white)](https://varshsec.github.io/web-security-atlas/)
[![Release](https://img.shields.io/github/v/release/VarshSec/web-security-atlas?color=3ee58f&label=release)](https://github.com/VarshSec/web-security-atlas/releases)
[![License](https://img.shields.io/badge/license-MIT-3ee58f)](LICENSE)
[![Stars](https://img.shields.io/github/stars/VarshSec/web-security-atlas?color=3ee58f&label=stars)](https://github.com/VarshSec/web-security-atlas/stargazers)
[![Forks](https://img.shields.io/github/forks/VarshSec/web-security-atlas?color=3ee58f&label=forks)](https://github.com/VarshSec/web-security-atlas/forks)
[![Issues](https://img.shields.io/github/issues/VarshSec/web-security-atlas?color=3ee58f&label=issues)](https://github.com/VarshSec/web-security-atlas/issues)
[![Last commit](https://img.shields.io/github/last-commit/VarshSec/web-security-atlas?color=3ee58f)](https://github.com/VarshSec/web-security-atlas/commits/main)

![HTML5](https://img.shields.io/badge/HTML5-single%20file-e34f26?logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla%20JS-zero%20dependencies-f7df1e?logo=javascript&logoColor=black)
![Offline](https://img.shields.io/badge/offline--first-localStorage-3ee58f)
![Platforms](https://img.shields.io/badge/platforms-19%20indexed%20%2B%206%20tracks-e5ad4b)
![Topics](https://img.shields.io/badge/topics-52%20across%207%20tiers-77b8ff)
![Catalog](https://img.shields.io/badge/catalog-1%2C426%20records-c6a2ff)

</div>

---

## Navigate

| Start here | Learn the system | Work on it |
| --- | --- | --- |
| [Live app](https://varshsec.github.io/web-security-atlas/) | [Architecture](docs/ARCHITECTURE.md) | [Contributing](#contributing) |
| [All included platforms](#all-included-platforms) | [Catalog breakdown](docs/CATALOG.md) | [Changelog](CHANGELOG.md) |
| [Quick start](#quick-start) | [Security model](docs/security.md) | [FAQ](#faq) |
| [Screenshots](#screenshots) | [Companion: WvulnLabs](https://github.com/VarshSec/wvulnlabs-roadmap) | [Known limitations](#known-limitations) |

## Overview

Web security practice is fragmented across two dozen separate sites. PortSwigger has
Web Security Academy; OWASP maintains Juice Shop, WebGoat, crAPI, and Mutillidae;
classic labs live in DVWA, bWAPP, SQLi Labs, and XVWA; wargames and CTFs live across
OverTheWire Natas, TryHackMe, Hack The Box Academy, PentesterLab, Root-Me,
Hacker101, and picoCTF. Learners spend more time managing browser tabs than building
skill.

**Web Security Atlas 3.01 combines them into one unified workspace** inside a single,
offline-capable HTML file:

| | |
| --- | --- |
| **One combined lab hub** | **1,426** catalog records (`653` unique URLs) across **19 indexed platforms** plus **6 additional platforms & tracks** in the curated library (`86` entries) — searchable by topic, difficulty tier, platform, and must-solve status |
| **Interactive vulnerability atlas** | **52** topics across **7** learning tiers and **7** domains with **176** directed learning links, pan/zoom, Guided Path, and Focus Map mode |
| **Training HQ** | **5** cross-platform campaign routes, **6** rotating daily side quests, a recon-to-report mission generator, domain skill constellation, and field notebook |
| **Study Calendar** | Local 7-day weekly scheduler with one-click *Build My Week*, custom sessions, and spaced-review checkpoints |
| **Linear Path + Auto Planner** | Sequential per-topic learning route combining labs across platforms with a 5-stage mastery ladder and adaptive daily queues |
| **Zero setup** | Pure HTML/CSS/JS — no framework, no bundler, no backend, no accounts, no telemetry |

> **One unified index, legal targets only:** Web Security Atlas organizes, maps, and
> sequences links to legal training labs and open-source vulnerable apps into one
> combined platform. External hosted labs and local Docker targets still execute on
> their respective platforms; this app never scans, proxies, or sends traffic to any
> target.

## All included platforms

Instead of picking one vendor or hopping between 20 bookmarks, **Web Security Atlas**
maps labs from **19 platforms in the unified `sourceLabDB` catalog (1,426 records)**
plus **6 more platforms & tracks in the curated `labDatabase` directory (86 entries)**
directly onto every vulnerability node:

### Primary unified catalog (`sourceLabDB` — 1,426 records across 19 platforms)

| Platform | Records | Focus & environment |
| --- | ---: | --- |
| [**PortSwigger Web Security Academy**](https://portswigger.net/web-security) | 482 | Interactive hosted web & API security labs (`portswigger-academy` + `zip-portswigger`) |
| [**OWASP WebGoat**](https://owasp.org/www-project-webgoat/) | 297 | Guided Java lessons for core OWASP web vulnerabilities (local / Docker) |
| [**OWASP Juice Shop**](https://owasp.org/www-project-juice-shop/) | 245 | Modern deliberately vulnerable JS/Node web & API challenge suite (local / Docker / demo) |
| [**bWAPP**](http://www.itsecgames.com/) | 128 | Buggy Web Application — 100+ classic PHP web vulnerability exercises (local) |
| [**OverTheWire Natas**](https://overthewire.org/wargames/natas/) | 73 | Progressive server-side web security wargame levels (`natas0`–`natas34`) |
| [**SQLi Labs**](https://github.com/Audi-1/sqli-labs) | 69 | Dedicated SQL injection practice environment (error, UNION, blind, second-order) |
| [**OWASP Mutillidae II**](https://github.com/webpwnized/mutillidae) | 48 | Deliberately vulnerable PHP/MySQL training target mapped to OWASP Top 10 |
| [**DVWA (Damn Vulnerable Web App)**](https://github.com/digininja/DVWA) | 45 | Multi-difficulty PHP/MySQL vulnerability sandbox (low → impossible) |
| [**XVWA**](https://github.com/s4n7h0/xvwa) | 19 | Xtreme Vulnerable Web Application in PHP/MySQL |
| [**Google XSS Game**](https://xss-game.appspot.com/) | 7 | Interactive client-side XSS challenge series |
| [**TryHackMe**](https://tryhackme.com/) | 2 | Guided hands-on security rooms (free & freemium) |
| [**Hacker101 CTF**](https://ctf.hacker101.com/) | 2 | Free web-focused CTF targets and flag challenges |
| [**vAPI**](https://github.com/roottusk/vapi) | 2 | Deliberately vulnerable REST API exercises mapped to OWASP API Top 10 |
| [**VulnHub**](https://www.vulnhub.com/) | 2 | Downloadable vulnerable VM labs (`Mr-Robot`, `Basic Pentesting 1`) |
| [**Websec.fr**](https://websec.fr/) | 1 | Code-level web exploitation challenge |
| [**Root-Me**](https://www.root-me.org/en/Challenges/) | 1 | Community web-client & web-server challenges |
| [**DVGA (Damn Vulnerable GraphQL App)**](https://github.com/dolevf/Damn-Vulnerable-GraphQL-Application) | 1 | Purpose-built vulnerable GraphQL implementation |
| [**Google Gruyere**](https://google-gruyere.appspot.com/) | 1 | Classic codelab covering XSS, XSRF, and server flaws |
| [**OWASP crAPI**](https://github.com/OWASP/crAPI) | 1 | Completely Ridiculous API — modern REST/API & business-logic vulnerabilities |

### Additional platforms & references in the Quick Lab Library (`labDatabase` — 86 entries)

- [**Hack The Box Academy**](https://academy.hackthebox.com/) — free and paid guided security modules
- [**PentesterLab**](https://pentesterlab.com/exercises) — structured web exploitation exercises (free & pro tracks)
- [**picoCTF**](https://picoctf.org/) — free web exploitation CTF challenges
- [**OWASP Security Shepherd**](https://github.com/OWASP/SecurityShepherd) — gamified web & mobile security training platform
- [**VAmPI**](https://github.com/erev0s/VAmPI) — intentionally vulnerable OpenAPI/REST API lab
- [**OverTheWire Krypton**](https://overthewire.org/wargames/krypton/) — cryptography prerequisite wargame
- **Standards & references:** [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/), [OWASP API Security Project](https://owasp.org/www-project-api-security/), [OWASP Top 10](https://owasp.org/www-project-top-ten/), and [MDN HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP)

<details>
<summary><b>How Web Security Atlas compares to single-platform tracking & scattered bookmarks</b></summary>

<br/>

| | 20 browser tabs & spreadsheets | Single-platform track | **Web Security Atlas 3.01** |
| --- | --- | --- | --- |
| Cross-platform coverage | Manual | 1 vendor only | **19 indexed platforms + 6 library tracks** |
| Vulnerability-first ordering | None | Platform-specific | **52 topics across 7 tiers & 176 links** |
| Combined search & tier filters | Ctrl+F | Per-site only | **Unified filter by topic, tier, level & platform** |
| Daily queue & weekly schedule | Manual | None | **Built-in Path + Auto Planner & Study Calendar** |
| Offline portability | Broken links | Requires account | **Single `index.html` file, zero dependencies** |

</details>

## Why it exists

Security learners rarely fail from a lack of free labs — they stall from **decision
fatigue** and **missing structure**:

1. **Where do I start?** Tier 1–7 ordering keeps HTTP, browser security, Burp
   workflow, and recon in front of advanced chaining.
2. **How do topics relate?** Directed graph edges show how sessions feed into auth,
   CSRF, and JWT — or how protocol trust leads to Host header attacks, cache poisoning,
   and request smuggling.
3. **What should I solve next?** *Path + Auto Plan*, *Training HQ*, and *Study
   Calendar* turn the catalog into concrete, realistic sessions instead of endless
   tabs.

## Screenshots

<div align="center">

**Interactive Atlas — 52 nodes across 7 tiers with live topic & lab inspector**

<a href="screenshots/atlas.png"><img src="screenshots/atlas.png" alt="Web Security Atlas interactive map with SQL Injection selected" width="100%" /></a>

**Training HQ — operator workspace, campaigns, side quests & mission generator**

<a href="screenshots/training-hq.png"><img src="screenshots/training-hq.png" alt="Training HQ workspace with campaign map and daily side quest" width="100%" /></a>

</div>

<details>
<summary><b>More screenshots</b> — Topic Page, Linear Path + Auto Planner, Study Calendar, Lab Library</summary>

<br/>

| Full vulnerability page | Linear Path + Auto Planner |
| --- | --- |
| <a href="screenshots/topic-page.png"><img src="screenshots/topic-page.png" alt="SQL Injection full detail page with tiered labs and analyst notes" width="100%" /></a> | <a href="screenshots/path-planner.png"><img src="screenshots/path-planner.png" alt="Linear Path and Auto Planner showing a generated daily queue" width="100%" /></a> |

| Study Calendar (draft week generated) | Free Web Security Lab Library |
| --- | --- |
| <a href="screenshots/study-calendar.png"><img src="screenshots/study-calendar.png" alt="Weekly Study Calendar with auto-drafted practice and review sessions" width="100%" /></a> | <a href="screenshots/lab-library.png"><img src="screenshots/lab-library.png" alt="Searchable Free Web Security Lab Library showing 1,426 catalog records" width="100%" /></a> |

</details>

> Captured directly from `index.html` at 1440×900 with headless Chrome.

## What it does

<details open>
<summary><b>Interactive SVG Atlas</b> — 52 topics, 7 tiers, 7 domains, 176 learning links</summary>

<br/>

- Explore **52 web security topics** spanning Foundations, Server-side, Client-side,
  Identity & Access, API & Modern Apps, Advanced / Logic, and AI / LLM.
- Click any node to highlight connected prerequisites and follow-ups, inspect learning
  objectives, and load matched labs right in the sidebar.
- Pan by dragging, zoom with scroll or controls, use **Fit all** or **Focus map**,
  toggle **Guided Path** for the recommended starter sequence, and search or filter by
  tier and domain.
- Keyboard-accessible SVG nodes (`tabindex`, `role="button"`, double-click or Enter
  to open the full page) and **Export Map JSON**.

</details>

<details>
<summary><b>Full Vulnerability Detail Pages</b> — objectives, workflow, tiers & local notes</summary>

<br/>

- Open a focused dialog for any topic with learning objectives, practical workflow,
  related-concept quick navigation, and testing boundaries.
- Filter topic labs by **4 progression tiers** (*Warm-up, Core, Advanced, Expert*) and
  *Must-solve vs Recommended*.
- Save analyst field notes locally per topic (`wsa-topic-note-v1:<topicId>`).

</details>

<details>
<summary><b>Training HQ</b> — cyber range cockpit for structured practice</summary>

<br/>

- **5 campaign routes:** *Web hunter starter*, *Bug bounty workflow*, *API
  authorization*, *Advanced chaining*, and *Report & remediation*.
- **6 rotating daily side quests** with reroll and completion tracking.
- **Recon-to-report mission generator:** 8 focus domains × 3 difficulty levels with
  one-click copy.
- **Skill constellation:** domain-level progress bars computed from completed local
  entries.
- **Field notebook, duplicate review desk, and progress JSON export.**

</details>

<details>
<summary><b>Study Calendar</b> — realistic weekly scheduling with review checkpoints</summary>

<br/>

- 7-day weekly grid with previous/next/this-week navigation.
- **Build My Week** drafts a spread-out schedule from unfinished lower-tier and
  must-solve candidates, inserting review checkpoints.
- Add custom `lab`, `review`, or `brief` sessions (15 / 25 / 45 / 60 min) and toggle
  completion locally (`wsa.studyCalendar.v1`).

</details>

<details>
<summary><b>Linear Path + Auto Planner</b> — sequential roadmap & 5-stage mastery ladder</summary>

<br/>

- Arranges matching labs for a chosen vulnerability in linear order across 3 stages
  (*01 Learn → 02 Practice → 03 Prove*).
- Self-tracked 5-stage mastery ladder: *Not started → Attempted → Solved with hints →
  Solved independently → Mastered*.
- Generates a daily queue of 3–8 labs prioritizing unfinished and must-solve
  candidates with estimated study minutes (`wsa.pathPlanner.v2`).

</details>

<details>
<summary><b>Lab Library & Merged Catalog</b> — 1,426 records across 19 platforms</summary>

<br/>

- Filter by text, topic, level, and platform across the merged **Web Vulnerability Lab
  OS** (`714`) and **`wvlabos(3).zip`** (`712`) catalogs (`653` unique URLs).
- Also embeds the 86-entry `labDatabase` curated platform reference list.
- Full breakdown of record types, `urlRole`, metadata labels, and platform counts in
  [docs/CATALOG.md](docs/CATALOG.md).

</details>

## Companion project: Atlas vs WvulnLabs

Web Security Atlas 3.01 shares the **`wvlabos` 712-target catalog lineage** with
[**WvulnLabs**](https://github.com/VarshSec/wvulnlabs-roadmap). Pick the one that fits
your workflow — or use both together:

| | **Web Security Atlas 3.01** (this repo) | [**WvulnLabs**](https://github.com/VarshSec/wvulnlabs-roadmap) |
| --- | --- | --- |
| Best for | Seeing the whole map, planning offline, zero setup | Measuring real time, hints, mastery & reviews in a DB |
| Stack | Single HTML file (Vanilla JS + SVG) | React 19 + TypeScript + Cloudflare Pages + D1 |
| Storage | Browser `localStorage` | Multi-user SQLite (Cloudflare D1) |
| Accounts & sync | None (100% local) | Self-hosted PBKDF2 auth + session cookies |
| Hosting | GitHub Pages or double-click `index.html` | Cloudflare Pages + Wrangler |
| Cost | Free / offline | Free tier / local SQLite |

## Catalog at a glance

| Metric | Count |
| --- | --- |
| Vulnerability topics | **52** (across 7 tiers & 7 domains) |
| Directed graph edges | **176** (134 unique undirected pairs) |
| Merged `sourceLabDB` records | **1,426** (`1,365` LAB · `36` POOL · `13` HUNT · `5` CHAIN · `4` WARGAME · `3` ASSESSMENT) |
| Unique catalog URLs | **653** (`1,230` HTTPS · `196` HTTP · `0` empty) |
| Distinct `sourceLabDB` platforms | **19** (across 24 raw `platformId` keys) |
| Quick curated `labDatabase` entries | **86** (`56` PortSwigger · `30` platforms/tracks incl. HTB Academy, PentesterLab, picoCTF, Security Shepherd, VAmPI, Krypton) |
| Topics mapped via `topicLabTaxonomy` | **52 / 52** (`1,328 / 1,426` catalog rows matched) |

Full audited tables live in [docs/CATALOG.md](docs/CATALOG.md).

## Architecture

```mermaid
flowchart LR
  subgraph SingleFile["index.html — Zero-dependency standalone app"]
    Map["SVG Atlas<br/>52 topics · 176 links"]
    Views["Topic Pages · Lab Library<br/>Training HQ · Calendar · Path Planner"]
    Catalog[("Embedded JSON<br/>1,426 records · 86 curated")]
    LS[("Browser localStorage<br/>4 key namespaces")]
  end

  Catalog --> Map
  Catalog --> Views
  Map --> Views
  Views --> LS
  Views -->|HTTPS links| External["Legal Training Platforms<br/>PortSwigger · OWASP · DVWA · Natas · etc."]
```

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the exact `localStorage` schema,
matching differences, script layout, and heuristic details.

## Quick start

### Use it live

Open **<https://varshsec.github.io/web-security-atlas/>** — no install required.

### Run it offline

```bash
git clone https://github.com/VarshSec/web-security-atlas.git
cd web-security-atlas
# Open index.html directly in your browser, OR serve locally:
python -m http.server 8080
```

### Validate integrity (contributors)

Requires Node.js 22+ (no `npm install` needed):

```bash
node scripts/validate.mjs
```

More setup tips and GitHub Pages fork instructions:
[docs/getting-started.md](docs/getting-started.md).

## Project structure

```text
web-security-atlas/
├── .github/            Issue templates and PR template
├── docs/               Architecture, catalog audit, getting started, security, FAQ
│   ├── ci.yml.example  Ready-to-enable GitHub Actions CI workflow (Node 22)
│   └── originals/      Unmodified Web_Security_Atlas_3.01_FINAL.html archive
├── public/             SVG banner, app icon logo, and 1200×630 Open Graph image
├── screenshots/        Verified desktop captures (1440×900)
├── scripts/            validate.mjs — zero-dependency syntax, DOM & catalog check
├── index.html          Complete standalone application served on GitHub Pages
├── CHANGELOG.md        Release notes (Keep a Changelog / SemVer)
├── CONTRIBUTING.md     Contribution guide
├── CODE_OF_CONDUCT.md  Contributor Covenant 2.1
├── SECURITY.md         Private reporting policy & local-first security properties
├── SUPPORT.md          Help and issue routing
└── LICENSE             MIT License
```

## Known limitations

Keeping the README honest — here is what this release does **not** claim to do:

1. **No live link verification.** Status labels (`verified`: 1,298 · `unverified`: 123
   · `composed`: 5) come from imported catalog metadata; the static app cannot probe
   external lab uptime.
2. **Duplicate records remain.** `sourceLabDB` merges two snapshots (`714` + `712` =
   `1,426` rows, `653` unique URLs). Use *Training HQ → Run duplicate review* to spot
   overlaps.
3. **Separate `localStorage` namespaces.** Completion state in *Training HQ*
   (`web-security-atlas-learning-os-v1`), *Study Calendar* (`wsa.studyCalendar.v1`),
   and *Linear Path + Auto Planner* (`wsa.pathPlanner.v2`) are not yet synchronized
   into a single store.
4. **Heuristic tiers and missing difficulties.** `598 / 1,426` catalog entries have no
   `difficulty` field, so lab tiering and *Must-Solve* flags are metadata heuristics,
   not official rankings.
5. **Single-file payload.** `index.html` is ~1.14 MB uncompressed (~200–300 KB
   gzipped over HTTPS) because the entire catalog is bundled for offline use.
6. **Self-reported progress.** Marking a lab done or mastered records your local
   checklist only; it never verifies completion on PortSwigger, HTB, or TryHackMe.
7. **Broader matcher in Path + Auto Planner.** Its `matching()` function searches
   names and domains beyond `topicLabTaxonomy`, yielding larger counts than the
   sidebar inspector.

## Roadmap

- Unify completion and mastery state across *Training HQ*, *Study Calendar*, and
  *Linear Path + Auto Planner*.
- Deduplicate overlapping `zip-*` / canonical `platformId` catalog records while
  preserving provenance.
- Add full-app JSON backup/restore covering all four `localStorage` namespaces.
- Legend collapse toggle and enhanced fullscreen Focus Mode refinements (next minor
  version).
- Optional external-link health report generated via scheduled workflow.

## FAQ

<details>
<summary>Does it send any data to a server?</summary>

<br/>

No. There is no backend, no analytics, no telemetry, and no external JavaScript loaded
at runtime. All state stays inside your browser's `localStorage`.

</details>

<details>
<summary>Why are there 1,426 records instead of 712?</summary>

<br/>

`sourceLabDB` merges the Web Vulnerability Lab OS HTML snapshot (`714` rows) with the
`wvlabos(3).zip` snapshot (`712` rows). Across both, there are `653` unique URLs and
`19` distinct platforms.

</details>

<details>
<summary>Does it work on mobile?</summary>

<br/>

Yes. Layouts adapt cleanly down to phone widths with zero horizontal overflow verified
at `390×844` in headless Chrome.

</details>

<details>
<summary>Do I need Node.js to run it?</summary>

<br/>

No. Just open `index.html` or visit the live GitHub Pages URL. Node.js 22+ is only
needed to run `node scripts/validate.mjs`.

</details>

More answers: [docs/faq.md](docs/faq.md).

## Contributing

Contributions are welcome — broken links, taxonomy fixes, deduplication, accessibility
polish, and clearer docs are all great places to start.

- Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Run `node scripts/validate.mjs` before opening a PR.
- Keep the app zero-dependency, offline-capable, and limited to legal training links.
- Report security issues privately via [SECURITY.md](SECURITY.md).

| I want to… | Go to |
| --- | --- |
| Launch the live Atlas | [varshsec.github.io/web-security-atlas](https://varshsec.github.io/web-security-atlas/) |
| Report a bug | [Bug report](https://github.com/VarshSec/web-security-atlas/issues/new?template=bug_report.yml) |
| Request a feature | [Feature request](https://github.com/VarshSec/web-security-atlas/issues/new?template=feature_request.yml) |
| Get help | [SUPPORT.md](SUPPORT.md) |
| Report a vulnerability | [Private advisory](https://github.com/VarshSec/web-security-atlas/security/advisories/new) |

## Security

- Passive, local-first study app — zero network requests at runtime, zero credentials,
  zero telemetry.
- Output escaping via `esc()` / `hqEsc()` and automated CI checks rejecting unsafe
  href schemes and non-HTTP(S) catalog URLs.
- Never store real credentials, tokens, or sensitive client data in browser notes.

Read [SECURITY.md](SECURITY.md) before reporting a security problem.

## License

MIT © 2026 VarshSec / Web Security Atlas. See [LICENSE](LICENSE).

Linked labs, documentation, and challenges belong to their respective owners and
trademarks. This repository indexes metadata and links only and does not redistribute
third-party lab content.

## Acknowledgements

- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OWASP](https://owasp.org) (Top 10, WSTG, API Security, Juice Shop, WebGoat, crAPI,
  Mutillidae, Security Shepherd)
- [DVWA](https://github.com/digininja/DVWA),
  [OverTheWire Natas](https://overthewire.org/wargames/natas/),
  [bWAPP](http://www.itsecgames.com/),
  [SQLi Labs](https://github.com/Audi-1/sqli-labs),
  [XVWA](https://github.com/s4n7h0/xvwa),
  [DVGA](https://github.com/dolevf/Damn-Vulnerable-GraphQL-Application),
  [vAPI](https://github.com/roottusk/vapi),
  [Google XSS Game](https://xss-game.appspot.com/),
  [Google Gruyere](https://google-gruyere.appspot.com/),
  [Hacker101](https://www.hacker101.com/),
  [Root-Me](https://www.root-me.org/),
  [TryHackMe](https://tryhackme.com/),
  [VulnHub](https://www.vulnhub.com/), and
  [Websec.fr](https://websec.fr/)
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [WvulnLabs](https://github.com/VarshSec/wvulnlabs-roadmap) — companion full-stack
  practice workbench

<div align="center">

**If Web Security Atlas helps you learn faster, a star helps other learners find it.**

[![Star](https://img.shields.io/badge/★%20Star%20this%20repository-3ee58f?style=for-the-badge)](https://github.com/VarshSec/web-security-atlas/stargazers)

</div>
