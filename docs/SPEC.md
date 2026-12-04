# Guess the Number - Spec

Status: **v1.0 built** (not yet published)

## Goal
A short browser game anyone can play within seconds, with no sign-up.

## How to play
1. The game picks a secret number from 1 to 100.
2. The player types a guess and presses **Guess**.
3. The game answers **Higher** or **Lower**.
4. On a correct guess it shows **Correct!** and **X tries. New best!** (or **Best is Y.**)
5. **Play again** starts a new round.

## Requirements
- All text in English, left to right, no emoji.
- Personal best (fewest tries) is saved in the browser and shown on screen.
- Invalid input (empty, letters, out of range) shows **Oops** / *Enter a number from 1 to 100* and does not count as a try.
- Works well on phones.
- Shows the history of guesses in the current round (added in the redesign).

## Design (fixed, same on every screen)
- Background: flat slate grey #646e7c. Card: see-through panel with a thin frame.
- Message box: dark, same size on every screen. Message is 36px, only its colour changes:
  Ready? #c3cad5, Higher #fde68a, Lower #bae6fd, Oops #fda4af, Correct! #b5d3b0.
- Guess / Play again button: ice blue #b0dff8 with black text. No glow frames.
- On the win screen, Play again replaces the input row in the same place, so the card keeps its size.
- Link preview (when the link is shared): image `assets/og-image.png` (1200x630) with the title
  "Can you guess the number in under 6 tries?", a small ? box and a row of guesses.
  Title "Guess the Number", description "Can you guess the number in under 6 tries?".
- Demo of every screen: https://claude.ai/artifact/C4tL33vFMtnFRb5eamHvat

## New game (mid-game)
- A small underlined "New game" link under the Tries / Best boxes.
- Shows only mid-game: after the first guess and before a win (the win screen has Play again).
- Starts a new round with a new number. Tries reset; the best score stays.
- Its space is always kept, so the card does not change size when it appears.

## Home screen icon
- "32" in ice blue on the slate background, with a yellow up arrow and an ice blue down arrow under it
  (`assets/icon-*.png`, `assets/apple-touch-icon.png`).
- Name under the icon: "Guess It" (short enough to show in full). The phone sets its colour, usually white.
- Opens in the normal browser, so the best score stays the same as when playing from a link.

## Popups
See-through card (frosted glass) over the game, almost no dimming. Close with the button, a tap outside, or Escape.

| When | Title (colour) | Text | Button |
|---|---|---|---|
| First time a win is under 6 tries (no best yet, or best was 6+) | Incredible! (sage #b5d3b0) | Under 6 tries. Only the sharpest make it. | Continue |
| Win in one try more than the previous best | Almost there! (sand #e9dcc3) | Just one try away from your best. | Continue |

How to play is not a popup: a small see-through banner at the top of the screen, first visit only:
**How to play** Guess a number from 1 to 100. I'll tell you higher or lower. It closes with the x or after the first guess.

- Incredible! shows only the first time a player gets under 6. After that, a new best shows only "New best!" in the message box.
- Incredible! wins over Almost there! when both apply.
- No popup for other wins, a new best only, or invalid input (the message box covers those).
- There is no "almost under 6" popup on purpose: only success is mentioned.

## Out of scope for v1.0
Difficulty levels, shared leaderboard, sounds.

## Success
You can send a link to a friend and they can play on their phone without explanation.

## Change log
- v1.0 - first version: game, tests, automatic deploy.
- v1.0 redesign - dark game look, big colored feedback, guess history.
- v1.0 colors - flat slate grey background (#646e7c), ice blue Guess button with black text, dark message box. No purple or pink.
- v1.0 screens - fixed design on all screens, Ready? soft grey, Correct! sage green, new Oops and Correct! texts.
- v1.0 link preview - image, title and description shown when the link is shared.
- v1.1 popups - How to play, Incredible!, Almost there!
- v1.1 popups - Incredible! only the first time under 6.
- v1.1 new game - "New game" link to restart mid-game.

## Drafts (not approved for development)
_None yet._
