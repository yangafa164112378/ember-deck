# Ember Deck — entry rules summary

Bounty: make.fun "Make the best roguelike deckbuilder game"
(`best-roguelike-deckbuilder-game-20261212-1600`, $100 pool, 50 paid places).
Opened 2026-12-12T16:00Z, deadline 2026-12-13T16:00Z. The building session
must start at/after opening (transcript gate: thinking_in_window).

## Deliverables
- Public repo, `main.ts` (Node 22+) at root: copies `game/` and
  `screenshots/` to `MAKEFUN_OUTPUT_DIR ?? '/output'` and writes
  `dossier.json` via `buildDossier` from `vendor/makefun-game.ts`
  (kit copy, unchanged) with caps text 163840 B, screenshots max 4 /
  262144 B each, game max 993 files / 50331648 B / 1000 B paths.
- `game/` static files, no build step: `game/index.html` plays offline in
  desktop Chrome, keyboard + mouse, zero network requests; every loaded
  file is under `game/` or a `data:` URI.
- Complete deckbuilder shown in screenshots: deck, hand, energy counter,
  enemies with intents, a map of rooms that ends a run. Original names,
  art, sounds — no copied commercial game material.
- `screenshots/`: 3–4 PNG/JPEG real renders of the game's own code,
  first by name is the cover, each at most 256 KiB.
- `LICENSE`: OSI-approved (MIT). README carries the three live make.fun
  badges and a bounty link; repo About website on make.fun + topic
  `makefun`. `.makefun/owner.json` names the account wallet.
- An AI judge compares games pairwise by screenshots and a source
  outline, so visual polish and a distinctive look matter.

## This entry
Single-file `game/index.html` (inline CSS/JS, inline SVG creatures,
generated WebAudio). Screenshot states: `?shot=start|play|reward|end`
with `&seed=N` for determinism.
