// Runs the real ingest command against a tiny Foundry clone, with the network and Firestore out of reach.
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { PACK_TYPES } from './critcrafter-ingest-lib.mjs'
import { BUNDLE_PACK_TYPES } from './critcrafter-bundle-lib.mjs'

const SCRIPT = fileURLToPath(new URL('./critcrafter-ingest.mjs', import.meta.url))
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'critcrafter-ingest-'))
after(() => fs.rmSync(tmp, { recursive: true, force: true }))

const clone = path.join(tmp, 'clone')
const git = (...args) => execFileSync('git', ['-C', clone, '-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args], { encoding: 'utf8' }).trim()

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(data))
}
const item = (name, type, description = 'text') => ({
  _id: name,
  name,
  type,
  system: {
    description: { value: description },
    publication: { license: 'ORC', remaster: true, title: 'Pathfinder Player Core' },
    rules: [],
    traits: { rarity: 'common', value: [] },
  },
})
const packFile = (rel) => path.join(clone, 'packs/pf2e', rel)

for (const pack of Object.keys({ ...PACK_TYPES, ...BUNDLE_PACK_TYPES })) {
  writeJson(packFile(`${pack}/_folders.json`), [])
}
writeJson(packFile('feats/general/toughness.json'), item('Toughness', 'feat'))
writeJson(packFile('spells/fireball.json'), item('Fireball', 'spell'))
writeJson(packFile('ancestries/dwarf.json'), {
  ...item('Dwarf', 'ancestry'),
  system: { ...item('Dwarf', 'ancestry').system, languages: { value: ['common', 'dwarven'] }, additionalLanguages: { value: ['petran'] } },
})
const valuesTs = path.join(clone, 'src/module/actor/creature/values.ts')
fs.mkdirSync(path.dirname(valuesTs), { recursive: true })
fs.writeFileSync(valuesTs, 'const LANGUAGES_BY_RARITY = { pf2e: { common: ["dwarven"], uncommon: ["petran"], rare: [], secret: [] } }')
git('init', '-q')

const handAuthored = path.join(tmp, 'hand-authored')
writeJson(path.join(handAuthored, 'corrections/x.json'), [
  {
    id: 'feat:toughness',
    license: 'ORC',
    remaster: true,
    title: 'Pathfinder Player Core',
    source: 'Player Core',
    reason: 'test',
    changes: [{ path: '/name', from: 'Toughness', to: 'Tougher' }],
  },
])
writeJson(path.join(handAuthored, 'attributions.json'), [
  { title: 'Pathfinder Player Core', licenses: ['ORC'], notice: 'Player Core © 2023, Paizo Inc.', source: 'test' },
])
fs.writeFileSync(path.join(handAuthored, 'ogl-1.0a.txt'), 'OPEN GAME LICENSE Version 1.0a')

const out = path.join(tmp, 'out')
function dryRun(...extra) {
  git('add', '-A')
  git('commit', '-q', '--allow-empty', '-m', 'x')
  const noFetch = 'data:text/javascript,globalThis.fetch=()=>{throw new Error("network used")}'
  return spawnSync(
    process.execPath,
    ['--import', noFetch, SCRIPT, '--packs', clone, '--sha', git('rev-parse', 'HEAD'), '--bundle-out', out, '--hand-authored', handAuthored, ...extra],
    // A Firestore call would fail on this port.
    { encoding: 'utf8', timeout: 30000, env: { ...process.env, FIRESTORE_EMULATOR_HOST: '127.0.0.1:1' } },
  )
}
const manifest = () => JSON.parse(fs.readFileSync(path.join(out, 'manifest.json'), 'utf8'))
const filesOnDisk = () =>
  fs.readdirSync(out, { recursive: true }).filter((f) => f.endsWith('.json') && f !== 'manifest.json').sort()

