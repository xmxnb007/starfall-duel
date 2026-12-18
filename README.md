# starfall-duel

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/xmxnb007/starfall-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/xmxnb007/starfall-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Starfall Duel ✦ — an original, fully offline card game in a single HTML file. Each round the rival hides a card (1–13); pick one of your five cards — higher card wins a star, losing costs 2 life. First to 5 stars wins. Title screen, card table with readable values and suits, visible score/life, and win/lose screens. Vanilla HTML/CSS/JS, no build step, no network requests.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `game/index.html` directly in a desktop browser. Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Rules

- Each round the rival hides a card valued 1–13.
- Pick one of your five cards. The higher card wins the duel.
- Win a duel to gain a star ⭐; lose and you drop 2 life ❤️.
- First to 5 stars wins the match. If the rival reaches 5 stars or your life hits 0, you lose.

## Layout

- `game/index.html` — the playable game (also mirrored at repo root `index.html`)
- `main.ts` — entry program (Node 22): copies `game/` + `screenshots/`, writes `dossier.json`
- `vendor/makefun-game.ts` — make.fun game library, copied from the kit unchanged
- `screenshots/` — title / table / reveal / win screens
- `transcripts/` — AI session record of the build (user approved publishing)
- `LICENSE` — MIT

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
