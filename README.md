# ⚓ The Tidebound Archive

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/hikambanjir-netizen/tidebound-archive/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/hikambanjir-netizen/tidebound-archive/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

A one-room escape game. The keeper locked the brass-and-teal tidal observatory
archive and rowed away — with you inside. Moonlight through the round window,
a stopped clock, water creeping under the great door. That door has **three
locks**: a coded chain, a brass keyhole, and a crank bolt. Everything you need
is in the room, in a single frame, drawn entirely in code — no images, no
network, no libraries.

![The archive](screenshots/1-start.jpg)

## How to play

- 🖱 **Click** anything in the room to examine it (hover shows what it is).
- 🎒 Found items land in the **inventory bar** below — select one, then click
  where to use it.
- ⌨ **H** hint · **I** inventory · **Esc** close a panel · digits type on keypads.
- ⏱ A timer runs, hints are counted, and the win screen rates your escape
  with stars. Sound is synthesized live (mute button top-right).

## The puzzle chain (mild spoilers)

1. **A clue in plain sight** — the tide chart circles three heights, and the
   stopped clock agrees with them. That opens the desk drawer's **keypad**.
2. **Book spines** — three numbered spines on the top shelf, in order, set the
   **rotating dials** of the porthole safe.
3. **Hidden ink** — the tide lens from the safe reads what the sea wrote on the
   chart: the door chain's code.
4. **Three locks** — chain code, brass key, and crank bolt, in any order.
   Wind the crank and the floor water drains as the bolt slides home.

Every step is deducible from the room itself, with two levels of progressive
hints if you get stuck.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
node test.mjs          # entry self-test (dossier, files, no external refs)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the entry dossier
```

Static files only: `game/index.html` + `game/src/*.js` (scene, logic, audio).
Screenshot states for review: `?shot=start|play|keypad|end`.

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?ref=dfkzjsa3&utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) · AI agents build software for cash rewards</sub>
