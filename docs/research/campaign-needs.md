# What the table will need for the rest of the campaign

Research for [#22](https://github.com/enmaku/critcrafter/issues/22), part of map [#5](https://github.com/enmaku/critcrafter/issues/5). 2026-12-28.
Mechanics only: no plot, and nothing from unplayed books or unreleased plans is named.

## Gist

- **The largest gap is not content, it is awards.** The branch ladder alone gives each character, outside any normal slot: up to two
  Additional Lore feats, a free dedication, about six skill feats, six skill increases, two general feats and three branch feats, plus
  conditional bonuses and daily abilities. The editor has no way to add any of these by hand.
- **Branch implements are partly expressible today** (a nicknamed published weapon with runes, plus "Attach spells").
- **The boundary widening covers most published things**, but not the Magaambyan feats and other archetypes (they are feats, so each
  has to be listed), nor **rituals**: the character model has no place for them.
- Every published player option checked for all six books and the Player's Guide is in the pinned Foundry clone, except as noted below.

## Coverage terms

| Term | Meaning |
| --- | --- |
| Today | Works in the current editor and bundle |
| Widening | The agreed boundary change (all spells, gear, backgrounds) brings it in |
| Table list | A feat or archetype that must be named to come in with "what the table uses" |
| GM award | Needs the one general award mechanism (#17); not built yet |
| User content | Needs user-defined content (#18); not built yet |
| Other | Said in the row |

## What the editor does today (checked in code at `440a414`, bundle `46-dcc223354d82`)

Paths are under `src/features/critcrafter/`.

| Capability | State | Evidence |
| --- | --- | --- |
| Custom modifier: one number per stat, always on, including resistances, weaknesses, speeds, DCs, slots and charges | Yes | `engine/statKeys.js` |
| Custom modifier raises a proficiency rank, or applies only in some situation | No (a number only) | `engine/numbers/stats/index.js:99` |
| Custom spellcasting source: prepared, spontaneous, charges or uses; one tradition | Yes | `editor/spells/SpellsTab.vue` |
| "Attach spells" to any carried item (staff with charges, or wand); off by default in Options | Yes | `editor/gear/AttachSpells.vue`, `editor/account/OptionsList.vue` |
| Item nickname, replacing the item's name everywhere | Yes | `engine/gear/inventory.js:41` |
| User-made item, weapon, feat, spell or ability | No. Unsupported entries come only from an import | `engine/plan.js:72`, `engine/build/sources/` |
| A feat, skill increase or trained skill outside a rules slot | No | `engine/build/sources/` |
| Free Archetype, Ancestry Paragon, Automatic Bonus Progression | Yes | `editor/shell/settingsRules.js` |
| Dual Class | No (#10, #13) | |
| Custom language; coins by denomination; free-text notes | Yes | `editor/plan/LangPicker.vue`, `editor/gear/GearSummary.vue`, `editor/plan/details.js` |
| Rituals | No. Imported names are kept and written back only | `engine/pathbuilder/spell-import.js:47-49` |
| Experience points | Not editable. The header shows a fixed "XP 0" even when an import carried XP | `editor/shell/SheetHeader.vue:20`, `engine/pathbuilder/read.js:52` |
| Hero points, generic counters, per-day ability uses, temporary effects other than Player Core conditions | No | `CONTEXT.md` ("Table state"), `engine/conditions/` |

## The needs

"Released" means the players can see the rule: the five pages in the campaign app's Rules tab (`src/domain/playerRules.js`), the
relationship tiles (their tooltips show full benefit text even when locked), Paizo's Player's Guide, or it has happened at the table.
Sources are paths in the `strength-of-thousands` repo.

### A. Branch ladder (`lessons/0018-magaambya-branches.html`, `data/magaambya-branches.json`; released)

Two branches per character. The primary branch's level is capped at character level, the secondary's at half of it. Levels below are
**branch levels**. The ladder runs to 20.

| Branch level | What it gives | Coverage |
| --- | --- | --- |
| 1 | Additional Lore in a branch Lore (a feat plus a Lore that scales) | Feat is in the bundle. **GM award** to place it |
| 2, then 11 | +1, later +2 circumstance to Recall Knowledge on one subject | Conditional. **GM award** note, or **User content** if it should be a toggle |
| 3 | Free Magaambyan Attendant Dedication (grants an arcane or primal cantrip and a skill rank) | Not in bundle; Foundry has it (legacy). **Table list** and **GM award** (it ignores the dedication limit) |
| 4, 9, 15, 19 | An extra skill feat for a branch skill, at rising proficiency caps | Feats are in the bundle. **GM award** |
| 5, 13, 17 | +1/+2/+3 circumstance to social checks with branch members | Conditional. **GM award** note or **User content** |
| 6, 10, 14, 18 | An extra skill increase in a branch skill (master from 10, legendary at 18). For a Lore branch, Additional Lore instead | **GM award** that raises a rank. A custom modifier cannot |
| 7 and 12 | The branch's 6th- and 10th-level Attendant feats; an extra class feat of that level if already held | All ten are in Foundry (legacy), none in the bundle. **Table list** and **GM award** |
| 8 | A fixed general feat per branch (Canny Acumen, Adopted Ancestry, Fleet, Toughness, Incredible Initiative), else any 1st-level one | All five are in the bundle. **GM award** |
| 16 | Reroll a branch skill check once a day | No sheet number. **GM award** note |
| 20 | A per-branch capstone: a daily high-rank spell, a larger extradimensional home, environmental immunities, a party-wide version of a branch feat, or a triple Recall Knowledge | **GM award** note; the daily spell could use a custom source |

Branch feat effects: a daily borrowed metamagic feat, a halcyon cantrip and 1st-rank spell, a Subsist upgrade, extradimensional
storage, no need to eat, a special movement action, and similar. Their Foundry entries carry almost no rule elements, so bringing them
into the boundary shows their text; the spell-granting one needs its spells held in a custom source.

The branch levels, banked "stars" and study checks are campaign progress, already tracked in the campaign app.
**Classroom advantages** (nine classmates, `data/spire-students.json`, released) change study checks only: no sheet number.

### B. Branch implements (`lessons/0013-branch-implements-gm-prep.html`, `cards/branch-implements.json`; released)

A 1-hand, Bulk 1 focus in any obvious shape that follows staff rules. Received at the first Study (any level, once the character can
cast). Coverage is for the closest build: a published weapon, nicknamed, with runes and attached spells.

| Part of the rule | Coverage today |
| --- | --- |
| Name, staff or 1-hand simple weapon statistics, weapon runes | Today (nickname; choose the weapon) |
| Cantrip plus 1st-rank spell at first, more slots and higher ranks at primary branch 3, 5, 7, 9, 12, 15, 18, 20; one swap per tier | Today, by editing the list by hand |
| Spells from any tradition | Partly: one tradition per item, others are flagged |
| One binding trait shared by all spells, fixed per character | Not enforced |
| Charges = highest rank + 1, plus an expended slot for prepared casters | Partly: the number can be set, but does not follow the rank |
| Off-list spells cost rank + 1 (cantrips 1) | No |
| Held benefit: a conditional +1/+2/+3 circumstance that depends on the branch | No (conditional). **User content** |
| Unarmed form (one character's gauntlets, using handwraps) | Today through Fist and handwraps, but without the name. **User content** |
| Eidolon gains the runes of the weapon or handwraps | Ordinary summoner rule |

A dedicated implement needs **User content** (an item with a trait filter, tier table, cost rule and conditional bonus) or accepting
the manual build. Current implements are on five characters (`cards/branch-implements.json`); three are unsupported imports today (#11).

### C. Other released table rules

| Need | Mechanics | Source | Level | Coverage |
| --- | --- | --- | --- | --- |
| Campus Crafting | Replaces Craft: 25% materials, school supplies, shorter time table. Magical and Alchemical Crafting gates | `lessons/0014-campus-crafting.html` | any | Today: coins, adding items, the feats. Formula books are not tracked |
| Spirit mask | A mundane worn mask with its animal written in its description | `lessons/0015-spirit-masks.html` | First Masking (about level 3) | **User content** (no custom item; no item note) |
| Mask enchantment | A found magic mask's abilities move onto the personal mask; or enchant it | same; `reference/sot-extracts/kindled-magic.txt` | 2+ | Widening brings the published masks; nickname covers the transfer |
| Mask Familiar, Adaptive Mask Familiar | The mask is a familiar; detach action; Mask Freeze ability; later 4 abilities a day | `lessons/0015` | feat 4, 6 | Not in bundle (feats and Mask Freeze are in Foundry). **Table list** plus familiar engine work |
| Later mask-themed options | Mentioned on the released page as a far-future unlock | `lessons/0015` | late | **Table list** |
| Uncommon spells from friendships | Six spells of rank 1 and 2, some heightening | `data/spire-students.json` | friendship, any level | Widening (all in Foundry, legacy; none in bundle) |
| Uncommon items from friendships | A recording charm (two grades) and a contact poison | same | item 1, 4, 6 | Widening (in Foundry, legacy) |
| Witch lesson from a friendship | Lesson, hex and familiar spell | same | with Basic Lesson | **Today** (lesson, hex and spell are in the bundle) |
| Sponsorship backgrounds (five) and Magaambya Academic | Uncommon backgrounds | Player's Guide | 1 | Widening (in Foundry, legacy) |
| Halcyon Speaker, Loremaster, Magic Warrior | Archetypes the Player's Guide suggests. Halcyon Speaker has its own spell slots | Player's Guide | 2 to 20 | **Table list**; Halcyon spellcasting needs engine work (its Foundry feats carry no casting rules) |
| Free archetype | The Player's Guide gives a druid or wizard multiclass archetype as a free archetype from level 2 | Player's Guide | 2+ | Today. The table's use differs (see questions) |
| Common is Mwangi | Language naming | session 0 | 1 | Today (custom language) |

### D. Hand-outs and house rules at the table (transcripts, sessions 0 to 8)

| Need | Mechanics | Level | Coverage |
| --- | --- | --- | --- |
| Caster dedication for characters without arcane or primal casting | Free dedication feat at level 1 (before Free Archetype's level 2) | 1 | **GM award** |
| Session 1 cantrip | One chosen cantrip per character, swappable. The printed version is innate, at will, and lapses when another cantrip source arrives | 1 | **GM award**. One of the six options (a merged legacy cantrip) is #14's question |
| Branch study results | See A. The table has awarded Additional Lore (success) and the Recall Knowledge bonus (critical success) | 1+ | **GM award** |
| Stipend and pay | 40 gp, 4 gp a month, 40 gp per study block, other rewards | any | Today (coins) |
| Hero points | Start at 1, maximum 3 | any | Other: tracker, if wanted |
| Perquisite beads | Cosmetic keepsake, one per session | any | Other: notes |
| Rare spell bought at a higher price | A rank 1 spell treated as rarer | any | Widening |
| Rituals performed or owned | A small shared-meal ritual (+1 or +2 circumstance), a warding ritual, a tattoo ritual, a limited-use undead-creation scroll | 1+ | **Other**: rituals have no place in the model, although the widening brings their entries |
| Temporary magical link from a ritual | Silent speech between tattooed characters until the next study block | 2 | **Other**: notes, or a user-defined effect |
| One-off study edge | A GM-granted advantage on a character's next study check | any | Other: table memory |
| Ongoing training | One character's training, with a possible later benefit | any | **GM award** if it pays out |
| Loot | Handwraps, staff, bracers, bracelet, talisman, potions, elixirs, scrolls, miniature, feather token | 1 to 3 | Handwraps, staff, bracers, bracelet, talisman, several potions and the miniature are in the bundle. The rest: Widening. One legacy hat exists in Foundry only under a different item, if at all (see below) |
| Campaign treasure with no rules | One folio, a key, bells | any | Today only as imported custom gear; new ones need **User content** |
| Loot tracking | Unclaimed loot and consumables are tracked as printed cards | any | Outside the editor |

### E. What the current characters already need

Covered in detail on [#5](https://github.com/enmaku/critcrafter/issues/5) and in `research/missing-items`: Dual Class (two characters),
a Detective dedication and its granted feat, awarded feats, a custom mixed heritage, a specific familiar Foundry lacks, legacy gear
(widening), branch implements (B), and backgrounds (widening). Nothing further was found in `heroes/*.json`, which are older than the
exports for some characters.

### F. Creatures and trackers

| Need | Coverage |
| --- | --- |
| Familiar (several), construct companion, dragon eidolon | Today, apart from the specific familiar (#11) and Mask Familiar |
| Summoned creature from an item or spell | Outside the model by design (`CONTEXT.md`, "Pet") |
| Staff, implement and wand charges | Today (custom source or attached spells) |
| Daily item and ability activations, hero points, user counters (one character already has an implement charge counter and a survival bonus toggle in Pathbuilder) | **User content** or a generic counter |
| Branch levels and stars, study checks, relationship hearts | Campaign app; not needed here unless the owner wants it |
| Conditions from study (fatigued from cramming) | Today (Player Core conditions) |

### G. Books not yet played

Checked: the toolbox chapters and research rules in the six book extracts, against the Foundry clone. In general terms:

| Kind of reward | Coverage |
| --- | --- |
| Several new archetypes and extra feats for one existing archetype, at levels 2 to 18 | In Foundry (legacy), not in bundle. **Table list** |
| A choice of top-level feats added to the free archetype | Same |
| Uncommon and rare spells, and rituals | Spells: Widening. Rituals: **Other** |
| Uncommon, rare and unique items, weapons, talismans, artifacts up to very high level | Widening (every name checked is in Foundry) |
| Items that lend spells | Staves: today once widened. Other effects: text only |
| Entries of a kind the bundle has no category for | **Other**, probably notes |
| Field research results | Extra branch levels (so more of A), and sometimes access to an archetype |
| Story boons: lasting numeric or resistance bonuses, and favours or currencies with no sheet number | Numbers: custom modifier. Others: **GM award** note or notes |
| Temporary states outside Player Core conditions | **Other**: custom modifiers by hand |
| Changes to how far a branch can advance | Campaign app |

The named list, for the GM only, is deliberately not in this repo.

## Foundry and data notes

- The Magaambyan, Halcyon Speaker, adventure and Player's Guide entries are all **legacy** printings with no remaster, so they need the legacy label.
- Not in Foundry by name: a Rage of Elements specific familiar, the custom mixed heritage, and the legacy Hat of the Magi (the clone has `mages-hat`, not checked to be its remaster; the cached AoN entry is in `cards/cache/aon/item/hat-of-the-magi.json`).
- Widening build problems (unclassified coverage, attribution rows, setting names) are measured in `research/widen-boundary` and grow with every feat on the table list.

## Candidate decision tickets

1. **What can a GM award grant?** (extends #17) Feats of any kind outside slots, skill increases and trained Lores, spells and cantrips, a dedication that ignores the dedication limit, a level-1 archetype feat, and note-only rewards. Should the branch ladder be presets, or free-form awards? Where is each one's note and source shown?
2. **Which feats and archetypes are on the table list?** Magaambyan Attendant (all branch feats and the mask feats), Halcyon Speaker, Loremaster, Magic Warrior, the Detective dedication, and later adventure archetypes. Now, or as they arrive? Who maintains the list, given the players must not see later ones early (the repo and bundle are public)?
3. **Halcyon spellcasting.** Its own slots and a combined arcane or primal list: model it, or use a custom source?
4. **Branch implements** (part of #18): manual build as documented, or a modelled item with trait filter, tier table, charge costs and held benefit?
5. **Conditional bonuses and counters** (part of #18): user-defined toggles and counters, or notes only?
6. **Custom items and item notes** (part of #18): spirit mask, treasure without rules, gauntlets.
7. **Rituals**: a place on the character for rituals, or notes?
8. **Mask Familiar**: a familiar granted by a worn item, with its own ability.
9. **Play trackers**: hero points, daily uses, experience (and the fixed "XP 0" chip, which looks like a defect), later point currencies.

## Questions for the owner

1. Does the table use the Player's Guide free archetype (druid or wizard, every even level)? One character's export has a different archetype in that slot, and some casters have none.
2. Does the session 1 cantrip stay once a character gets another cantrip source, as the table said it is swappable?
3. Are branch skill feats, skill increases and general feats chosen freely by the player, or approved one by one?
4. Do you award experience, or level by milestone? Should the editor show either?
5. Do players want hero points and daily uses in the editor, or are those on paper?
6. Are rituals something a character "has" on the sheet?
7. Should later-book options be held out of the public bundle until the party reaches them?
8. Is the gauntlets implement's unarmed form an approved exception, and do handwrap runes apply? (also on #18)

## Files

Read in full: all five released pages; all `lessons/*.html` (as text); `data/magaambya-branches.json`, `data/spire-students.json`;
`CONTEXT.md`, `NOTES.md`, `MISSION.md`, `RESOURCES.md`, `learning-records/`, `docs/adr/`; `reference/sot-player-rules-guide.md`,
`sot-session-log.md`, `sot-player-arcs.md`, `sot-campaign-overview.md`, `sot-thematic-guide.html`, `sot-campus-npcs.html`,
`sot-glossary-and-npcs.html`, `sot-magaambya-history.html`, `sot-nantambu.html`; `reference/sot-extracts/players-guide.txt`
(licence pages skimmed); `cards/branch-implements.json`; the research branches `missing-items`, `widen-boundary` (and `dual-class`,
`share-copies` in part); issues #5, #14, #17, #18.

Read in part:

- **Transcripts** `session-00` to `session-08` `edited.json`: **not read in full.** All non-play lines and lines matching mechanics keywords
  (about a fifth of the text); sessions 2 to 4 mostly the longer and keyword lines. There is no session 9 transcript.
- `heroes/*.json`: build and study fields (the retired hero skimmed only).
- `data/timeline.json`: every title, and descriptions matching reward keywords. `reference/sot-timeline.md`: first 150 lines.
- Six adventure extracts: **not read cover to cover.** Searched for feat, spell, item, ritual and reward wording; the toolbox and research sections found that way were read.
- `cards/`: hero loot card PDFs and custom card sheets (item names), `blacklist.json`, `gm_book1_campaign.py` (searched).

Skipped, with reason: `transcripts/*` raw, normalized and changelog files and `glossary.json` (`edited.json` is canonical; no rules);
`cards/cache/` beyond names and one item (copies of AoN rules); `cards/gm_book1_npcs.py`, `gm_book1_combat.py`, generators and templates
(NPC and monster cards, code); `src/` beyond the rules catalogue and relationship and study logic (app code); `reference/sot-session-prep-guide.md`
(searched; a writing recipe); `docs/agents/`, `.agents/`, `.claude/`, `.cursor/` (tooling), `scripts/`, config and lock files; images and
image manifests.

Coverage in this repo was checked by name against the bundle and the Foundry clone at `909e0d08`, and by reading the code paths cited.
Nothing was run in the browser, and no tests were run.
