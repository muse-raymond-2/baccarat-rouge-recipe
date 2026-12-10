// Baccarat Rouge 540 — Home Recipe (inspired-by blend)
// Prints the recipe to stdout and writes it to entry.txt:
// /output/entry.txt in the grader sandbox, ./entry.txt as a local fallback.
// All proportions are in drops (1 drop is about 0.05 ml).
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE = `Baccarat Rouge 540: The Home Recipe
=====================================
An original inspired-by blend built from the public notes of the
commercial scent. It is not a copy of the commercial formula.

The scent in one line
---------------------
Saffron and jasmine on top, amberwood and ambergris in the heart,
and fir balsam, cedar, sugar cane, ambroxan and oakmoss in the base:
a warm, sweet, mineral amber that glows on skin.

What you need (materials)
--------------------------
- Saffron absolute, 10% dilution in DPG
- Jasmine sambac absolute
- Amberwood aroma chemical (e.g. Ambrocenide or an amberwood base)
- Ambergris tincture 3% (or an ambergris accord built on ambroxan)
- Fir balsam absolute
- Cedarwood Virginia essential oil
- Sugar cane absolute (or a cane-sugar accord)
- Ambroxan, 10% solution in perfumer's alcohol
- Oakmoss absolute, IFRA-compliant low-atranol grade
- Perfumer's alcohol (SDA 40B / 190-proof ethanol)
- 30 ml dark glass spray bottle, a small glass beaker, glass stirring
  rod, a 1 ml pipette, labels

Where to find them
-------------------
Perfumery suppliers that sell to hobbyists: Perfumer's Apprentice,
Creating Perfumes, Pell Wall, Hermitage Oils and Eden Botanicals all
stock these absolutes, tinctures and aroma chemicals in 5-15 ml sizes.
Buy the smallest sizes; a few millilitres of each lasts many batches.
Oakmoss must be the IFRA-compliant low-atranol grade, not raw oakmoss.

The formula (makes one 30 ml bottle of eau de parfum, ~15%)
------------------------------------------------------------
One drop is about 0.05 ml. Blend the concentrate first (90 drops,
about 4.5 ml), then dilute. Work base notes first so the heavy
materials anchor the blend, then heart, then top.

Base — 50 drops:
  Oakmoss absolute ............... 4 drops
  Fir balsam absolute ............ 8 drops
  Cedarwood Virginia ............. 12 drops
  Sugar cane absolute ............ 6 drops
  Ambroxan 10% solution .......... 20 drops

Heart — 22 drops:
  Amberwood ...................... 12 drops
  Ambergris tincture 3% .......... 10 drops

Top — 18 drops:
  Saffron absolute 10% ........... 8 drops
  Jasmine sambac absolute ........ 10 drops

Ambroxan takes the largest single share on purpose: it is the
mineral, salty-sweet backbone the whole scent hangs on.

Order of blending
-----------------
1. Into the beaker, add the base notes in this order: oakmoss,
   fir balsam, cedarwood, sugar cane, then ambroxan. Stir gently.
2. Add the heart: amberwood, then ambergris tincture. Stir again.
3. Add the top: jasmine sambac, then saffron absolute last, so the
   saffron sits bright on top instead of sinking into the base.
4. Let the concentrate rest, covered, for 24 hours so the notes marry.

Dilution to a wearable strength
-------------------------------
5. Pour the rested concentrate into the 30 ml bottle.
6. Top up with perfumer's alcohol to the 30 ml mark (about 25.5 ml).
   The result is roughly 15% fragrance: eau de parfum strength.
7. Cap, label with the name and the date, and shake gently once.

Maceration (the wait that makes it work)
----------------------------------------
8. Store the sealed bottle in a cool, dark place for 4 to 6 weeks,
   shaking it gently once a week. Two weeks is the bare minimum,
   but the saffron-ambergris glow only fully rounds out after a
   month. Do not heat it to speed this up; heat flattens the top.

How to apply
------------
- Two to three sprays on pulse points: wrists, neck, behind the ears.
- Spray from 15 cm away and let it dry on its own. Do not rub your
  wrists together; rubbing crushes the saffron top.
- One spray is enough for an office day; three will carry an evening.
- Patch-test on one wrist first and wait 24 hours. Do not spray on
  broken skin, and keep it away from flame: it is mostly alcohol.

How to store it
---------------
- Keep the bottle in its dark glass, upright, in a cool dark drawer.
- Keep it away from heat, sunlight and bathrooms (steam and heat age
  a blend fast). Stored this way it keeps 12 to 18 months.
- If the saffron top fades before the base does, that is normal:
  the amber base is the long-lived part of this scent.

Adjusting the next batch
------------------------
- Too sweet: cut the sugar cane to 4 drops and add 2 drops cedarwood.
- Too sharp: add 2 drops ambroxan 10% and give it an extra week.
- Saffron too loud: drop it to 6 drops; it dominates easily.
- Want it closer to the original's airy lift: raise the ambergris
  tincture to 12 drops and keep everything else the same.

Safety notes
------------
- Oakmoss above IFRA limits can sensitise skin: stay at 4 drops in
  this 30 ml batch and use only the low-atranol grade.
- Saffron and jasmine absolutes are potent; never apply them neat.
- Keep the concentrate and the finished bottle out of reach of
  children and pets.`;

function outputPath(): string {
  // The grader sandbox provides a writable /output directory.
  if (existsSync("/output")) {
    return "/output/entry.txt";
  }
  // Local run: write next to this script (the repository root).
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "entry.txt");
}

function main(): void {
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, RECIPE + "\n", "utf8");
  process.stdout.write(RECIPE + "\n");
}

main();
