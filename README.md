# The Perfect Iced Matcha Latte in Grams

[![make.fun · u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0)
[![rank](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/aangerk/iced-matcha-20261217/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0)
[![reward](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/aangerk/iced-matcha-20261217/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0)

One line: a short DIY iced matcha latte weighed entirely in grams. See
the bounty:
https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0

## The entry (479 characters)

> Iced Matcha Latte (354 g)
> 4 g ceremonial matcha, 50 g water at 80°C, 170 g cold whole milk, 10 g honey, 120 g ice.
> 1) Sift matcha into a bowl. Add 15 g water; whisk to a paste. Add remaining 35 g; whisk in a fast W 20 seconds, foamy, no lumps. Stir in honey while warm.
> 2) Fill a 400 ml glass with ice, add milk, then pour matcha slowly over a spoon's back to layer on top. Stir once.
> Tip: 80°C, never boiling—hotter makes matcha bitter; a 4:50 shot stays vivid under 170 g milk.

## Why this recipe

- **Grams that add up:** 4 g matcha + 50 g water + 170 g milk + 10 g
  honey + 120 g ice = 354 g total, sized for a 400 ml glass; the
  whisking water itself splits 15 g + 35 g = 50 g.
- **Balanced ratio:** a strong 4:50 matcha shot (about 2 teaspoons of
  powder in 50 g water) stands up to 170 g of cold whole milk instead
  of washing out, and 10 g honey sweetens without masking the matcha.
- **Lump-free whisking, in order:** sift first, paste with a little
  water, then the rest in a fast W for 20 seconds; the honey goes in
  while the shot is warm so it actually dissolves.
- **Clean layering:** ice and milk first, then the matcha poured slowly
  over a spoon's back so it floats green on top until one stir.
- **One sharp tip:** 80°C water, never boiling — hotter water makes
  matcha bitter and dull, and the tip restates the 4:50 ratio that
  keeps the drink vivid.

## The program (`main.ts`)

Writes the recipe above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 1–499 characters (500 with the trailing newline, inside the
gate), that the ingredient grams sum to 354 g and the water split to
50 g, and that every required element is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 479 characters (480 with the trailing newline, 484 bytes
  UTF-8), inside the 1–500 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
