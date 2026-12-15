# The Cartographer's Twins — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Mumet69/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Mumet69/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
"Make the best spot the difference game" bounty.

A travelling cartographer drew every place twice — and the twin maps
never quite agree. Hunt the lies across six hand-drawn procedural
scenes: Lantern Harbor at dawn, the Astronomer's Garden, the Night
Market of Bells, the Clockwork Library, the Coral Lighthouse, and the
Festival of the Twin Observatory. Each scene hides more differences
than the last (5 rising to 12): vanished owls, recoloured roofs,
darkened windows, a clock that lies about the hour.

## How to play

- Click either picture where the twins disagree — both panels get
  ringed, with sparkles and a chime that climbs with your combo.
- The big counter always shows how many differences remain.
- Wrong clicks cost 5 seconds in Timed mode; the timer bar shifts
  green → amber → red as the ink dries, with ticks in the last 10s.
- Three brass-lens hints per scene (12s cooldown, −150 points): the
  dashed lens shrinks onto one hidden difference.
- Keyboard: arrow keys move the brass lens, Tab switches panel,
  Enter marks, H hint, P pause, R restart, M mode.
- Relaxed mode removes the clock and penalties. Sound is fully
  synthesised with WebAudio — no audio files.

## Running it

Static files, no build step, no network: serve `game/` with any
static HTTP server and open `index.html` in desktop Chrome.

```
python3 -m http.server --directory game 8080
```

`main.ts` is the make.fun hand-in program: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json`
with the kit's `buildDossier` from `vendor/makefun-game.ts`.

## Layout

- `game/index.html` + `game/style.css` — page, HUD and panels
- `game/src/scenes.js` — the six twin maps and their differences
- `game/src/render.js` — shared drawing primitives, rings, sparkles
- `game/src/main.js` — game state, timer, combo, hints, flow
- `game/src/input.js` — pointer and keyboard-lens handling
- `game/src/audio.js` — synthesised WebAudio sounds
- `screenshots/` — real renders of the game in a browser
