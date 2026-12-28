import { PRIVACY_PATH } from '../features/account-owner/privacyPath.js'

/** @type {import('vue-router').RouteRecordRaw[]} */
const routes = [
  { path: '/edit', redirect: '/' },
  // One component serves every address, which keeps open tabs and undo when moving between them. A character's address is a
  // child of the Library's, so both stay one route record and the editor's leave guards hold across them.
  {
    path: '/',
    component: () => import('pages/CritcrafterEditorPage.vue'),
    children: [{ path: 'edit/:id', component: { render: () => null } }],
  },
  { path: '/view/:shareKey', component: () => import('pages/CritcrafterEditorPage.vue') },
  { path: '/licences', component: () => import('pages/CritcrafterLicencesPage.vue') },
  { path: PRIVACY_PATH, component: () => import('pages/PrivacyPage.vue') },
  { path: '/:catchAll(.*)*', component: () => import('pages/ErrorNotFound.vue') },
]

export default routes
