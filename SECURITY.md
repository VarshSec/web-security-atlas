# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| 3.01 (current `main`) | Yes |
| Earlier snapshots and forks | No |

Only the latest commit on `main` and the latest tagged release receive security fixes.

## Reporting a vulnerability

**Do not open a public issue or pull request for a security problem.**

Use GitHub's private vulnerability reporting form:

<https://github.com/VarshSec/web-security-atlas/security/advisories/new>

Please include:

- the affected commit hash or release tag;
- the relevant section of `index.html` (or `scripts/validate.mjs`);
- clear reproduction steps or a minimal proof of concept;
- the impact (for example, DOM XSS through catalog rendering or unsafe URL handling);
- any suggested fix.

## What to expect

| Stage | Target |
| --- | --- |
| Acknowledgement | within 7 days |
| Initial assessment | within 14 days |
| Fix or mitigation plan | within 30 days, or a status explanation |
| Public advisory after fix | coordinated with the reporter |

This is a single-maintainer project, so these are targets rather than contractual
guarantees.

## Scope

In scope:

- DOM rendering, HTML escaping (`esc`, `hqEsc`), and dynamic attribute sinks in
  `index.html`;
- URL scheme handling for embedded links, exports, and catalog data;
- JSON export/import safety and `localStorage` data handling;
- CI workflow template and validation script (`scripts/validate.mjs`,
  `docs/ci.yml.example`).

Out of scope:

- third-party practice platforms linked from the catalog (report issues directly to
  those site owners);
- external lab availability or upstream HTTP vs HTTPS redirects;
- attacks requiring a user to edit their own local `index.html` or browser storage.

## Local-first security properties

- **No backend, no accounts, no telemetry:** nothing is transmitted to a server by this
  app.
- **No external scripts or CDN assets:** the entire UI runs offline inside `index.html`.
- **Escaping helpers:** rendered dynamic text uses `esc()` / `hqEsc()`.
- **CI URL audit:** `scripts/validate.mjs` rejects `javascript:` / `vbscript:` hrefs,
  `data:` anchors, and non-HTTP(S) catalog URLs.
- **Authorized practice only:** this app is a study map and planner — it never scans,
  proxies, or sends requests to any target.

## Third-party material

The MIT License in [LICENSE](LICENSE) covers the repository's own code, layout, and
documentation. Linked labs, documentation, and challenges belong to their respective
owners and trademarks.
