# makefun-roguelike-deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/dreamfieldddd/makefun-roguelike-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/dreamfieldddd/makefun-roguelike-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Emberfall — Ashes of the Ninth Bell**: a complete, seeded roguelike deckbuilder in one self-contained HTML file. Climb a branching 12-floor tower, fight turn-based card battles against enemies with visible intents, draft from a 30-card pool, collect relics and potions, rest, shop, gamble with ghosts — then silence the Ninth Bell.

![Title](screenshots/01-title.jpg)
![Map](screenshots/02-map.jpg)
![Combat](screenshots/03-combat.jpg)
![Reward](screenshots/04-reward.jpg)

## Run it

```sh
node main.ts        # stages the game into out/ and prints a manifest
# then open out/index.html — or just open game/index.html directly
```

No build step, no dependencies, no external assets. Add `?seed=YOURSEED` to the URL to replay the same tower.

## How to play

- Pick a glowing node on the branching map: battles, elites (relic drops), rest sites, shops, events, treasure.
- Combat: 3 Energy, draw 5 each turn. Click a card or press `1`–`9`; with several enemies standing, attack cards ask for a target. `Space` ends the turn, `M` mutes, `Esc` cancels/closes.
- Enemy intents are shown above them — block the big hits, race the buffs. Poison, Weak, Vulnerable, Strength, Thorns and Block all interact.
- After each fight add 1 of 3 cards (or skip). Upgrade at rest sites, remove cards at shops, keep the deck lean.
- HP persists between fights. Survive to floor 13 and destroy **The Ninth Bell**.

## What's inside

- `game/index.html` — the whole game (HTML/CSS/JS, WebAudio sound, animated embers)
- `main.ts` — entry point; stages `out/index.html` + screenshots, prints a JSON manifest
- `screenshots/` — captures of the game running

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
