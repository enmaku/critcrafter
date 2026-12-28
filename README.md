# CritCrafter

A desktop character builder for Pathfinder 2e (remaster). Vue 3 and Quasar 2, published at <https://critcrafter.com> by
`.github/workflows/deploy.yml`.

## Develop

```bash
npm ci
cp .env.example .env   # fill in the Firebase web-app settings
npm run dev            # http://localhost:9000/
npm run lint
npm test              # everyday tests
npm run test:corpus   # slow: every saved character export
npm run test:all      # both
npm run build          # dist/spa
```

`npm run test:critcrafter-editor` runs the browser tests against the Firebase emulators (needs the Firebase CLI and Java).

## Backend

CritCrafter uses the Firebase project of [portfolio-site](https://github.com/enmaku/portfolio-site), which also serves
other apps. Cloud Functions and `firestore.rules` are **deployed from that repo only**. The copies here are for the
emulators; keep them in step, and never deploy from this repo.

## Licences

Rules content and hand-written tables carry their own licences: see `scripts/critcrafter-hand-authored/LICENSE.md` and
the notices under `public/critcrafter/rules/`.
