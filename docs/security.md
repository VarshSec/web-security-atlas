# Security Model

## What Web Security Atlas is (and is not)

- **It is** a passive, local-first study map, lab catalog index, and personal planner.
- **It is not** a scanner, proxy, exploitation framework, or multi-user web service. It
  never sends traffic to any target.

## Client-side protections

1. **Zero external runtime code.** No third-party scripts, fonts, trackers, or CDN
   stylesheets load when you open `index.html`.
2. **No backend or credentials.** No login, cookies, tokens, analytics, or telemetry.
3. **Output escaping.** Dynamic strings injected into templates pass through `esc()` /
   `hqEsc()`.
4. **Automated static audit.** `scripts/validate.mjs` (plus the ready-to-enable
   workflow at `docs/ci.yml.example`) checks script compilation (`vm.Script`), DOM ID
   integrity, catalog JSON validity, zero `javascript:` / `vbscript:` hrefs, zero
   `data:` anchors, and that every non-empty catalog URL uses `http://` or `https://`.

## Note handling warning

All field notes and the Training HQ notebook are stored in **unencrypted browser
`localStorage`**. Never paste real passwords, API keys, session cookies, private target
data, or confidential client findings into notes.

## Safe-testing boundary

Every lab referenced by the Atlas is intended for purpose-built, legal training
environments (PortSwigger Web Security Academy, OWASP Juice Shop, WebGoat, DVWA,
OverTheWire Natas, etc.) or systems where you have explicit written authorization.

## Third-party material

All external URLs point to documentation, repositories, or labs owned by their
respective creators. This repository indexes metadata and links only; it does not
redistribute third-party lab content.
