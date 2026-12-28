import { PRIVACY_PATH } from '../features/account-owner/privacyPath.js'

/** @type {import('vue-router').RouteRecordRaw[]} */
const routes = [
  { path: '/', redirect: '/edit' },
  // One component serves both addresses, which keeps open tabs and undo when moving between them.
  { path: '/edit/:id?', component: () => import('pages/CritcrafterEditorPage.vue') },
  { path: '/view/:shareKey', component: () => import('pages/CritcrafterEditorPage.vue') },
  { path: '/licences', component: () => import('pages/CritcrafterLicencesPage.vue') },
  { path: PRIVACY_PATH, component: () => import('pages/PrivacyPage.vue') },
  { path: '/:catchAll(.*)*', component: () => import('pages/ErrorNotFound.vue') },
]

export default routes
