import test from 'node:test'
import assert from 'node:assert/strict'
import { createMemoryHistory, createRouter } from 'vue-router'
import routes from '../../../router/routes.js'

const router = createRouter({ history: createMemoryHistory(), routes })
const componentOf = (path) => String(router.resolve(path).matched[0].components.default)

test('/, /edit/<id> and /view/<share key> open the editor', () => {
  for (const path of ['/', '/edit/c101', '/view/7f3ac21b']) assert.match(componentOf(path), /CritcrafterEditorPage\.vue/)
  assert.equal(router.resolve('/edit/c101').params.id, 'c101')
})

test('the old library address redirects to the root', () => {
  assert.equal(router.resolve('/edit').matched[0].redirect, '/')
})

test('licences and privacy have their own pages', () => {
  assert.match(componentOf('/licences'), /CritcrafterLicencesPage\.vue/)
  assert.match(componentOf('/privacy'), /PrivacyPage\.vue/)
})
