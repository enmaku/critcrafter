# Where language rarity comes from

Research for [#33](https://github.com/enmaku/critcrafter/issues/33), map [#32](https://github.com/enmaku/critcrafter/issues/32). Checked 2026-12-29.

## Answer

The pinned Foundry checkout has it. `foundryvtt/pf2e` at `909e0d084efa09a58c66da24c75f85d2fcc7ced1` holds `LANGUAGES_BY_RARITY.pf2e` in
[`src/module/actor/creature/values.ts`](https://github.com/foundryvtt/pf2e/blob/909e0d084efa09a58c66da24c75f85d2fcc7ced1/src/module/actor/creature/values.ts),
with four lists: `common`, `uncommon`, `rare` and `secret`. Its keys are the same slugs our ancestry entries use.
It rates all 47 languages the picker offers. It is not in `packs/` or `static/lang/`, so the ingest does not read it today.

## What the picker offers today

The bundle has no language list. `Rulebook.languages` (`src/features/critcrafter/engine/rulebook.js`) is the union of every
ancestry's `languages.value` and `additionalLanguages.value`, without `common`: 47 slugs from 38 ancestries. Names are
made from the slug (`languageName`). Anything else can be typed as a custom language (`engine/build/kinds/languages.js`).

With the switch off, Foundry's lists leave:

- **10 common:** draconic, dwarven, elven, fey, gnomish, goblin, halfling, jotun, orcish, sakvroth.
- **Hidden, 28 uncommon and 9 rare** (table below).

## How it maps onto our list

Match on slug; no translation table is needed. The pf2e block also has an `sf2e` sibling, which must not be read
(there, for example, Elven is uncommon).

Outside the offered list:

- **Common** is not a slug in the rarity lists. Foundry treats `common` as common and as an alias of the world's common
  tongue, `taldane` by default
  ([`values.ts`](https://github.com/foundryvtt/pf2e/blob/909e0d084efa09a58c66da24c75f85d2fcc7ced1/src/module/actor/creature/values.ts),
  [tag selector](https://github.com/foundryvtt/pf2e/blob/909e0d084efa09a58c66da24c75f85d2fcc7ced1/src/module/system/tag-selector/languages.ts)).
  `taldane` is common too, but no ancestry lists it, so the picker does not offer it.
- **Wildsong** is `secret`, and **requian** `uncommon`. Both are only granted, so they show as already known. The Player Core
  says rare and secret languages "can only be discovered through play"
  ([Player Core p. 89](https://2e.aonprd.com/Rules.aspx?ID=2095)).
- Foundry rates 118 pf2e languages (11 common, 49 uncommon, 57 rare, 1 secret). Most are not offered, including
  regional ones such as Hallit, Kelish and Varisian. Adding them is a separate question from rarity.

## Coverage and disagreements

Compared with [Archives of Nethys](https://2e.aonprd.com/Languages.aspx) (AoN), Paizo's licensed rules reference, queried
through its public search index (`category: language`, taking the remaster entry where there is one). **Bold** marks a difference.

| Slug | Foundry name | Foundry (pf2e) | Archives of Nethys | AoN source |
| --- | --- | --- | --- | --- |
| aklo | Aklo | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=164) |
| alghollthu | Alghollthu | uncommon | uncommon | [Bestiary](https://2e.aonprd.com/Languages.aspx?ID=24) |
| amurrun | Amurrun | uncommon | uncommon | [Bestiary](https://2e.aonprd.com/Languages.aspx?ID=25) |
| arboreal | Arboreal | uncommon | uncommon | [Bestiary](https://2e.aonprd.com/Languages.aspx?ID=26) |
| azlanti | Azlanti | **rare** | uncommon | [World Guide](https://2e.aonprd.com/Languages.aspx?ID=49) |
| boggard | Boggard | uncommon | uncommon | [Bestiary](https://2e.aonprd.com/Languages.aspx?ID=27) |
| chthonian | Chthonian | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=114) |
| cyclops | Cyclops | uncommon | uncommon | [Bestiary](https://2e.aonprd.com/Languages.aspx?ID=30) |
| diabolic | Diabolic | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=117) |
| draconic | Draconic | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=156) |
| dwarven | Dwarven | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=157) |
| dziriak | D'ziriak | **rare** | uncommon | [Bestiary 2](https://2e.aonprd.com/Languages.aspx?ID=58) |
| elven | Elven | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=158) |
| empyrean | Empyrean | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=115) |
| fey | Fey | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=119) |
| gnomish | Gnomish | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=159) |
| goblin | Goblin | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=160) |
| halfling | Halfling | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=161) |
| iruxi | Iruxi | uncommon | uncommon | [Bestiary](https://2e.aonprd.com/Languages.aspx?ID=32) |
| jistkan | Jistkan | **rare** | uncommon | [Bestiary 2](https://2e.aonprd.com/Languages.aspx?ID=59) |
| jotun | Jotun | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=162) |
| kholo | Kholo | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=122) |
| kitsune | Kitsune | uncommon | uncommon | [Pathfinder #166: Despair on Danger Island](https://2e.aonprd.com/Languages.aspx?ID=86) |
| minaten | Minatan | rare | rare | [Pathfinder #167: Ready? Fight!](https://2e.aonprd.com/Languages.aspx?ID=90) |
| muan | Muan | uncommon | uncommon | [Rage of Elements](https://2e.aonprd.com/Languages.aspx?ID=108) |
| nagaji | Nagaji | uncommon | uncommon | [Pathfinder #166: Despair on Danger Island](https://2e.aonprd.com/Languages.aspx?ID=87) |
| necril | Necril | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=165) |
| orcish | Orcish | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=163) |
| petran | Petran | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=109) |
| pyric | Pyric | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=110) |
| sakvroth | Sakvroth | common | common | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=118) |
| samsaran | Samsaran | rare | rare | [Bestiary 3](https://2e.aonprd.com/Languages.aspx?ID=69) |
| shadowtongue | Shadowtongue | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=166) |
| strix | Strix | **rare** | uncommon | [Pathfinder #147: Tomorrow Must Burn](https://2e.aonprd.com/Languages.aspx?ID=50) |
| surki | Surki | rare | rare | [Howl of the Wild](https://2e.aonprd.com/Languages.aspx?ID=176) |
| sussuran | Sussuran | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=111) |
| tang | Tang | **uncommon** | no entry | - |
| tanuki | Tanuki | **rare** | no rarity trait | [Tian Xia Character Guide](https://2e.aonprd.com/Languages.aspx?ID=179) |
| tengu | Tengu | uncommon | uncommon | [Bestiary](https://2e.aonprd.com/Languages.aspx?ID=47) |
| thalassic | Thalassic | uncommon | uncommon | [Player Core](https://2e.aonprd.com/Languages.aspx?ID=113) |
| tien | Tien | uncommon | uncommon | [GM Core](https://2e.aonprd.com/Languages.aspx?ID=173) |
| tripkee | Tripkee | uncommon | uncommon | [Player Core 2](https://2e.aonprd.com/Languages.aspx?ID=178) |
| utopian | Utopian | uncommon | uncommon | [Bestiary](https://2e.aonprd.com/Languages.aspx?ID=36) |
| vudrani | Vudrani | uncommon | uncommon | [GM Core](https://2e.aonprd.com/Languages.aspx?ID=175) |
| wayang | Wayang | **uncommon** | no rarity trait | [Tian Xia Character Guide](https://2e.aonprd.com/Languages.aspx?ID=180) |
| yaksha | Yaksha | **rare** | no rarity trait | [Tian Xia Character Guide](https://2e.aonprd.com/Languages.aspx?ID=181) |
| ysoki | Ysoki | **uncommon** | no rarity trait | [Player Core 2](https://2e.aonprd.com/Languages.aspx?ID=189) |

- **Tang** has no AoN language entry. The [Yaksha ancestry](https://2e.aonprd.com/Ancestries.aspx?ID=92) page names it as
  plain text, without a link. Foundry rates it uncommon.
- **Azlanti, D'ziriak, Jistkan, Strix:** AoN shows uncommon, from pre-remaster books. Foundry says rare. This research did
  not find a published source for Foundry's rating.
- **Tanuki, Wayang, Yaksha, Ysoki:** the AoN entries carry no rarity trait, and its index reports that as `common`.
  Foundry says rare, uncommon, rare, uncommon.
- The other 38 agree.

So AoN is not a better primary source here: it would show four more languages by default on the strength of a missing
trait. Following Foundry also matches what the table's players see in Foundry.

## Region and ancestry

Rarity is a property of the language in a setting. Access is what varies.

- **Region.** Common and uncommon are judged "around the Inner Sea"
  ([Player Core p. 89](https://2e.aonprd.com/Rules.aspx?ID=2095)). Regional languages "are uncommon outside the region of
  their genesis", and a character from the region has access
  ([Player Core p. 34](https://2e.aonprd.com/Rules.aspx?ID=2070),
  [p. 89](https://2e.aonprd.com/Rules.aspx?ID=2096)). Which language Common means also depends on the region. Foundry lets a
  GM change the lists for a world
  ([homebrew settings](https://github.com/foundryvtt/pf2e/blob/909e0d084efa09a58c66da24c75f85d2fcc7ced1/src/module/system/settings/homebrew/data.ts));
  the pinned lists are its Golarion defaults. Tien and Vudrani are the offered regional languages.
- **Ancestry.** An ancestry does not change a rarity, but its entry lists languages the character may choose
  ([Player Core p. 89](https://2e.aonprd.com/Rules.aspx?ID=2095)), uncommon ones included: a dwarf's list has Petran.
  28 of the 38 ancestries list at least one uncommon or rare language.

**Consequence to decide in the spec.** The map settled that pickers do not work out access. With the switch off, a dwarf
will therefore not see Petran, although the Dwarf entry offers it.

## Licence

- Foundry's project licence: Apache 2.0 for its HTML, CSS and JavaScript; game content is used under Foundry's agreement
  with Paizo, and game mechanics under the OGL
  ([README](https://github.com/foundryvtt/pf2e/blob/909e0d084efa09a58c66da24c75f85d2fcc7ced1/README.md#licenses)).
  The repo also ships an [ORC notice](https://github.com/foundryvtt/pf2e/blob/909e0d084efa09a58c66da24c75f85d2fcc7ced1/static/licenses/ORCLicense.md).
- The list in `values.ts` has no per-language book or licence tag, unlike pack entries. The languages come from both
  ORC books (Player Core) and OGL-era books (Bestiary, Adventure Paths).
- AoN's compilation layer is already an open counsel question for this project ([LICENCE.md](LICENCE.md)). Using Foundry
  adds nothing to it.

This is a description of the sources, not legal advice. Whether a bare rarity rating needs a licence tag is the owner's call.

## What the ingest needs

Suggested, the smallest change found:

1. Add `src/module/actor/creature` to the sparse checkout (`docs/critcrafter/runbook.md`, "Clone and pin"), in existing
   clones too.
2. In `scripts/critcrafter-ingest.mjs`, read `LANGUAGES_BY_RARITY.pf2e` from `values.ts`, beside `readLang`. It is
   TypeScript, so this is a text parse: fail the build if the block or one of its lists is missing.
3. In the bundle build, give each ancestry entry `system.languageRarity`, a `{ slug: rarity }` map for the non-common
   languages it lists. The rarity then travels under the tags of an entry that already names the language: no new
   category, file or attribution row. Fail the build on a listed slug that has no rarity.
4. In `Rulebook.languages`, merge those maps and put `rarity` on each language. `choice()` already spreads the language
   into its option, so the picker receives it.
5. **Strip `rarity` in `store()`.** `named()` returns the rulebook's own object, so the new field would otherwise be
   saved into the character document.
6. Regenerate `public/critcrafter/rules/` (`npm run critcrafter:bundle`).

Picker notes: a language already chosen stays shown. With the switch off, typing a hidden name would offer "Add custom",
and `store()` would then resolve it to the real language. The spec should say whether that is wanted.

**Alternative:** hand-authored `tables/language-rarity-*.json`, cited per book. It needs no TypeScript parse, but one
table has one licence, so it needs an ORC and an OGL table, and it does not follow the pin by itself.
