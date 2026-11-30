# Guess the Number

A tiny browser game: the computer picks a number from 1 to 100, you guess, it says Higher or Lower.
Your best score (fewest tries) is saved in your browser.

## Project layout

| Path | What it is |
| --- | --- |
| `index.html`, `style.css` | The page and its look |
| `src/game.js` | Game rules only (no browser code), so it can be tested |
| `src/main.js` | Connects the rules to the page |
| `test/game.test.js` | Automated tests |
| `.github/workflows/deploy.yml` | CI/CD: run tests, then publish to GitHub Pages |

## Run locally

```
npm test     # run the tests (needs Node.js 18+)
npm start    # serve the game at http://localhost:3000
```

## Visitor stats

Page views are counted with GoatCounter (no cookies): https://ayeletassael.goatcounter.com

Extra events (see `src/stats.js`), nothing is shown to the player:
- `visit-first`, `visit-2-5`, `visit-6+`: how many times this browser has opened the game. The count stays in the browser; only the category is sent.
- `game-won`: a game was played to the end.

## Release flow

Push to `main` -> GitHub Actions runs the tests -> if they pass, the game is published to GitHub Pages.
