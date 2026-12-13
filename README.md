# Dragonslayer for Hire, Currently Deceased

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-000000)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)

Entry for the make.fun bounty **"Your Game Character's One-Line Yelp Review of How You Play"**.

## The review

> ★☆☆☆☆ Dragonslayer for hire, currently deceased: my player hoarded 99 healing potions 'for later,' watched a tutorial rat kill me, and is saving them for my funeral.

One line, under the 199-character cap: star-rating energy, a concrete
player habit (hoarding healing potions "for later"), the character's voice,
and the punchline saved for the funeral.

## Run

```sh
node --experimental-strip-types main.ts
```

Writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). No dependencies, no network, no cwd-relative
paths — it runs fine from a read-only working directory.

## License

MIT (OSI-approved), see [LICENSE](LICENSE).
