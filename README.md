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

CritCrafter has its own Firebase project, `critcrafter`. Its Cloud Functions, `firestore.rules` and sign-in providers
are deployed from this repo:

```bash
firebase deploy --only functions,firestore,auth
```

Pushing to `main` deploys the site only, not the backend.

## Licences

Rules content and hand-written tables carry their own licences: see `scripts/critcrafter-hand-authored/LICENSE.md` and
the notices under `public/critcrafter/rules/`.
