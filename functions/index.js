// A copy of CritCrafter's two functions, for the emulators (npm run test:critcrafter-editor). The live ones are
// deployed from enmaku/portfolio-site, which shares this Firebase project: do not deploy from this repo.
const { onCall, onRequest } = require('firebase-functions/v2/https')

const region = 'us-central1'

// CritCrafter sheet builder (docs/critcrafter/SPEC.md "Function boundary"). onRequest, not callable.
let critcrafterHandler
function getCritcrafterHandler() {
  if (!critcrafterHandler) {
    const admin = require('firebase-admin')
    const logger = require('firebase-functions/logger')
    const { createSheetHandler } = require('./critcrafter')
    const { firestoreStore } = require('./critcrafter/store')
    if (!admin.apps.length) admin.initializeApp()
    critcrafterHandler = createSheetHandler({
      store: firestoreStore(admin.firestore()),
      // Open endpoint by owner decision: no App Check. Pass verifyAppCheck here to enforce it again.
      log: logger,
    })
  }
  return critcrafterHandler
}

exports.critcrafterSheet = onRequest(
  {
    cors: true,
    region,
    memory: '512MiB',
    minInstances: 0,
    maxInstances: 10,
    timeoutSeconds: 30,
  },
  (req, res) => getCritcrafterHandler()(req, res),
)

// The site's "Delete my account": callable, so the caller's sign-in is verified for us (functions/account).
exports.deleteAccount = onCall({ region, timeoutSeconds: 540, maxInstances: 5 }, (request) =>
  require('./account').deleteAccountHandler(request),
)
