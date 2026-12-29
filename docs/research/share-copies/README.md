# Share Copies of the table's characters

Evidence for [the table parity map](https://github.com/enmaku/critcrafter/issues/5), collected for #21. Not a product input: the import stays export-only.

Each file holds `shareCopy` (Pathbuilder's saved character, what was clicked) and `export` (`json.php`, what Pathbuilder computed), captured together. Removed: `webID`, portrait filename, character notes. Share and export ids are not recorded.

Captured: Yggostrus, Lithrei (2026-12-28). Outstanding: Cy'An, Solanum, Taraan.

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
