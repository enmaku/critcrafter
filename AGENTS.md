# AGENTS.md

Vue 3 / Quasar 2 SPA: the CritCrafter Desktop editor. Domain language: [src/features/critcrafter/CONTEXT.md](src/features/critcrafter/CONTEXT.md);
ADRs in `docs/adr/`; operations in [docs/critcrafter/runbook.md](docs/critcrafter/runbook.md).

- Split from `enmaku/portfolio-site` on 2026-12-27. The mobile character viewer stayed there, and issues filed before
  the split are there too. Docs copied here may still describe the viewer and the old `/projects/critcrafter/...` paths.
- The Firebase project is `critcrafter`, deployed from this repo ([README](README.md#backend)). Pushing does not deploy it.
- Tests are slow. Run the changed area's tests; run `npm test` once at the end of a piece of work.
- `npm test` leaves out the slow character-export checks (`*.corpus-test.js`). Run `npm run test:corpus` as well when you
  change the engine, the rules data, the fixtures or `functions/critcrafter`.
