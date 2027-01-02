# Sogrom's D&D Dice - Damage Types

<img src="assets/cover.webp" alt="Some of the dice">

Roll fire dice for fire damage in Foundry VTT. There are 13 sets for [Dice So Nice](https://foundryvtt.com/packages/dice-so-nice), one for each type of damage in Dungeons & Dragons. They all move while they're on the table, 6 glow, and 2 can leave a trail as they roll. Use them like any other dice, or [tick a box](#dice-for-damage-rolls) and have them thrown for the damage they're named after.

> **For personal use only.** You're welcome to install the module and roll its dice in your own games. Please don't copy, reuse, share or republish any of it. Only Foundry Gaming, which makes Foundry VTT, may distribute it. This isn't an open source project, and contributions aren't accepted. See the [LICENSE](LICENSE).

[The dice](#the-dice) · [Installing](#installing) · [Choosing your dice](#choosing-your-dice) · [Dice for damage rolls](#dice-for-damage-rolls) · [Settings](#settings) · [Coins](#coins) · [Hidden rolls](#hidden-rolls) · [Sogrom's other dice](#sogroms-other-dice)

## The dice

Every set has a d2, d4, d6, d8, d10, d12, d20, d100, a Fate die (`/roll 1df`) and a coin. These are the d20s, as they look in Foundry. Sets marked 🔆 also glow, and sets marked 🐾 can leave a trail.

[Steel and Stone](#steel-and-stone) · [Wild Elements](#wild-elements) · [Raw Magic](#raw-magic)

### Steel and Stone

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/slashing.webp" width="190" alt="Slashing d20"><br>
      <b>Slashing</b><br>Red leather, and the bright cuts a blade leaves
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/piercing.webp" width="190" alt="Piercing d20"><br>
      <b>Piercing</b><br>Rank on rank of spear points
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/bludgeoning.webp" width="190" alt="Bludgeoning d20"><br>
      <b>Bludgeoning</b><br>Iron that's been beaten blue, and still rings
    </td>
  </tr>
</table>

### Wild Elements

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/fire.webp" width="190" alt="Fire d20"><br>
      <b>Fire 🔆 🐾</b><br>Flames that lick up past the number
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/cold.webp" width="190" alt="Cold d20"><br>
      <b>Cold</b><br>Frost that creeps in over black ice
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/lightning.webp" width="190" alt="Lightning d20"><br>
      <b>Lightning 🔆</b><br>Bolts that are gone as soon as they're there
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/thunder.webp" width="190" alt="Thunder d20"><br>
      <b>Thunder</b><br>Sand on a drum, drawing the shape of a sound
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/acid.webp" width="190" alt="Acid d20"><br>
      <b>Acid 🔆 🐾</b><br>Eating its way through a sheet of metal
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/poison.webp" width="190" alt="Poison d20"><br>
      <b>Poison</b><br>Violet fumes, with a skull in them
    </td>
  </tr>
</table>

### Raw Magic

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/force.webp" width="190" alt="Force d20"><br>
      <b>Force 🔆</b><br>A shield of small panes, shoved from behind
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/necrotic.webp" width="190" alt="Necrotic d20"><br>
      <b>Necrotic</b><br>Withered black, and the last of the life going out of it
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/radiant.webp" width="190" alt="Radiant d20"><br>
      <b>Radiant 🔆</b><br>The sun coming up behind each number
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/psychic.webp" width="190" alt="Psychic d20"><br>
      <b>Psychic 🔆</b><br>A thought that isn't yours
    </td>
  </tr>
</table>

## Installing

You need Foundry VTT v14 and Dice So Nice 7.0.0 or later. You don't need the books or modules the dice are named after.

1. On Foundry's setup screen, open **Add-on Modules** and choose **Install Module**.
2. Paste this into **Manifest URL**, and choose **Install**:

   ```
   https://github.com/IainFielding/Foundry-DnD-Dice-Damage-Types/releases/latest/download/module.json
   ```

3. Turn on **Sogrom's D&D Dice - Damage Types** and **Dice So Nice** in your world.

It's about 34 MB. To update, choose **Update** beside the module on the setup screen.

## Choosing your dice

Open Dice So Nice's settings and pick a set under **D&D: Damage Types**. Each player picks their own, for all their dice or for each type.

## Dice for damage rolls

These dice can be thrown for the damage they're named after, whatever dice you usually have: a flaming longsword that does 1d8 slashing and 1d6 fire gets a Slashing die and a Fire die. It's off until you ask for it. Both boxes are in Dice So Nice's settings, under **Preferences**:

- **Sogrom's dice for my damage rolls** is for any player, and changes only their own rolls. Everyone sees them.
- **Sogrom's dice for everyone's damage rolls** is for the GM, and does it for the whole table. Players who'd rather not can turn off **Apply optional dice role appearances**, just above it.

It doesn't change any of Dice So Nice's own settings, so unticking the box puts everything back as it was. If you or the GM have picked other dice for a type of damage there, those still come first. The dice follow the options you have on your usual dice, such as **Animated dice** and **Highest side**, if those are Sogrom's too.

It works for damage rolls in D&D, and for a roll with the type in it, such as `/roll 8d6[fire]`.

## Settings

These are in Dice So Nice's settings: choose the cog beside your dice pack. Each set has its own, and everyone sees what you pick. Only **Animated dice** starts turned on, so the rest are yours to turn on if you'd like them.

- **Animated dice:** turn it off to have a set's dice stay still.
- **The highest side:** to have the D&D dragon ampersand in place of the highest number, such as the 20 on a d20, use **Highest side**. The d4 and the coin stay as they are. It's only in D&D worlds, as the ampersand comes from the D&D system.
- **Trails:** Fire can leave embers and Acid can leave drips. They start turned off. To turn a set's trail on, use **Trail on the table**.
- **Reacting to the roll:** every set can react when a die rolls its highest number, or its lowest. Sets marked 🔆 shine brighter, or dim. On the others a bright gleam crosses the die, or its colour drains away. It starts turned off. To turn it on for a set, use **React to the highest and lowest numbers**. Coins, d2s, d4s and hidden rolls never react, and nor do any dice while **Animated dice** is off.
- **Hitting things:** Slashing, Bludgeoning, Lightning, Thunder and Force flash or bend when they hit something. Hidden rolls don't, and nor do any dice while **Animated dice** is off.
- **Flashing lights:** if you've turned on Foundry's **Photosensitive Mode**, dice don't flash, bend or react to rolls on your screen.
- **Seeing them for longer:** Dice So Nice clears dice away two seconds after they land. To give them longer, raise **Millisecs Before Hiding** or turn off **Automatically Hide** in its settings.
- **Seeing the glow:** turn on **Realistic lighting** and **Glowing lights** in Dice So Nice's settings.

If dice slow your computer down, turn down the shadows and the other graphics in Dice So Nice's settings.

## Coins

Flip a coin with `/roll 1dc`. It's gold in every set, with the set's own emblem engraved on heads and Foundry's logo on tails. A d2 is a coin with numbers, in the set's own look.

## Hidden rolls

Each set has its own ghost dice, with "?" on every side, so a hidden roll doesn't give its result away. They don't move, glow or leave a trail. Turn on **Show Ghost dice for hidden rolls** in Dice So Nice's settings.

## Sogrom's other dice

They all work together, and none of the sets are the same:

- [Sogrom's D&D Dice](https://github.com/IainFielding/Foundry-DnD-Dice) has 15 sets, for the core rulebooks and the starter set
- [Sogrom's D&D Dice - Forgotten Realms](https://github.com/IainFielding/Foundry-DnD-Dice-Forgotten-Realms) has 39 sets, for Faerûn and its adventures
- [Sogrom's D&D Dice - Eberron](https://github.com/IainFielding/Foundry-DnD-Dice-Eberron) has 9 sets, for Eberron
- [Sogrom's D&D Dice - Other Worlds](https://github.com/IainFielding/Foundry-DnD-Dice-Other-Worlds) has 18 sets, for Ravenloft, Theros, the Feywild and beyond
- [Sogrom's D&D Dice - World of Warcraft](https://github.com/IainFielding/Foundry-DnD-Dice-World-of-Warcraft) has 12 sets, for World of Warcraft
- [Sogrom's D&D Dice - Classes](https://github.com/IainFielding/Foundry-DnD-Dice-Classes) has 13 sets, for the classes
- [Sogrom's D&D Dice - Dragons](https://github.com/IainFielding/Foundry-DnD-Dice-Dragons) has 15 sets, for chromatic, metallic and gem dragons
- [Sogrom's D&D Dice - Species](https://github.com/IainFielding/Foundry-DnD-Dice-Species) has 31 sets, for the species, from the Aasimar to the Worgen
- [Sogrom's D&D Dice - Monsters](https://github.com/IainFielding/Foundry-DnD-Dice-Monsters) has 17 sets, for monsters from the Gelatinous Cube to the Tarrasque
- [Sogrom's D&D Dice - Legends & Villains](https://github.com/IainFielding/Foundry-DnD-Dice-Legends-Villains) has 24 sets, for famous heroes and villains

## Credits

Most of the symbols are from [game-icons.net](https://game-icons.net), by its contributors, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). This module isn't affiliated with or endorsed by Wizards of the Coast. See [LICENSE](LICENSE).

What's new is on the [releases page](https://github.com/IainFielding/Foundry-DnD-Dice-Damage-Types/releases).