test('a dry run writes the manifest and the files it lists, without Firestore or the network', () => {
  const run = dryRun()
  assert.equal(run.status, 0, run.stderr)
  assert.match(run.stdout, /dry run/i)
  assert.deepEqual(filesOnDisk(), manifest().files.map((f) => f.path).sort())
  const feats = manifest().files.find((f) => f.category === 'feat')
  const [entry] = JSON.parse(fs.readFileSync(path.join(out, feats.path), 'utf8')).entries
  assert.equal(entry.id, 'feat:toughness')
  assert.equal(entry.name, 'Tougher')
  const ancestries = manifest().files.find((f) => f.category === 'ancestry')
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(out, ancestries.path), 'utf8')).entries[0].system.languageRarity, { petran: 'uncommon' })
})

test('a clone without the language lists stops the run and says how to add them', () => {
  const text = fs.readFileSync(valuesTs, 'utf8')
  fs.rmSync(valuesTs)
  const run = dryRun()
  fs.writeFileSync(valuesTs, text)
  assert.equal(run.status, 1)
  assert.match(run.stderr, /sparse-checkout add src\/module\/actor\/creature/)
})

test('the run reports how many entries each book has in each category', () => {
  const { stdout } = dryRun()
  assert.match(stdout, /^\s*entries\s+ancestry\s+feat\s+spell\s+book$/m)
  assert.match(stdout, /^\s*3\s+1\s+1\s+1\s+Pathfinder Player Core$/m)
  assert.match(stdout, /^\s*3\s+1\s+1\s+1\s+total$/m)
  assert.match(stdout, /0 remastered classes, 1 remastered ancestries/)
})

test('a reference the packs can not answer stops the run', () => {
  const file = packFile('feats/general/toughness.json')
  const broken = item('Toughness', 'feat')
  broken.system.rules = [{ key: 'GrantItem', uuid: 'Compendium.pf2e.feats-srd.Item.Gone' }]
  writeJson(file, broken)
  const run = dryRun()
  writeJson(file, item('Toughness', 'feat'))
  assert.equal(run.status, 1)
  assert.match(run.stderr, /feat:toughness.*Gone/)
})

test('the next run replaces the files that changed and leaves other files in the folder alone', () => {
  const before = filesOnDisk()
  fs.writeFileSync(path.join(out, 'orc/NOTICE.json'), '{}')
  writeJson(packFile('spells/fireball.json'), item('Fireball', 'spell', 'changed'))
  const run = dryRun()
  assert.equal(run.status, 0, run.stderr)
  const after = filesOnDisk()
  const featFile = before.find((f) => f.startsWith('orc/feat.'))
  assert.ok(after.includes(featFile))
  assert.ok(after.includes('orc/NOTICE.json'))
  assert.equal(after.filter((f) => f.startsWith('orc/spell.')).length, 1)
  assert.notDeepEqual(after.filter((f) => f.startsWith('orc/spell.')), before.filter((f) => f.startsWith('orc/spell.')))
})

test('each file set gets its licence notice; a book without an attribution stops the run before anything is written', () => {
  assert.equal(dryRun().status, 0)
  assert.match(fs.readFileSync(path.join(out, 'orc/NOTICE.txt'), 'utf8'), /Player Core © 2023/)
  assert.match(fs.readFileSync(path.join(out, 'ogl/LICENSE.txt'), 'utf8'), /OPEN GAME LICENSE/)
  const before = manifest()
  const file = packFile('feats/new-book.json')
  const fromNewBook = item('From a new book', 'feat')
  fromNewBook.system.publication.title = 'Pathfinder GM Core'
  writeJson(file, fromNewBook)
  const run = dryRun()
  fs.rmSync(file)
  assert.equal(run.status, 1)
  assert.match(run.stderr, /Pathfinder GM Core: shipped as ORC without an attribution/)
  assert.deepEqual(manifest(), before)
})

test('a build error stops the run and leaves the last bundle in place', () => {
  const before = manifest()
  const bad = item('Bad', 'feat')
  bad.system.publication.license = ''
  writeJson(packFile('feats/bad.json'), bad)
  const run = dryRun()
  assert.equal(run.status, 1)
  assert.match(run.stderr, /feat:bad.*license/)
  assert.deepEqual(manifest(), before)
})
