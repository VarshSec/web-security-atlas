# Getting Started

## Option 1 — Use the live site (fastest)

Open the hosted GitHub Pages deployment directly:

<https://varshsec.github.io/web-security-atlas/>

Nothing installs, no account is needed, and your progress is stored only in your
browser's `localStorage`.

## Option 2 — Run offline as a single file

Download `index.html` from this repository (or clone the repo) and double-click it in
any modern browser:

```bash
git clone https://github.com/VarshSec/web-security-atlas.git
cd web-security-atlas
```

Because there are zero external runtime dependencies, the Atlas map, topic pages,
Training HQ, Lab Library, Study Calendar, and Linear Path + Auto Planner all work
offline. (Opening linked third-party lab pages requires internet access or a local
Docker lab.)

## Option 3 — Serve over localhost

Some browsers isolate `localStorage` more strictly for `file://` URLs. Serving the
folder over HTTP gives you a stable origin:

```bash
python -m http.server 8080
```

Then open <http://localhost:8080>.

## Recommended first 10 minutes

1. Click **Guided Path** in the header to highlight the starter sequence from HTTP &
   Web Fundamentals through Attack Chaining.
2. Click any node (start with **HTTP & Web Fundamentals** or **SQL Injection**) and
   open **Full vulnerability page ↗** to review objectives, workflow, and tiered labs.
3. Open **Path + Auto Plan**, select a topic, and click **Build today's plan** to
   create a manageable queue (3–8 labs).
4. Open **Study Calendar** and click **Build My Week** to draft a 7-day plan with
   spaced-review checkpoints.
5. Open **Training HQ** to pick one of the 5 campaign routes, roll a daily side quest,
   or generate a practice mission brief.

## Backing up your progress

- From the header: **Export Map JSON** downloads the topic graph (`web-security-atlas.json`).
- From **Training HQ → Catalog integrity desk**: **Export my progress JSON** downloads
  your `LearningOS` progress (`web-security-atlas-progress.json`).
- Because **Study Calendar** (`wsa.studyCalendar.v1`), **Topic Notes**
  (`wsa-topic-note-v1:*`), and **Linear Path + Auto Planner** (`wsa.pathPlanner.v2`)
  use separate keys, clearing browser site data resets all four namespaces.

## Hosting your own fork on GitHub Pages

1. Fork this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, branch `main`,
   folder `/ (root)`, and click **Save**.
4. Your copy will be live at `https://<your-username>.github.io/web-security-atlas/`.

## Running the validation check

With Node.js 22+:

```bash
node scripts/validate.mjs
```

Expected output ends with `ATLAS VALIDATION PASSED`.
