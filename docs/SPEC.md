# Guess the Number - Spec

Status: **v1.0 built** (not yet published)

## Goal
A short browser game anyone can play within seconds, with no sign-up.

## How to play
1. The game picks a secret number from 1 to 100.
2. The player types a guess and presses **Guess**.
3. The game answers **Higher** or **Lower**.
4. On a correct guess it shows **You got it in X tries!**
5. **Play again** starts a new round.

## Requirements
- All text in English, left to right, no emoji.
- Personal best (fewest tries) is saved in the browser and shown on screen.
- Invalid input (empty, letters, out of range) shows a friendly message and does not count as a try.
- Works well on phones.
- Shows the history of guesses in the current round (added in the redesign).

## Out of scope for v1.0
Difficulty levels, shared leaderboard, sounds.

## Success
You can send a link to a friend and they can play on their phone without explanation.

## Change log
- v1.0 - first version: game, tests, automatic deploy.
- v1.0 redesign - dark game look, big colored feedback, guess history.
- v1.0 colors - flat slate grey background (#646e7c), ice blue Guess button with black text, dark message box. No purple or pink.

## Drafts (not approved for development)
_None yet._
