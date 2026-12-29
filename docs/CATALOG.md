# Catalog Breakdown

All figures below were audited directly against `index.html` using `node
scripts/validate.mjs` and Python analysis. Nothing is estimated or inflated.

## Atlas map (`topics`)

| Metric | Value |
| --- | --- |
| Vulnerability topics | **52** |
| Learning tiers | **7** |
| Security domains | **7** |
| Valid directed learning links | **176** (134 unique undirected pairs) |
| Topics mapped in `topicLabTaxonomy` | **52 / 52** (907 mappings, 267 unique taxonomy tags) |

### Topics by tier

| Tier | Label | Topics |
| --- | --- | --- |
| Tier 1 | Foundations | 4 |
| Tier 2 | Core concepts | 7 |
| Tier 3 | Main classes | 4 |
| Tier 4 | Core exploitation | 4 |
| Tier 5 | Advanced exploitation | 14 |
| Tier 6 | Specialist | 15 |
| Tier 7 | Expert / chaining | 4 |

### Topics by domain

| Domain | Key | Topics |
| --- | --- | --- |
| Server-side | `server` | 15 |
| Advanced / logic | `advanced` | 10 |
| Client-side | `client` | 8 |
| Foundations | `foundation` | 6 |
| Identity & access | `identity` | 6 |
| API & modern apps | `api` | 5 |
| AI / LLM | `llm` | 2 |

## Embedded catalog (`sourceLabDB`)

Merged from two historical snapshots: the **Web Vulnerability Lab OS HTML** catalog
(`714` records) and **`wvlabos(3).zip`** (`712` records).

| Metric | Value |
| --- | --- |
| Total records | **1,426** (all unique `id` values) |
| Unique titles (case-insensitive) | **1,112** |
| Unique URLs | **653** (1,230 `https://`, 196 `http://`, 0 empty, 0 non-HTTP(S)) |
| Matching at least 1 topic taxonomy | **1,328 / 1,426** |
| Passing main `isMustSolve()` heuristic | **1,262** |

### By record `type`

| Type | Count |
| --- | --- |
| `LAB` | 1,365 |
| `POOL` | 36 |
| `HUNT` | 13 |
| `CHAIN` | 5 |
| `WARGAME` | 4 |
| `ASSESSMENT` | 3 |

### By `urlRole`

| Role | Count |
| --- | --- |
| `target` | 1,305 |
| `evidence` | 121 |

### By source `status` label

> These labels are preserved from the imported source catalogs. This standalone static
> app does **not** live-probe external URLs.

| Label | Count |
| --- | --- |
| `verified` | 1,298 |
| `unverified` | 123 |
| `composed` | 5 |

### By `difficulty` metadata

| Value | Count |
| --- | --- |
| *(empty / unlisted)* | 598 |
| `Intermediate` | 377 |
| `Beginner` | 270 |
| `Advanced` | 65 |
| Numeric scale `1`–`6` | 116 (`1`: 13, `2`: 19, `3`: 27, `4`: 26, `5`: 19, `6`: 12) |

### By platform (19 distinct platforms across 24 raw `platformId` keys)

| Platform | Records | Raw `platformId` key(s) |
| --- | --- | --- |
| PortSwigger Web Security Academy | 482 | `portswigger-academy` (279), `zip-portswigger` (203) |
| OWASP WebGoat | 297 | `owasp-webgoat` (264), `zip-webgoat` (33) |
| OWASP Juice Shop | 245 | `zip-juiceshop` (128), `owasp-juice-shop` (117) |
| bWAPP | 128 | `zip-bwapp` (128) |
| OverTheWire Natas | 73 | `zip-overthewire` (39), `overthewire-natas` (34) |
| SQLi Labs | 69 | `zip-sqlilabs` (69) |
| OWASP Mutillidae | 48 | `zip-mutillidae` (48) |
| DVWA | 45 | `zip-dvwa` (25), `dvwa` (20) |
| XVWA | 19 | `zip-xvwa` (19) |
| Google XSS Game | 7 | `zip-googlexss` (7) |
| TryHackMe | 2 | `zip-tryhackme` (2) |
| Hacker101 | 2 | `zip-hacker101` (2) |
| vAPI / VAmPI | 2 | `zip-vapi` (2) |
| VulnHub | 2 | `zip-vulnhub` (2) |
| Websec.fr | 1 | `zip-websec` (1) |
| Damn Vulnerable GraphQL App (DVGA) | 1 | `zip-local` (1) |
| OWASP crAPI | 1 | `zip-owasp` (1) |
| Root-Me | 1 | `zip-rootme` (1) |
| Google Gruyere | 1 | `zip-gruyere` (1) |

*(30 total entries exist in `sourcePlatformNames`; 6 `zip-*` names are declared in the
lookup table with 0 rows currently assigned.)*

## Quick curated library (`labDatabase`)

Alongside `sourceLabDB`, the file preserves an **86-entry** curated quick-reference
list (`65` unique URLs): **56** PortSwigger Academy entries and **30** free/freemium
practice platforms and standards references.

## Training HQ content

- **5 campaign routes:** Web hunter starter (`starter`), Bug bounty workflow
  (`bugbounty`), API authorization (`api`), Advanced chaining (`advanced`), Report &
  remediation (`defense`).
- **6 daily side quests** in the rotating quest list.
- **8 focus domains × 3 difficulty levels** in the mission brief generator.
