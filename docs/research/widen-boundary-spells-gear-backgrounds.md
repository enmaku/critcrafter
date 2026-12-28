# What it would cost to add all spells, gear and backgrounds

Research for [critcrafter#12](https://github.com/enmaku/critcrafter/issues/12), part of map [#5](https://github.com/enmaku/critcrafter/issues/5). Measured 2026-12-28.

## Summary

- **+6,285 entries** (7,986 to 14,271): 4,714 gear, 1,031 spells, 484 backgrounds, and 56 feats, features and actions those reach. 3,776 ORC and 2,509 OGL.
- **Legacy:** 2,231 of the added spells, gear and backgrounds are tagged legacy. About 2,159 have no remaster entry in Foundry. 72 are duplicates of a remaster entry that is in Foundry under another name.
- **Importer:** across the 287 committed Pathbuilder exports, unsupported entries drop from 2,113 to 255. In 9 exports some spells that are placed today are no longer placed.
- **Bundle:** 10.97 to 21.83 MB raw, 2.13 to 4.23 MB gzipped. The editor downloads all of it.
- **The build does not pass as it stands:** 14 backgrounds have references the ingest cannot resolve, 157 book and licence pairs have no attribution row, 5,774 entries are unclassified for coverage, and 755 entries with setting names have no review.
- **Rules corpus:** no change. It already holds every spell, equipment and background document.

## Method

- Foundry: local `foundryvtt/pf2e` clone at `909e0d084efa09a58c66da24c75f85d2fcc7ced1`, the `PINNED_FOUNDRY_SHA` in `scripts/critcrafter-ingest-lib.mjs`, with a clean tree.
- The repo's own `buildRulesBundle` (`scripts/critcrafter-bundle-lib.mjs`) was run with every `spell`, `equipment` and `background` id added to `include` in `boundary.json`, so the closure rules of `critcrafter-boundary-lib.mjs` apply. Existing `exclude` decisions were kept, which leaves out `spell:manifest-will` and `spell:shielding-formation`.
- To get a build at all, the 14 backgrounds' unresolvable `GrantItem` rules were removed in memory. Nothing was uploaded, deployed or written to Firestore, and no repo source was changed.
- The result was compared with the committed bundle `public/critcrafter/rules/` (`46-dcc223354d82`).
- Legacy and remaster links: Archives of Nethys search index (`elasticsearch.aonprd.com/aon/_search`), categories spell, ritual, equipment, weapon, armor, shield, background, 13,676 rows, fields `remaster_id` and `legacy_id`. It is the same source the ingest uses for corpus aliases.
- The measurement scripts were throwaway and are not committed.

## Entries added

| Category | In the bundle now | Added | of which remaster | of which legacy |
| --- | --- | --- | --- | --- |
| equipment | 1,291 | 4,714 | 3,141 | 1,573 |
| spell | 1,003 | 1,031 | 651 | 380 |
| background | 63 | 484 | 206 | 278 |
| action | 355 | 33 | 17 | 16 |
| feat | 3,467 | 13 | 10 | 3 |
| classFeature | 782 | 10 | 10 | 0 |

- By licence: ORC 3,776 (3,775 remaster, 1 legacy), OGL 2,509 (260 remaster, 2,249 legacy). The licence tag does not tell you the printing: *Rage of Elements* is OGL and remaster.
- Gear by Foundry type: equipment 2,044, consumable 1,360, weapon 809, ammo 188, armor 182, shield 100, backpack 29, kit 1, treasure 1. 143 are staves, 149 wands, 716 magical or specific weapons, armor and shields, 50 apex items.
- Spells: 776 slot spells, 138 rituals, 86 focus spells, 31 cantrips.
- Backgrounds: most are adventure-specific (Adventure Path player's guides, Pathfinder Society). 269 sit in the top folder of the pack.
- The 56 others are Dark Archive deviant feats, classifications and actions, and other actions, that the new backgrounds and gear reach.
- No entry in the current bundle is lost.

The table by book is at the end.

## Legacy entries with no remaster

### How to tell

Foundry's tags are not enough. `system.publication.remaster: false` says which printing an entry is, not whether a remaster exists. A reprinted entry that was renamed is not in the packs under its old name: there is no Magic Missile, Burning Hands, Glitterdust or Bag of Holding in the packs. No two entries in a category share a name key, so name matching inside Foundry finds nothing.

AoN's `remaster_id` (on the legacy row) and `legacy_id` (on the remaster row) give the links, renames included. Look the Foundry name up in AoN (falling back to the name without its bracketed variant), follow `remaster_id`, and check whether the target's name is in Foundry.

### The 2,231 added legacy entries

| Verdict | spell | equipment | background | Total |
| --- | --- | --- | --- | --- |
| AoN has no remaster | 347 | 1,401 | 266 | 2,014 |
| Name not found on AoN | 4 | 93 | 4 | 101 |
| AoN has a remaster of the same name, Foundry only the legacy one | 2 | 24 | 8 | 34 |
| Renamed, the remaster name is not in Foundry | 0 | 7 | 0 | 7 |
| AoN treats it as the remaster | 0 | 2 | 0 | 2 |
| Link leads outside these categories (Restoration) | 1 | 0 | 0 | 1 |
| **Renamed, the remaster is also in Foundry** | 26 | 46 | 0 | **72** |

- The 72 in the last row are the ones the "legacy only where there is no remaster" rule would leave out, with an alias. Examples: Alghollthu Lash (now Alghollthu Whip), Belt of Giant Strength (Bracers of Strength). The current bundle already has 2 such legacy spells.
- Limits: "no remaster" rests on AoN having no link. A name not found on AoN was not checked further. 46 of the matches used the name without its bracketed variant.

### Renames the bundle has no alias for

AoN lists **294 renames** (149 spells, 145 gear) whose remaster entry would be in the widened bundle while the legacy name is neither in the bundle nor in its alias table. The bundle's aliases come only from `pathbuilder-names.json` and Foundry's own ids and suffixes (`critcrafter-aliases-lib.mjs`); the AoN pairs go to the Firestore corpus only (`critcrafter-ingest.mjs`, `syncCorpus`). So a Pathbuilder export that says True Strike (Sure Strike) or Dancing Lights (Light) stays Unsupported. Both happen in Taraan's fixture.

## What the engine does not apply

"Gap" follows `scripts/critcrafter-coverage-lib.mjs`: a rule element with no handler, a handled one that is not walked on items (only the numeric keys apply on equipment), or a selector the sheet does not read. Counts are entries, and one entry can have several.

| Kind of rule element | Gear entries |
| --- | --- |
| `RollOption` on items (toggles, and options that feed other rules; some are read by `gear/itemRules.js`) | 250 |
| `DamageDice` | 92 |
| `ItemAlteration` | 31 |
| `FlatModifier` with an unread selector (spell damage, healing, DCs) | 22 |
| `ChoiceSet` (array choices are offered by `gear/itemRules.js`) | 21 |
| `AdjustStrike` | 20 |
| `Strike` | 16 |
| `DamageAlteration` | 12 |
| `GrantItem` (only conditions are read from items) | 9 |
| **Gear entries with at least one gap** | **391** of 1,155 with rule elements (4,714 added) |

- Spells: only 7 carry rule elements (`DamageDice`, `DamageAlteration`); 2 have an unread selector. 324 have heightening data and 297 damage data.
- Backgrounds: 135 carry rule elements, none with a gap. 453 give a trained skill or Lore, all have boosts, and 362 grant a feat through `system.items`, which `engine/build/handOut.js` handles.
- Every rule element key on the added entries has a handler. The gaps are about where it applies.

**Text effects** (no rule element; keyword search over descriptions, so approximate, and the groups overlap):

| Gear type | Added | No rule elements | Activation or frequency | +N item/status/circumstance bonus | Names a spell | Resistance, weakness, immunity | Speed or sense |
| --- | --- | --- | --- | --- | --- | --- | --- |
| equipment | 2,044 | 1,317 | 1,485 | 779 | 604 | 253 | 97 |
| consumable | 1,360 | 1,343 | 1,162 | 286 | 270 | 173 | 40 |
| weapon | 809 | 532 | 560 | 239 | 199 | 68 | 24 |
| ammo | 188 | 139 | 127 | 16 | 3 | 4 | 1 |
| armor | 182 | 122 | 133 | 51 | 35 | 36 | 14 |
| shield | 100 | 78 | 79 | 16 | 11 | 12 | 1 |
| backpack | 29 | 26 | 16 | 3 | 3 | 0 | 0 |

- 500 non-consumable gear entries have no rule element but mention a bonus, resistance or Speed. Many of these will be activated or situational, which the editor leaves as text. This has not been read entry by entry.
- All 143 staves' spell lists are read by `engine/casting/items.js` `staffSpells` (none came back empty; completeness was not checked).
- 25 backgrounds without rule elements have text beyond boosts, training and feat (a bonus, a spell, a reaction or a frequency).

### Coverage classification

`npm run build` and `npm test` fail on any unclassified entry, and the README says to read each one first. Of the added entries, 511 are modelled automatically and **5,774 need a hand classification**:

| Group | Unclassified | What it likely takes |
| --- | --- | --- |
| Spells | 1,031 | All activities, so `prose`, as 995 existing spells are |
| Consumables and ammo | 1,671 | Existing reason: consumed or set off, stays as text |
| Other gear with no rule elements | 2,012 | Triage into "numbers are in its data" or "no standing number" |
| Other gear with rule elements | 611 | Reading; includes most of the 391 gaps |
| Backgrounds | 405 | 349 have no rule elements; `system.items` feat grants do not count as "doing something" for the automatic check |
| Actions, features, feat | 44 | Reading |

The "likely" column is inferred from the existing files in `coverage/classified/`, not tested.

## Effects on the rest

### Bundle size

| Category | Entries now | Entries widened | Raw MB now | Raw MB widened | gzip MB now | gzip MB widened |
| --- | --- | --- | --- | --- | --- | --- |
| equipment | 1,291 | 6,005 | 1.64 | 9.70 | 0.23 | 1.69 |
| spell | 1,003 | 2,034 | 1.57 | 3.47 | 0.32 | 0.74 |
| background | 63 | 547 | 0.09 | 0.88 | 0.02 | 0.21 |
| feat | 3,467 | 3,480 | 4.15 | 4.17 | 0.89 | 0.89 |
| classFeature | 782 | 792 | 1.66 | 1.70 | 0.34 | 0.35 |
| action | 355 | 388 | 0.42 | 0.45 | 0.10 | 0.11 |
| **Whole bundle** | 7,986 | 14,271 | 10.97 | 21.83 | 2.13 | 4.23 |

gzip is per file with Node's default level. ADR 0033: the editor downloads every category when it opens. The bundle is also committed to the repo. Load time and engine speed were not measured.

### Rules corpus

No change. `buildEntries` already takes every document of the `spells`, `equipment` and `backgrounds` packs. Hand-added content does not reach the corpus (`critcrafter-hand-authored/README.md`).

### Build failures

- **14 backgrounds** reference compendiums the ingest neither reads nor leaves out on purpose, and the first one stops the build: 8 Curtain Call backgrounds (`campaign-effects`, "Persona Trait") and 6 Season of Ghosts backgrounds (`adventure-specific-actions`, "Seasonal Boon"). Each needs the compendium added, listed as left out, or the background excluded.
- 38 further references are dropped normally, all to temporary-effect compendiums.

### Name resolution

- No two entries of one category share a name key.
- For every spell, background and gear name in the current bundle, the importer's `matching` (`engine/pathbuilder/names.js`) still ranks the same entry first. Every new entry's own name resolves to itself first.
- Two names gain a second candidate: "Refugee" (also Refugee (Fall of Plaguestone)) and "Martyr's Shield" (also the Hellbreakers one).
- Alias rows go from 82 to 86, with 22 ambiguous both times. Lore suggestions go from 30 to 176.

### Importer, on the committed exports

All 287 JSON exports under `docs/critcrafter/fixtures/` were imported against both bundles. None threw. Unsupported entries: **2,113 to 255**.

| Table fixture | Unsupported now | Widened | What is left |
| --- | --- | --- | --- |
| Cy'An | 3 | 1 | Archetype Wizard |
| Lithrei | 22 | 14 | Second-class and dedication items, Custom Mixed Heritage, Branch Implement, Bloodsalt folio |
| Solanum | 7 | 0 | See below: spells are matched but not placed |
| Taraan | 35 | 10 | Second class and its feats, Dancing Lights, True Strike, Sharp Beak, Margent |
| Yggostrus | 5 | 0 | |

These are the committed fixtures, which may not match the current sheets or the lists on #5. Numbers such as AC were not compared.

- **Branch Implement, Margent, Bloodsalt folio and Gauntlets of the Rain-Scribes** are not in the Foundry packs, and a name search of the AoN rows above found none. Sharp Beak is in the bundle as an ancestry feature, not as gear.
- **Placed spells can be lost.** The importer holds back a whole spell step when one spell in it is not on the tradition's list. Today an unknown spell is set aside as Unsupported and the rest are placed. Once it is known, it can block the step. Solanum's starting spellbook is held back in full ("Healing Plaster: not on the arcane list"; Foundry gives it primal only), and sorcerer-12 reports "Incarnate Draconic Legion: not on the primal list". 9 exports lose at least one spell id they have today: Solanum, bard-01, oracle-02, oracle-07 and sorcerer-01, 02, 07, 09, 12. The cause was checked on Solanum and sorcerer-12 only.
- The expected differences in the corpus tests will need review. The corpus tests themselves were not run.

### Licence notices

- The widened bundle has 202 book and licence pairs, up from 45. **157 have no row in `attributions.json`** (115 OGL, 42 ORC), covering 2,379 entries, and `buildNotices` fails on the first.
- Each row needs the book's own copyright line, copied exactly, and OGL books also need their Section 15 upstream list.
- As a lead, a title search finds 97 of the 115 OGL books and 17 of the 42 ORC books in Foundry's `static/licenses/` files. A title match does not show the line there is complete or exact.

### Setting-names review

- Entries that name Paizo's setting go from 236 to 991. **755 have no recommendation**: 466 gear, 229 backgrounds, 56 spells, 3 actions, 1 feat. 98 have the name in the entry's own name.
- `critcrafter-setting-names.test.mjs` fails on any published entry without one, so this blocks tests, not only a warning.
- The search uses the current 234 names. New books will bring names that are not on the list, so 755 is a floor.

## Decisions this leaves

1. Take the 72 legacy duplicates out (with aliases), and confirm the rest of the legacy entries, including the 101 not found on AoN, are in.
2. Whether "all" includes every adventure-specific background and item, rituals, and the 14 backgrounds that reference compendiums outside the bundle.
3. Whether the bundle's alias table gets the AoN rename pairs.
4. How coverage is met: hand-classify 5,774 entries, or add rules that classify by kind (spells, consumables) without reading each.
5. Which of the 391 gear rule gaps, and which text-only effects, the spec must model. The table's own items are the obvious first set.
6. How the importer treats an off-list spell, since widening makes the current hold-back affect more imports.
7. How 157 attribution rows and 755 setting-name reviews are produced, and who signs them off.
8. Whether 4.23 MB gzipped on open is acceptable under ADR 0033.
9. What happens with content that is in neither Foundry nor AoN (hand-add or custom gear).

## Added entries by book

| Book | Licence | Printing | Entries added | Attribution row |
| --- | --- | --- | --- | --- |
| Pathfinder Treasure Vault (Remastered) | ORC | remaster | 1089 | present |
| Pathfinder Impossible Magic | ORC | remaster | 559 | present |
| Pathfinder Guns & Gears | ORC | remaster | 326 | present |
| Pathfinder Lost Omens The Grand Bazaar | OGL | legacy | 293 | missing |
| Pathfinder Battlecry! | ORC | remaster | 286 | present |
| Pathfinder Rage of Elements | OGL | remaster | 254 | present |
| Pathfinder Core Rulebook | OGL | legacy | 166 | present |
| Pathfinder Howl of the Wild | ORC | remaster | 128 | present |
| Pathfinder Lost Omens Rival Academies | ORC | remaster | 97 | present |
| Pathfinder Secrets of Magic | OGL | legacy | 94 | present |
| Pathfinder Lost Omens World Guide | OGL | legacy | 89 | missing |
| Pathfinder Lost Omens Pathfinder Society Guide | OGL | legacy | 85 | missing |
| Pathfinder Dark Archive (Remastered) | ORC | remaster | 82 | present |
| Pathfinder Season of Ghosts Hardcover Compilation | ORC | remaster | 80 | missing |
| Pathfinder Lost Omens Cheliax, Infernal Inheritance | ORC | remaster | 78 | present |
| Pathfinder Feybound | ORC | remaster | 76 | present |
| Pathfinder Lost Omens Tian Xia Character Guide | ORC | remaster | 74 | present |
| Pathfinder Lost Omens Firebrands | OGL | legacy | 71 | missing |
| Pathfinder Lost Omens Impossible Lands | OGL | legacy | 64 | present |
| Pathfinder War of Immortals | ORC | remaster | 60 | present |
| Pathfinder Lost Omens Knights of Lastwall | OGL | legacy | 53 | missing |
| Pathfinder #222: Hellbreakers | ORC | remaster | 49 | missing |
| Pathfinder #202: Severed at the Root | ORC | remaster | 47 | present |
| Pathfinder Lost Omens Shining Kingdoms | ORC | remaster | 46 | present |
| Pathfinder Lost Omens Highhelm | OGL | legacy | 45 | missing |
| Pathfinder #225: Vaultlines | ORC | remaster | 39 | missing |
| Pathfinder Kingmaker | OGL | legacy | 39 | missing |
| Pathfinder Lost Omens Legends | OGL | legacy | 38 | present |
| Pathfinder Advanced Player's Guide | OGL | legacy | 36 | present |
| Pathfinder Adventure Path: Gatewalkers | ORC | remaster | 35 | missing |
| Pathfinder Lost Omens Divine Mysteries | ORC | remaster | 35 | present |
| Pathfinder Lost Omens High Seas | ORC | remaster | 35 | present |
| Pathfinder Book of the Dead | OGL | legacy | 33 | missing |
| Pathfinder Lost Omens Character Guide | OGL | legacy | 33 | present |
| Pathfinder Lost Omens Monsters of Myth | OGL | legacy | 33 | missing |
| Pathfinder #203: Shepherd of Decay | ORC | remaster | 32 | missing |
| Pathfinder #208: Hoof, Cinder, and Storm | ORC | remaster | 31 | missing |
| Pathfinder Adventure: Prey for Death | ORC | remaster | 30 | present |
| Pathfinder #176: Lost Mammoth Valley | OGL | legacy | 29 | missing |
| Pathfinder Gamemastery Guide | OGL | legacy | 29 | missing |
| Pathfinder Lost Omens Travel Guide | OGL | legacy | 29 | missing |
| Pathfinder #192: Worst of All Possible Worlds | OGL | legacy | 26 | missing |
| Pathfinder #224: Bastion of Blasphemies | ORC | remaster | 26 | missing |
| Pathfinder #179: Cradle of Quartz | OGL | legacy | 25 | missing |
| Pathfinder Lost Omens Draconic Codex | ORC | remaster | 25 | present |
| Pathfinder #160: Assault on Hunting Lodge Seven | OGL | legacy | 24 | missing |
| Pathfinder #191: The Destiny War | OGL | legacy | 22 | missing |
| The Dead God's Hand | ORC | remaster | 22 | present |
| Pathfinder #152: Legacy of the Lost God | OGL | legacy | 21 | missing |
| Pathfinder #175: Broken Tusk Moon | OGL | legacy | 21 | missing |
| Pathfinder #219: Lord of the Trinity Star | ORC | remaster | 21 | missing |
| Pathfinder Special: Fumbus! | OGL | legacy | 21 | missing |
| Pathfinder #151: The Show Must Go On | OGL | legacy | 20 | missing |
| Pathfinder #156: The Apocalypse Prophet | OGL | legacy | 19 | missing |
| Pathfinder #182: Graveclaw | OGL | legacy | 19 | missing |
| Pathfinder #190: The Choosing | OGL | legacy | 19 | missing |
| Pathfinder #194: Cult of the Cave Worm | OGL | legacy | 19 | missing |
| Pathfinder #218: Titanbane | ORC | remaster | 19 | missing |
| Pathfinder Lost Omens Gods & Magic | OGL | legacy | 19 | missing |
| Pathfinder NPC Core | ORC | remaster | 19 | missing |
| Pathfinder #171: Hurricane's Howl | OGL | legacy | 18 | missing |
| Pathfinder #180: The Smoking Gun | OGL | legacy | 18 | missing |
| Pathfinder Guns & Gears | OGL | legacy | 18 | present |
| Pathfinder Society Clockwork Mystery Player's Guide | ORC | remaster | 18 | missing |
| Pathfinder Treasure Vault | OGL | legacy | 18 | missing |
| Pathfinder #200: Seven Dooms for Sandpoint | OGL | legacy | 17 | missing |
| Pathfinder #155: Lord of the Black Sands | OGL | legacy | 16 | missing |
| Pathfinder #157: Devil at the Dreaming Palace | OGL | legacy | 16 | missing |
| Pathfinder #170: Spoken on the Song Wind | OGL | legacy | 16 | missing |
| Pathfinder Blog | OGL | legacy | 16 | missing |
| Pathfinder #183: Field of Maidens | OGL | legacy | 15 | missing |
| Pathfinder Adventure: Crown of the Kobold King | OGL | legacy | 15 | missing |
| Pathfinder #169: Kindled Magic | OGL | legacy | 14 | present |
| Pathfinder #172: Secrets of the Temple-City | OGL | legacy | 14 | missing |
| Pathfinder #186: Ghost King's Rage | OGL | legacy | 14 | missing |
| Pathfinder #193: Mantle of Gold | OGL | legacy | 14 | missing |
| Pathfinder #201: Pactbreaker | ORC | remaster | 14 | missing |
| Pathfinder #210: Whispers in the Dirt | ORC | remaster | 14 | present |
| Pathfinder Wake the Dead #5 | OGL | legacy | 14 | missing |
| Pathfinder #164: Hands of the Devil | OGL | legacy | 13 | missing |
| Pathfinder #165: Eyes of Empty Death | OGL | legacy | 13 | missing |
| Pathfinder #185: A Taste of Ashes | OGL | legacy | 13 | missing |
| Pathfinder #205: Singer, Stalker, Skinsaw Man | ORC | remaster | 13 | missing |
| Pathfinder #209: Destroyer's Doom | ORC | remaster | 13 | missing |
| Pathfinder #220: Crypt of Runes | ORC | remaster | 13 | missing |
| Pathfinder Stolen Fate Player's Guide | OGL | legacy | 13 | present |
| Pathfinder #149: Against the Scarlet Triad | OGL | legacy | 12 | missing |
| Pathfinder #161: Belly of the Black Whale | OGL | legacy | 12 | missing |
| Pathfinder #206: Bring the House Down | ORC | remaster | 12 | missing |
| Pathfinder #212: A Voice in the Blight | ORC | remaster | 12 | missing |
| Pathfinder Adventure: Rusthenge | OGL | legacy | 12 | missing |
| Pathfinder Adventure: The Fall of Plaguestone | OGL | legacy | 12 | missing |
| Organized Play Foundation | OGL | legacy | 11 | missing |
| Pathfinder #147: Tomorrow Must Burn | OGL | legacy | 11 | missing |
| Pathfinder #195: Heavy is the Crown | OGL | legacy | 11 | missing |
| Pathfinder #207: The Resurrection Flood | ORC | remaster | 11 | present |
| Pathfinder #211: The Secret of Deathstalk Tower | ORC | remaster | 11 | missing |
| Pathfinder Adventures: Troubles in Grayce | ORC | remaster | 11 | missing |
| Gatewalkers Player's Guide (Remastered) | ORC | remaster | 10 | missing |
| Pathfinder #148: Fires of the Haunted City | OGL | legacy | 10 | missing |
| Pathfinder #150: Broken Promises | OGL | legacy | 10 | missing |
| Pathfinder #216: The Acropolis Pyre | ORC | remaster | 10 | present |
| Pathfinder Agents of Edgewatch Player's Guide | OGL | legacy | 10 | missing |
| Pathfinder #154: Siege of the Dinosaurs | OGL | legacy | 9 | missing |
| Pathfinder #166: Despair on Danger Island | OGL | legacy | 9 | missing |
| Pathfinder #214: The Broken Palace | ORC | remaster | 9 | missing |
| Pathfinder #223: Hell's Destiny | ORC | remaster | 9 | present |
| Pathfinder Adventure: The Slithering | OGL | legacy | 9 | missing |
| Pathfinder Age of Ashes Player's Guide | OGL | legacy | 9 | missing |
| Pathfinder Extinction Curse Player's Guide | OGL | legacy | 9 | missing |
| Pathfinder Spore War Player's Guide | ORC | remaster | 9 | missing |
| Pathfinder Wake the Dead #1 | OGL | legacy | 9 | missing |
| Pathfinder #158: Sixty Feet Under | OGL | legacy | 8 | missing |
| Pathfinder #163: Ruins of Gauntlight | OGL | legacy | 8 | missing |
| Pathfinder #173: Doorway to the Red Star | OGL | legacy | 8 | missing |
| Pathfinder #178: Punks in a Powder Keg | OGL | legacy | 8 | missing |
| Pathfinder #204: Stage Fright | ORC | remaster | 8 | missing |
| Pathfinder #213: Thirst for Blood | ORC | remaster | 8 | missing |
| Pathfinder #215: To Blot Out the Sun | ORC | remaster | 8 | present |
| Pathfinder Beginner Box: Secrets of the Unlit Star | ORC | remaster | 8 | present |
| Pathfinder Curtain Call Player's Guide | ORC | remaster | 8 | missing |
| Pathfinder Lost Omens Ancestry Guide | OGL | legacy | 8 | present |
| Pathfinder Seven Dooms for Sandpoint Player's Guide | OGL | legacy | 8 | missing |
| Pathfinder #153: Life's Long Shadows | OGL | legacy | 7 | missing |
| Pathfinder #181: Zombie Feast | OGL | legacy | 7 | missing |
| Pathfinder #221: Into the Apocalypse Archive | ORC | remaster | 7 | missing |
| Pathfinder Abomination Vaults Player's Guide | OGL | legacy | 7 | missing |
| Pathfinder Bastion of Blasphemies Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Hell's Destiny Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Kingmaker Player's Guide | OGL | legacy | 7 | missing |
| Pathfinder Lost Omens Hellfire Dispatches | ORC | remaster | 7 | missing |
| Pathfinder Myth-Speaker Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Revenge of the Runelords Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Vaultlines Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder #177: Burning Tundra | OGL | legacy | 6 | missing |
| Pathfinder #184: The Ghouls Hunger | OGL | legacy | 6 | missing |
| Pathfinder Adventure: Malevolence | OGL | legacy | 6 | missing |
| Pathfinder Adventure: Threshold of Knowledge | OGL | legacy | 6 | missing |
| Pathfinder Bestiary | OGL | legacy | 6 | missing |
| Pathfinder Blog: Pathfinder Society Year 4 Rule Updates | OGL | legacy | 6 | missing |
| Pathfinder Blood Lords Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Fists of the Ruby Phoenix Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Gatewalkers Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Hellbreakers Player's Guide | ORC | remaster | 6 | missing |
| Pathfinder Lost Omens Absalom, City of Lost Omens | OGL | legacy | 6 | missing |
| Pathfinder Outlaws of Alkenstar Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Quest for the Frozen Flame Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Season of Ghosts Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Shades of Blood Player's Guide | ORC | remaster | 6 | missing |
| Pathfinder Sky King's Tomb Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Treasure Vault | ORC | remaster | 6 | missing |
| Pathfinder Treasure Vault (Remastered) | OGL | remaster | 6 | missing |
| Pathfinder Triumph of The Tusk Player's Guide | ORC | remaster | 6 | missing |
| Pathfinder Wardens of Wildwood Player's Guide | ORC | remaster | 6 | missing |
| Pathfinder #162: Ruins of the Radiant Siege | OGL | legacy | 5 | missing |
| Pathfinder Claws of the Tyrant | ORC | remaster | 5 | missing |
| Pathfinder Lost Omens The Mwangi Expanse | OGL | legacy | 5 | present |
| Pathfinder Lost Omens Tian Xia World Guide | ORC | remaster | 5 | missing |
| Pathfinder Strength of Thousands Player's Guide | OGL | legacy | 5 | missing |
| Pathfinder #167: Ready? Fight! | OGL | legacy | 4 | missing |
| Pathfinder #217: Death Sails a Wine-Dark Sea | ORC | remaster | 4 | present |
| Pathfinder Abomination Vaults Hardcover Compilation | OGL | legacy | 4 | missing |
| Pathfinder Adventure: Night of the Gray Death | OGL | legacy | 4 | missing |
| Pathfinder Adventure: The Enmity Cycle | OGL | legacy | 4 | missing |
| Pathfinder Adventure: Troubles in Otari | OGL | legacy | 4 | missing |
| Pathfinder Bestiary 2 | OGL | legacy | 4 | missing |
| Pathfinder Monster Core 2 | ORC | remaster | 4 | missing |
| Pathfinder Wake the Dead #4 | OGL | legacy | 4 | missing |
| Pathfinder #159: All or Nothing | OGL | legacy | 3 | missing |
| Pathfinder #174: Shadows of the Ancients | OGL | legacy | 3 | missing |
| Pathfinder Blog: April Fools | OGL | legacy | 3 | missing |
| Pathfinder Wake the Dead #2 | OGL | legacy | 3 | missing |
| Pathfinder #146: Cult of Cinders | OGL | legacy | 2 | missing |
| Pathfinder #168: King of the Mountain | OGL | legacy | 2 | present |
| Pathfinder Adventure: Little Trouble in Big Absalom | OGL | legacy | 2 | missing |
| Pathfinder Adventure: Shadows at Sundown | OGL | legacy | 2 | missing |
| Pathfinder Beginner Box | ORC | remaster | 2 | missing |
| Pathfinder Society Quest #5: The Dragon who Stole Evoking Day | OGL | legacy | 2 | missing |
| Pathfinder Treasure Vault (Remastered) | OGL | legacy | 2 | missing |
| Pathfinder Wake the Dead #3 | OGL | legacy | 2 | missing |
| Pathfinder #145: Hellknight Hill | OGL | legacy | 1 | missing |
| Pathfinder #188: They Watched the Stars | OGL | legacy | 1 | missing |
| Pathfinder Adventure: A Few Flowers More | OGL | legacy | 1 | missing |
| Pathfinder Adventure: A Fistful of Flowers | OGL | legacy | 1 | missing |
| Pathfinder Beginner Box: Hero's Handbook | OGL | legacy | 1 | missing |
| Pathfinder Blog: The Waters of Stone Ring Pond | OGL | legacy | 1 | missing |
| Pathfinder Dark Archive | OGL | legacy | 1 | present |
| Pathfinder Lost Omens High Seas | ORC | legacy | 1 | present |
| Pathfinder One-Shot #2: Dinner at Lionlodge | OGL | legacy | 1 | missing |
| Pathfinder Society Quest #10: The Broken Scales | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-03: Escaping the Grave | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-15: The Blooming Catastrophe | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-19: Iolite Squad Alpha | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-23: The Star-Crossed Court | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-24: Lightning Strikes, Stars Fall | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #2-22: Breaking the Storm: Excising Ruination | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #4-11: Prisoners of the Electric Castle | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #6-05: Silver Bark, Golden Blades | ORC | remaster | 1 | missing |
