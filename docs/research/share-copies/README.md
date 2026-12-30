# Share Copies of the table's characters

Evidence for [the table parity map](https://github.com/enmaku/critcrafter/issues/5), collected for #9. Not a product input: the import stays export-only.

Each file holds `shareCopy` (Pathbuilder's saved character, what was clicked) and `export` (`json.php`, what Pathbuilder computed). Taraan's export was fetched again a day after the Share Copy (see below). Removed: `webID`, portrait filename, character notes. Share and export ids are not recorded.

Captured: Yggostrus, Lithrei (2026-12-28), Taraan, Cy'An, Solanum (2026-12-29). **Solanum's export is out of date** (level 1; see below).

## Yggostrus

| Gap | Share Copy | In the export? |
| --- | --- | --- |
| Bonus cantrip (session 1 award) | `hashMapBonusSpellSlots.Summoner."0": 1`; Stabilize in slot `SummoneruserBonus0&0` | Only as 6 cantrips against `perDay` 5 |
| Trained skills | `hashMapTrainedOnlySkillChoices`: standard Nature, Thievery, Diplomacy; Eidolon Contact: Religion | Final ranks only |
| Lores | Dragon Eidolon from the background; Forest and Academia from two Additional Lore feats in UUID-keyed (custom) slots | Lores listed; the feats' choices are `null` |
| Dubious Knowledge | Not among the picks: Eidolon Contact grants it (Foundry background data) | "Awarded Feat" |
| Eidolon | Dragon; acid; Primal; attacks Jaws (acid) and Tail (no damage type stored); no attribute choice stored | None of the attacks |
| Gauntlets of the Rain-Scribes | Custom item: bulk 1, trait "3rd Party", "Binding Trait: Plant". No weapon numbers | Name only |
| Custom trackers | Buffs "Gauntlet Charges" (value 2) and "Rain Scribe Survival Check Bonus" (inactive; Sense Direction, Subsist, Track) | Absent |
| Gauntlet spells | Take Root and Verdant Sprout in user bonus slots of "Other Spells" | Listed under "Other Spells" |

Not answered by Yggostrus: second class key attribute, container contents (one unnamed, empty), `listUserBonusFeats` and custom skill increases (both absent). Lithrei answers all but custom skill increases. Pathbuilder omits default values, so an absent field is not proof of no choice.

## Lithrei

| Gap | Share Copy | In the export? |
| --- | --- | --- |
| Second class key attribute | `dualClassKeyAbility: 3` (Int) | Only as the second entry of `classBoosts` |
| Variants | `freeArchetype`, `ancestryParagon`, `dualClass` | Inferred from feat slot names and `dualClass` |
| Added by hand | `listUserBonusFeats`: Oracle Dedication at level 1 | "Awarded Feat", like granted ones |
| Skill picks | Seven standard, Stealth (Haunted), Medicine and Arcana (Oracle Dedication), Thievery (Free Archetype 2); Occultism increase at 2 | Final ranks only |
| Additional Lore | Custom feat slot at level 2, choice "Acedemia" | Choice is `null` |
| Custom Mixed Heritage | Second ancestry Samsaran, "No special vision" | Both appear in `specials` |
| Detective | Edgewatch Detective Dedication | "Detective Dedication" |
| Dancing Lights | A custom buff named after the spell | Absent |
| Branch Implement | Custom weapon: 2 hands, bulk 1, flail group, level 1 | d8, attack bonus |
| Bloodsalt folio | Custom item with no mechanics | Name only |
| Containers | `hashMapEquipmentContainers` and `inContainerID` | Also there: equipment rows carry the container id |

## Taraan

The `export` in `taraan.json` was fetched again on 2026-12-29, after the player re-exported (same id). No spell in it is missing from the Share Copy. The earlier fetch was out of date, and Taraan's findings on the map were taken from data like it, so recheck them.

Changed from the earlier fetch: Cleric spells (now Shield, Daze and Admonishing Ray three times), Heavy Rondache in place of Caster's Targe, Manual Dexterity in place of Tough on the familiar, handwraps and Healer's Tools added, +1 striking on Sharp Beak, less gold, no Magambya Lore, and Create Undead now listed in `rituals`.

| Gap | Share Copy |
| --- | --- |
| Session 1 cantrip | Dancing Lights in a bonus Cleric cantrip slot |
| Second class key attribute | `dualClassKeyAbility: 3` (Int) |
| Additional Lore | Archaeologist: ancient Mwangi expanse. Custom slot: Fey |
| Custom trackers, all switched on | "Margent" (+1 Recall Knowledge holding the book), "Steeped in history +1" (+2 at branch level 11), "Cascade bearers branch implement bonus" (Diplomacy and Society uses) |
| Custom weapons | Sharp Beak (d6, with +1 potency and striking set on it), Margent (1+ hands, bulk 1, club, d4 B, Mental) |
| Custom items | Scroll of Augury, Scroll of Fleet Step |
| Rituals | `listRituals`: Create Undead. The export lists it too |
| Familiar | Elemental Wisp (Earth); chosen abilities Independent and Manual Dexterity |
| Planned levels | Feats, boosts and skill increases chosen up to level 5, above the current level 2 |
| Leftovers | Entries from abandoned choices remain (a psychic cantrip, a Collegiate Attendant cantrip), so not every field is live |
| Smuggler's Sack | No item is inside it |

## Cy'An

Export and Share Copy agree on level, spells and gear. Gold differs (103 in the export, 113 saved), so one of the two is slightly older.

| Gap | Share Copy |
| --- | --- |
| Third Wizard cantrip | Guidance, in a bonus slot |
| Other bonus spells | Stabilize and Heal, under Other Spells |
| Additional Lore | Custom slot: Academia |
| Trained skill picks | Thievery, Deception, Arcana, Society, Stealth; Athletics from the Free Archetype slot |
| Dagger | +1 with the Authorized rune |
| Construct companion | Projectile Launcher modification |
| Rituals | Bonding Meal, in the export too |
| Second class | None |
| Planned levels | Picks up to level 4 |

## Solanum

**The export is level 1 and the saved character is level 2.** It lacks the level 2 feats, among other things. No newer export is expected (owner, 2026-12-29), so use it as a level 1 import and take level 2 choices from the Share Copy.

| Gap | Share Copy |
| --- | --- |
| Bonus Magus cantrip | Time Sense |
| Other bonus spells | Live Wire and Thunderstrike, under Other Spells; neither is in the export |
| Play state | `heroPoints: 0`, `damageTaken: 9` |
| Second class, Free Archetype | Neither is on |
