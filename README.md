# Last Fence

A 3D zombie base defence game that runs in the browser. Hold the farm against the horde for 20 waves, then keep going.

Play: https://sohanmw.github.io/last-fence/ (once GitHub Pages is on)

## Controls
* Buy turrets, tower shooters, soldiers, wall upgrades and crops from the bottom bar
* Tap a zombie to focus fire
* Air strike and Rally buttons during a wave
* Pinch or scroll to zoom, drag to move
* Keys: Space start or pause, 1 air strike, 2 rally

## Run it on a computer
    python3 -m http.server
Then open http://localhost:8000. Opening index.html directly from disk will not load the textures.

## Files
| File | What it holds |
|---|---|
| js/core.js | renderer, lights, shape helpers |
| js/world.js | ground, river, fences, buildings, breakable gate |
| js/characters.js | people and zombies |
| js/effects.js | tracers, smoke, casings, day and night |
| js/sound.js | generated sound |
| js/game.js | shop, waves, combat, zombie behaviour, saves |
| js/render.js | drawing and camera |
| js/ui.js | buttons, touch and keyboard |
| js/main.js | game loop and start up |

## Credits
* Textures from [ambientCG](https://ambientcg.com) (Ground054, Grass004, WoodFloor043, Rust004), CC0, resized
* [three.js](https://threejs.org), MIT licence, loaded from jsDelivr

## Settlement mode

Open `settlement.html` (https://sohanmw.github.io/last-fence/settlement.html). Grow a fenced camp: build, give survivors jobs, keep food, water and ammo coming, and hold the fence at night. Time only moves while you play.

## Checks

Every push runs `tests/check.py` in GitHub Actions. It plays the settlement with simulated players and fails if the camp is too easy or too hard, or if scavenging runs break.

To run it locally: `python3 -m http.server 8000` in this folder, then `pip install playwright && playwright install chromium && python3 tests/check.py`.
