# Dual Class: rules, export and engine gaps

Research for enmaku/critcrafter#10 (map #5), 2026-12-28. Code read at `440a414`.

## Which book

Dual Class is **not** in GM Core. GM Core's variant list is Automatic Bonus Progression, Free Archetype, Level 0 Characters and
Proficiency without Level ([GM Core p. 82](https://2e.aonprd.com/Rules.aspx?ID=2739)). Dual Class is in the legacy **Gamemastery
Guide pp. 192-193**, with no remaster reprint found on Archives of Nethys (AoN, which hosts the book text). The issue, the map and
spec enmaku/portfolio-site#714 ("GM Core variant rules") should not attribute it to GM Core, and its citation and licence tag
should be the Gamemastery Guide (OGL).

Sources: [Dual-Class PCs](https://2e.aonprd.com/Rules.aspx?ID=1328), [Building](https://2e.aonprd.com/Rules.aspx?ID=1329),
[Spells](https://2e.aonprd.com/Rules.aspx?ID=1330), [Advancement](https://2e.aonprd.com/Rules.aspx?ID=1331),
[Playing](https://2e.aonprd.com/Rules.aspx?ID=1332).

## What the rules take from each class

| Thing | Rule | Source |
| --- | --- | --- |
| Everything not listed below | Both classes: initial proficiencies, class features, class feats | GMG p. 192 |
| Hit Points | Only the higher per-level value | GMG p. 192 |
| Trained skills | Both classes' automatic skills (including deity, mystery, patron, methodology), then the **larger** "additional" number + Int | GMG p. 192 |
| Proficiencies | The highest rank given for each statistic; they never add | GMG pp. 192-193 |
| Class feats | Both classes', at each class's own levels | GMG p. 193 |
| General feats, skill feats, skill increases, attribute boosts on level-up | Once per level. A level where only one class gives a skill feat or increase (rogue, investigator) still gives it | GMG p. 193 |
| Spellcasting | Kept entirely separate (cantrips, slots, repertoire or preparation), even with the same tradition | GMG p. 192 |
| Focus pool | One shared pool, maximum 3 | GMG p. 192; [Player Core p. 298](https://2e.aonprd.com/Rules.aspx?ID=2231) |
| Feats that scale with feat count (Resiliency) | GM should cap them, typically at half the number of class feats | GMG p. 193 |

Not stated by the variant (readings, not quotes):

- **Key attribute.** "Add everything from each class except Hit Points and starting skills" reads as **two** class boosts, one per
  class, and both exports do that. Nothing says what happens when both classes have the same key attribute (may both boosts go to
  it, or are the two classes one source?). Each class's DC and spells should use that class's own attribute, since each class page
  defines them that way.
- **Class DC.** Each class trains its own, so there are two.
- **Spellcasting proficiency.** Remaster classes train one "spell attack modifier / spell DC" and do not name a tradition, so
  "highest rank wins" could let one class's expert rank raise the other's spells, against "entirely separate". Cleric and Witch
  both reach expert at 7th, so Taraan is unaffected.
- **Own-class dedication.** "You can't select a multiclass archetype's dedication feat if you are already a member of that class"
  ([Player Core p. 215](https://2e.aonprd.com/Rules.aspx?ID=2129)). Applying it to both classes is the natural reading.

### The two characters

Class data: [Oracle](https://2e.aonprd.com/Classes.aspx?ID=61), [Investigator](https://2e.aonprd.com/Classes.aspx?ID=59) (Player
Core 2), [Cleric](https://2e.aonprd.com/Classes.aspx?ID=33), [Witch](https://2e.aonprd.com/Classes.aspx?ID=38) (Player Core),
matching the rules bundle's class entries.

| | Lithrei (Oracle / Investigator 2) | Taraan (Cleric / Witch 2) |
| --- | --- | --- |
| HP per level | 8 (both 8) | 8 (Cleric 8, Witch 6) |
| Class boosts | Cha and Int | Wis and Int |
| Perception, saves | Expert Perception and Reflex (Investigator), expert Will, trained Fortitude | Trained Perception and Reflex, expert Will; expert Fortitude from Warpriest |
| Attacks, armor | Martial (Investigator), light armor | Simple; armor from Warpriest doctrine |
| Trained skills | Religion, mystery's, Society, methodology's, then 4 + Int | Religion, deity's, patron's, then 3 + Int |
| Class feats by 2nd | Investigator 1 and 2, Oracle 2 | Cleric 2, Witch 2 |
| Skill increase at 2nd | Yes (Investigator) | None |
| Casting | Oracle only | Cleric (divine, Wis) and Witch (patron's tradition, Int; arcane here), plus the font |
| Familiar | None | From Witch |

## What the export says about the second class

From `lithrei-woeborn.json` and `taraan-skyseeker.json` in `docs/critcrafter/fixtures/pathbuilder-exports/` and the saved
`strength-of-thousands/heroes/` copies. The saved copies are older than the 2026-12-28 imports on #5 (Lithrei's feats have
changed), so only the file shape is relied on here.

**Stated**

- `dualClass`: the class name, nothing else. Null on single-class characters.
- `feats` slot labels name the class: `Investigator Feat 1`, `Investigator Feat 2`, `Oracle Feat 2`, `Cleric Feat 2`, `Witch Feat 2`.
- `spellCasters`: the second class has its own entry under its name (`Witch`: tradition, ability, proficiency, per-day, spells, prepared).
- `familiars`, and `focus` (keyed by tradition and attribute, not by class).

**Merged, so it has to be inferred**

- `abilities.breakdown.classBoosts` has two entries. In both files the order is class, then second class (`Cha, Int`; `Wis, Int`).
  `keyability` names only the first. Two samples do not prove the order, but the entries can also be matched to each class's
  allowed key attributes.
- `proficiencies` and `lores` hold final ranks, already the highest. The split between classes, and which skills were chosen, must
  be solved as for any import.
- `proficiencies.classDC` is one rank.
- `specials` mixes both classes' features without attribution. Subclass choices can be recognised by name there:
  `Life Mystery`, `Interrogation Methodology`, `Warpriest`, `The Inscribed One Patron`, `Lesson of the Elements`.
- `attributes.classhp` is one number (8 in both). Whether Pathbuilder writes the higher value or the first class's is unknown:
  no sample has a second class with more HP than the first.

**Might have to be asked:** any subclass choice `specials` does not name, the second key attribute if a file has only one class
boost, and whether an off-rules pick is a GM award. One exists: Lithrei, an Oracle, has an awarded
`Oracle Dedication` and an `Archetype Oracle` caster, which the own-class dedication rule forbids. Nothing about the two sample characters' second class clearly needs
asking; this was not tested, because the engine cannot yet build one.

## What spec #714 left unmodelled

"Out of Scope: Dual-Class...". "A dual-class character's second class becomes Unsupported entries", and the release bar was
"no unexplained differences, dual-class second classes aside". In code:

- `engine/pathbuilder/read.js` `dualClass()` stores one Unsupported "Second class" entry. `boosts()` cuts `classBoosts` to the
  group's count of 1, silently dropping the second boost.
- `engine/pathbuilder/unsupported.js`: on a dual-class file, every feat no slot took becomes Unsupported, even if the rules have it.
- `engine/pathbuilder/accepted-reasons.js`: `ctx.dual` accepts almost **every** difference on such a file as `dual-class` or
  `dual-class-caster` (also used by `export-check.js`). Parity for these characters is not being checked at all, and removing this
  blanket is how to check it.
- `engine/pathbuilder/write.js` writes `dualClass: null`, so export loses it.

## Where the engine assumes one class

Paths are under `src/features/critcrafter/engine/`.

| Area | Where | What assumes one class |
| --- | --- | --- |
| Data model | `character.js` slot ids; `build/sources/origin.js` | One `class` slot; `features()` runs for it only. Feature homes are `class:<feature>`, so a feature both classes have would collide |
| Class feat slots | `build/sources/feats.js`, `build/kinds/pick.js` (`who`) | One set, ids `class-<level>`, accepting one class trait. Needs a second set; skill, general and ancestry slots must be the union of levels, once each |
| Skills | `build/sources/skills.js`, `build/kinds/skills.js` | One class's increase levels and `additional` count; one `skills:class` slot |
| Proficiencies, class DC | `numbers/actor.js` | One `cls`: `class.trait`, `keyAttribute`, class ranks, spellcasting options. `raise()` already takes the maximum |
| HP | `numbers/stats/hitPoints.js` | First class entry's HP, not the higher |
| Boosts | `build/boostGroups.js` (`boostGroups`, `keyAttributeOf`) | One class boost group and one key attribute |
| Class DC, statistics | `numbers/stats/classDc.js`, `statistics.js` | "Own" class is one; a second would be treated as an archetype's DC |
| Focus | `casting/focus.js` `proficiencyOf` | A source that is not the first class gets the archetype rank rule |
| Casters | `casting/casters.js` | Already loops over every casting table, so a second class in play should cast. `abilityFrom: 'key'` reads the single key attribute |
| Spellcasting rank | `numbers/actor.js`, `numbers/stats/spellcasting.js` | One rank shared by all class casters |
| Feat grants | `build/sources/granted.js` (`ownClass`, `classOnly`, `ofClass`) | Reads slot `class` only |
| Prerequisites | `prerequisites/dedication.js`, `check.js`, `standing.js` | Own-class dedication ban, "your class is", `class-hp` use the first |
| Familiar | `pets/familiar/index.js`, `numbers.js` | Patron ability and casting attribute only if the first class slug is `witch` or casts. Taraan's familiar is affected |
| Eidolon | `pets/eidolon/index.js` | A second-class Summoner would be treated as the dedication |
| Import | `pathbuilder/read.js` `slotOfLabel` | `Oracle Feat 2` and `Investigator Feat 2` both map to `class-2` |
| Export | `pathbuilder/write.js` | One class name, `classhp`, class DC, class-feat label |
| File and UI | `document/index.js`, `document/write.js`, `editor/library/library.js`, `editor/store/engine.js` | One class name. The format's `variants` has no dual-class switch |

The sheet function already partly knows about `dualClass` (class line, eidolon, familiar, name variants).

Not checked: the editor's Vue components (how the plan and class picker would show two classes), and whether any table keyed by
class misbehaves when two apply. The Gamemastery Guide text was read on AoN, not in the book, and Paizo errata were not checked
separately.
