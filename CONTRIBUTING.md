# Contributing to Web Security Atlas

Thanks for your interest in improving **Web Security Atlas**. Because the entire
application ships as a single, zero-dependency HTML file (`index.html`), contributions
are easy to inspect, test, and keep clean.

## Before you start

- **Security issues:** do not open a public issue. Read [SECURITY.md](SECURITY.md).
- **Bugs and features:** open an issue first for anything larger than a typo or small
  catalog link fix. Use the provided templates.
- **Questions:** see [SUPPORT.md](SUPPORT.md).

## Local setup

No build step or package manager is required.

```bash
git clone https://github.com/VarshSec/web-security-atlas.git
cd web-security-atlas
node scripts/validate.mjs
```

Open `index.html` directly in your browser — or run a local HTTP server if you want
an isolated `http://localhost` origin for `localStorage`:

```bash
python -m http.server 8080
```

## Good places to contribute

- **Catalog accuracy.** Broken third-party links, duplicate entries, missing
  `difficulty` values, or clearer `topicLabTaxonomy` mappings.
- **Topic notes & objectives.** Tightening remediation guidance, prerequisites, or
  learning objectives in `topics`.
- **Accessibility & UX.** Keyboard navigation, focus management, contrast, mobile
  layout polish, and state-sync improvements between `Training HQ` and `Path + Auto Plan`.
- **Documentation.** Fixing unclear explanations or updating [docs/CATALOG.md](docs/CATALOG.md).

## Pull request guidelines

1. Keep changes focused — one topic or fix per PR.
2. Keep the app **dependency-free and offline-capable**: do not add external CDNs,
   analytics, trackers, or build toolchains unless explicitly discussed in an issue.
3. Preserve `docs/originals/Web_Security_Atlas_3.01_FINAL.html` untouched; apply edits
   to `index.html`.
4. Run `node scripts/validate.mjs` and note what you tested in your browser (including
   whether any console or `startupError` banner appeared).
5. Use only `http://` or `https://` URLs pointing to legitimate, legal training
   resources.
6. Update `README.md`, `docs/`, or `CHANGELOG.md` for user-visible changes.
