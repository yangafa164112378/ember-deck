# ember-deck

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/yangafa164112378/ember-deck/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/yangafa164112378/ember-deck/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Ember Deck — Ashes of the Hollow King.** An original roguelike deckbuilder
in a single static page: climb a branching map of twelve floors through a
burnt palace, draft a deck card by card, gather rule-bending relics, read
enemy intents, and put out the Hollow King's last ember.

- Branching map: battles, elites, rest sites, a merchant, mystery events, boss
- Turn-based card combat: 3 Energy, 5-card hands, draw/discard/exhaust piles
- 28 original cards (attacks, skills, powers), upgrades, 10 relics
- 7 original enemies with telegraphed intents and statuses
  (Vulnerable, Weak, Burn, Strength, Block)
- Keyboard + mouse, generated WebAudio sounds, seeded runs (`?seed=N`),
  deterministic screenshot states (`?shot=start|play|reward|end`)
- No network requests, no build step, no dependencies

## Run it

```sh
# play: serve the game folder with any static server, then open it
python3 -m http.server 8000 --directory game
# -> http://localhost:8000/

# hand in (writes game/, screenshots/ and dossier.json to the output dir)
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=1qwprxvn&utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
