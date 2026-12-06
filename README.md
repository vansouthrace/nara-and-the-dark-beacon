# Nara and the Dark Beacon

A complete point-and-click adventure — an entry for the make.fun bounty
[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

[![Competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/vansouthrace/nara-and-the-dark-beacon/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/vansouthrace/nara-and-the-dark-beacon/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

## The game

Nara, the lighthouse keeper's apprentice, must light the old beacon before dawn.
The lamp has been dark for three nights and the ships are circling out at sea.

- A painted dusk headland: sunset sky, moon, sea, and the striped lighthouse.
- Three hotspots: the locked lighthouse door, the dark beacon lamp, and Brine,
  a sleepy gull who remembers what you have already done.
- An inventory strip with two objects: a brass key and a pocket lantern.
- A story puzzle, not a combination puzzle: the key opens the door, the lantern
  wakes the lamp. The gull's hints change as you progress, and the win screen
  arrives the moment the beacon catches.

## How to play

Click a hotspot to inspect it. Click an inventory object to hold it up, then
click the door or the lamp to use it. Keys `1` and `2` select the key and the
lantern; `Esc` puts an object away; `R` restarts.

## Run

```sh
node serve.ts        # serves game/ on http://localhost:8080 — no build step
MAKEFUN_OUTPUT_DIR=out node main.ts   # hands the game in, writes out/dossier.json
```

All art is drawn in code (canvas 2D); the game loads nothing over the network.
