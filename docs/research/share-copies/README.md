# Share Copies of the table's characters

Evidence for [the table parity map](https://github.com/enmaku/critcrafter/issues/5), collected for #21. Not a product input: the import stays export-only.

Each file holds `shareCopy` (Pathbuilder's saved character, what was clicked) and `export` (`json.php`, what Pathbuilder computed), captured together. Removed: `webID`, portrait filename, character notes. Share and export ids are not recorded.

Captured: Yggostrus (2026-12-28). Outstanding: Lithrei, Cy'An, Solanum, Taraan.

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

Not answered by this character: second class key attribute, container contents (one unnamed, empty), `listUserBonusFeats` and custom skill increases (both absent). Pathbuilder omits default values, so an absent field is not proof of no choice.
