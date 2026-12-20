# Sky Ring Rush ✈️

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![make.fun rank](https://make.fun/badge/best-flight-game-20261220-1200/lan6523003/sky-ring-rush/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![make.fun reward](https://make.fun/badge/best-flight-game-20261220-1200/lan6523003/sky-ring-rush/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

🏆 **Bounty:** [Make the best flight game on make.fun](https://make.fun/bounty/best-flight-game-20261220-1200)

A chase-cam 3D flight game in the browser. Thread **12 glowing rings** over a sunset alpine valley before the 90-second clock runs out. Chain clean passes to build your combo multiplier — miss a ring and the streak breaks. Dead-center passes earn a PERFECT bonus.

![Menu](screenshots/menu.png)
![Chase cam](screenshots/flight1.png)
![Banking through the valley](screenshots/flight3.png)

## Play

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

No build step, no dependencies to install — Three.js is vendored in `vendor/`.

## Controls

| Input | Action |
|---|---|
| `W A S D` / Arrow keys | Steer (climb, bank, dive) |
| `Shift` | Boost |
| `Space` | Brake |
| Mouse drag | Steer |
| Touch buttons | Steer / boost on mobile |
| `Enter` | Take off / fly again |

## Features

- **Chase camera** with banking roll and wingtip vapor trails
- **HUD**: airspeed, altitude, score, ring count, timer, combo multiplier, center reticle
- **Guidance arrow** pointing to the next ring; the active ring pulses
- Low-poly alpine valley: snow-capped slopes, pine forest (420 instanced trees), river, drifting clouds, sunset sky shader, soft shadows
- Plane built entirely from Three.js primitives — spinning prop, canopy, accent livery
- Best score saved in `localStorage`
- Attract/demo autopilot: add `?demo&t=10` to the URL

## Tech

Vanilla JavaScript + [Three.js](https://threejs.org/) (MIT, see `vendor/LICENSE-three.txt`). Single `index.html`, ~700 KB total including the vendored library. Works offline and on GitHub Pages as-is.

## Scoring

- Ring pass: `250 × combo` (combo grows per consecutive hit, caps at ×8)
- Perfect center pass: `+150`
- Miss: combo resets to ×1
