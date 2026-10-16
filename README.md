# GENERATIVE REALITY
## How Action Transforms What Can Exist

A luminous, spatial, dependency-free interactive research exhibition on human agency and the transformation of possibility. Not an AI-agent simulation or productivity app.

## Hosting
- Public HTTPS: https://icynatural.github.io/generative-reality/
- Repository: https://github.com/icyNatural/generative-reality
- Branch: `generative-reality`
- Deployment: `.github/workflows/deploy.yml`; Node 24; `npm run build`; Pages artifact `dist`; automatic deployment on branch pushes. No custom domain or DNS changes.
- Vercel-ready configuration: `vercel.json`, build `npm run build`, output `dist`, framework null. Vercel CLI was logged out, so no Vercel deployment is claimed.

## Exhibition
Fourteen shareable chapters: opening, agency, perception, affordances, embodiment, discovery, invention, history, emergence, generativity, collective action, cases, research, horizon. Extra destinations: `#atlas` (10 lenses), `#companion` (sources, claim-status filter, paper), `#source-extended` (source deep link).

Interactive explanations cover movement/discovery/learning/construction, perceptual revelation, capability-relative reach, practice and tools, accumulated history and exclusion, local-rule organization, bounded recombination, and shared access. Three situated cases cover Darwin's earthworms, European printing, and Otto's notebook. These are explanatory illustrations, not empirical validation.

Presentation supports fullscreen where permitted, keyboard navigation, horizontal touch swipes and chapter progress. Reading mode provides smooth scrolling, share links and local resume. Touch controls need no hover. Reduced motion disables orbital animation. No external fonts, telemetry, runtime packages, accounts, backend, or API keys.

## Run
```powershell
Set-Location C:\Users\justc\generative-reality
npm run build
$env:SERVE_DIR='C:\Users\justc\generative-reality\dist'
$env:PORT='4190'
npm start
```
Preview: http://127.0.0.1:4190/ . Loopback-only; public hosting does not depend on this process.

`npm run check`: syntax and 16 content/model tests. `npm run build`: validation plus allowlisted static artifact; does not publish private or developer files.

Browser tests: `node scripts/exhibition-check.mjs`. Set `PLAYWRIGHT_MODULE` to an installed Playwright index.mjs, optionally `CHROMIUM_EXECUTABLE`, and `TEST_URL` to preview or public HTTPS. Screenshots/report: `artifacts`. Desktop 1440px and mobile 360/390/412/440px widths are exercised.

## Preservation and limitations
- Untouched original: `C:\Users\justc\possibility-framework`.
- Backup: `C:\Users\justc\possibility-framework-preserved-20261016`.
- Git baseline: tag `possibility-framework-original`, commit `b893a60`.
- Original interactive instrument: `legacy/index.html`; paper, model and research ledger preserved.
- The full original 14-section brief was unavailable: only a pasted-text placeholder was supplied. This exhibition is reconstructed from visible requirements and preserved research, not verified against the missing brief.
- Some publisher/museum sites block automated requests or restrict full text. Source cautions state scope; linked metadata is not full-text validation.
- Chromium touch emulation is not physical Samsung/cellular testing. Public hosting removes the home-computer dependency; actual carrier access must be checked on a device.
