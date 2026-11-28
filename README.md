# THE TURKEY HEIST — Gus Escapes Thanksgiving Dinner

[![turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/c/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/jonjet155/turkey-run-game-v4-3/rank.svg)](https://make.fun/c/turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/jonjet155/turkey-run-game-v4-3/reward.svg)](https://make.fun/c/turkey-run-game-01)

Gus the turkey runs for his life before Thanksgiving dinner. A 2D canvas
auto-runner: outrun the farmer, hide in the haystacks, jump the fences,
dodge the oven, the carving knife and the hot pan — and reach the woods
1000 m away before the feast clock runs out.

## How to play

- **SPACE / UP** — jump (also starts the run)
- **Hold DOWN** — hide in a haystack while the farmer searches (+250 per hide)
- **R** — restart after being caught or escaping
- **Corn** +100. **Gravy boat** gives a shield that eats one hit.
- **Farmer AI**: patrol → suspicious `?` → chase `!`. His yellow vision cone
  shows what he can see; hiding drops his suspicion. If he closes the gap,
  Gus is dinner.
- **Feast clock**: `DINNER IN 2:30` counts down from the title screen. At
  zero, dinner is served — with Gus on the table.
- **Stages**: BARNYARD 0–400 m → KITCHEN 400–700 m → WOODS 700–1000 m = ESCAPED.

## Running it

Open `game/index.html` in desktop Chrome. No build step, no network:
every script, font and photo is a file under `game/`. Sounds are
synthesized with WebAudio in code.

## Shots

`?shot=cover`, `?shot=farm`, `?shot=kitchen`, `?shot=end` freeze the four
showcase states used for the entry screenshots.

## Layout

- `game/index.html` — page, canvas, local fonts
- `game/src/state.js` — constants and fresh game state
- `game/src/audio.js` — WebAudio sound effects, synthesized in code
- `game/src/art.js` — code-drawn turkey, farmer, hazards and props
- `game/src/backgrounds.js` — AI stage photos, scrims, farm occluder
- `game/src/hud.js` — HUD pills, title and end screens
- `game/src/engine.js` — loop, farmer AI, spawning, collisions, shots
- `game/src/main.js` — boot
- `game/assets/` — farm, kitchen and woods photos + bundled fonts
