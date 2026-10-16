# The Possibility Framework

A local-first, dependency-free research instrument. The completed first demonstration distinguishes **movement through an existing graph**, **discovery of an existing hidden edge**, **learning a capability**, and **creation of a shared edge**.

## Run

Requires Node.js 20+ (validated on Node 24.13.0). In PowerShell:

```powershell
Set-Location C:\Users\justc\possibility-framework
npm start
```

Open the local address printed by the server (default port 4173). ES modules and the paper fetch require HTTP; do not double-click the HTML file. No installation or runtime internet access is required. External research links are optional.

If that port is occupied, use `$env:PORT='4187'; npm start`. The preview created during implementation uses port **4187**.

## Demonstrate

1. Use **Take the next step**: go to Workshop and learn construction.
2. Return to Habitat, then Grove. Explore the terrain: perceived reach expands from 4 to 5; physical reach stays 5.
3. Move to Ridge and build: the edge count changes from 5 to 6; physical reach expands to 7 for both agents. A spends two material units.
4. Switch to B. B can use the bridge but has not inherited A's knowledge of the hidden trail.
5. Remove the bridge. Positions persist; the physical graph splits again.
6. Compare observer/agent views, then inspect both history representations. The history slider inspects snapshots without changing the live experiment.
7. Restart with no construction or insufficient material for a counterfactual comparison. Export each condition separately.

## Connected artifacts

- Foundational paper: `C:\Users\justc\possibility-framework\docs\paper.md` (also readable in the application).
- Interactive atlas: ten lenses, model examples, feedback relationships.
- Simulation: `C:\Users\justc\possibility-framework\model.js`, pure deterministic transitions.
- Functional history: chronological ticks and typed state transitions with inspectable snapshots.
- Research ledger: `C:\Users\justc\possibility-framework\research.js`, primary sources, limitations, competing accounts and tests.
- Presentation: seven keyboard-navigable slides, with a link into the live demonstration.

## Verification and static distribution

```powershell
Set-Location C:\Users\justc\possibility-framework
npm run check
npm run build
```

Build writes a portable static site to `C:\Users\justc\possibility-framework\dist`. Any static HTTP host can serve its contents. No deployment account or target is assumed. Build runs syntax checks and model tests first.

Optional browser integration: `C:\Users\justc\possibility-framework\scripts\browser-check.mjs` uses an existing Playwright installation supplied by `PLAYWRIGHT_MODULE` (absolute path to its `index.mjs`). Set `TEST_URL` for a non-default preview port and, if necessary, `CHROMIUM_EXECUTABLE` for an installed browser. Run with `node scripts/browser-check.mjs`. This is test tooling only, not a runtime dependency. Desktop/mobile verification screenshots are in `C:\Users\justc\possibility-framework\artifacts`.

Configuration uses environment variables: `PORT`, `HOST` (loopback by default), `SERVE_DIR`, and `BUILD_DIR`. Build clears the configured output directory; choose a dedicated directory. Model defaults are exported by `C:\Users\justc\possibility-framework\model.js`; source records are editable in `C:\Users\justc\possibility-framework\research.js`.

## Data and privacy

The browser stores one experiment under `possibility-framework.experiment.v1` in localStorage. JSON export contains a versioned schema, conditions, and ordered actions. Import validates limits and replays every action before replacing current data. Storage denial does not prevent simulation or export. No telemetry, accounts, hosted models, external fonts, CDN assets, or remote API calls. The local paper is fetched from this same server. Clear browser site storage to erase the saved session.

## Model boundaries

This is a deterministic, human-steered thought experiment, **not empirical validation**. “Actual” means executable under its rules, not metaphysical possibility. Perceived actions exclude false positives by design. Reachability freezes the movement graph and ignores future learning/construction actions; it is not full augmented-state planning. One tick per action is ordering/duration metadata, not measured real time. No stochastic learning, autonomous policy, active inference, continuous physiology, inheritance, open-ended invention, or emergent collective intelligence is implemented. The bridge is a predefined construction option. Public bridge visibility and finite initial materials are explicit assumptions.

## Infrastructure decision

Inspected the existing Android, AAC, and static web projects. None contained this theory or a suitable graph simulation. This isolated project follows the existing dependency-free ES-module/static-build convention without altering unrelated applications. Standard Node HTTP/filesystem/test facilities avoid duplicate framework infrastructure.