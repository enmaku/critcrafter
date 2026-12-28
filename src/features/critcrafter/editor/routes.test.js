import test from 'node:test'
import assert from 'node:assert/strict'
import { createMemoryHistory, createRouter } from 'vue-router'
import routes from '../../../router/routes.js'

const router = createRouter({ history: createMemoryHistory(), routes })
const componentOf = (path) => String(router.resolve(path).matched.at(-1).components.default)

test('/edit, /edit/<id> and /view/<share key> open the editor', () => {
  for (const path of ['/edit', '/edit/c101', '/view/7f3ac21b']) assert.match(componentOf(path), /CritcrafterEditorPage\.vue/)
  assert.equal(router.resolve('/edit/c101').params.id, 'c101')
})

test('the root redirects to the library', () => {
  assert.equal(router.resolve('/').matched[0].redirect, '/edit')
})

test('licences and privacy have their own pages', () => {
  assert.match(componentOf('/licences'), /CritcrafterLicencesPage\.vue/)
  assert.match(componentOf('/privacy'), /PrivacyPage\.vue/)
})
