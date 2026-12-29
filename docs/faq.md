# Frequently Asked Questions

### Does it really work offline with no build step?

Yes. All HTML, CSS, JavaScript, SVG layout code, and catalog JSON live inside
`index.html`. You only need internet access when clicking out to external lab sites or
viewing docs hosted online.

### Do I need Node.js, npm, or Docker to use it?

No. Node.js 22+ is only used by contributors running `node scripts/validate.mjs` (and
by GitHub Actions CI).

### Why are there 1,426 catalog records if `wvulnlabs-roadmap` lists 712?

`sourceLabDB` merges two historical catalog snapshots: `714` records from the earlier
Web Vulnerability Lab OS HTML snapshot and `712` records from `wvlabos(3).zip` (653
unique URLs across the combined 1,426 rows). You can inspect potential duplicates via
**Training HQ → Catalog integrity desk → Run duplicate review**.

### Are the `verified` tags live-checked?

No. `verified`, `unverified`, and `composed` come from the imported catalog metadata.
This standalone HTML file cannot make live availability checks without a backend.

### Why do topic lab counts differ between the sidebar and Path + Auto Planner?

The sidebar and Full Topic Page match entries strictly through `topicLabTaxonomy`
tags. **Path + Auto Planner** additionally matches topic names, IDs, and domain words
across lab fields, producing a broader candidate queue.

### Does marking a lab "Done" or "Mastered" verify my solve on PortSwigger / HTB?

No. Completion, mastery states, and calendar checkmarks are strictly self-reported
local records saved in browser `localStorage`.

### How is this different from WvulnLabs?

Web Security Atlas is the lightweight, zero-backend, visual map + local study OS you
can run anywhere from a single HTML file or GitHub Pages.
[WvulnLabs](https://github.com/VarshSec/wvulnlabs-roadmap) is the full-stack React 19 +
Cloudflare Pages + D1 workbench with user accounts, server-timed sessions, hint logs,
and database-backed spaced reviews.

### Does it work on mobile?

Yes. The layout adapts below `1050px`, `950px`, `900px`, `760px`, and `560px`, and we
verified zero horizontal overflow at `390×844` in headless Chrome.
