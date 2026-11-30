// Connects the game logic to the page.
import { newGame, guess, updateBest, MIN, MAX } from "./game.js";

const BEST_KEY = "guess-the-number:best";

const form = document.getElementById("guess-form");
const input = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const display = document.querySelector(".display");
const message = document.getElementById("message");
const sub = document.getElementById("sub");
const historyEl = document.getElementById("history");
const triesEl = document.getElementById("tries");
const bestEl = document.getElementById("best");
const newGameBtn = document.getElementById("new-game");

let game = newGame();
let best = loadBest();
let history = []; // [{ value, hint }]

function loadBest() {
  try {
    const value = Number(localStorage.getItem(BEST_KEY));
    return value > 0 ? value : null;
  } catch {
    return null;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage unavailable (e.g. private mode). The game still works.
  }
}

function subtitle(status) {
  if (status === "win") {
    return game.tries === best ? "New best score" : `Your best is ${best}`;
  }
  if (status === "hint") return "Try again";
  if (status === "error") return "That one didn't count";
  return `Pick a number from ${MIN} to ${MAX}`;
}

function render(text = "Ready?", status = "info") {
  message.textContent = text;
  sub.textContent = subtitle(status);
  display.dataset.status = text === "Higher" ? "higher" : text === "Lower" ? "lower" : status;

  // Restart the pop animation on every update.
  display.classList.remove("pop");
  void display.offsetWidth;
  display.classList.add("pop");

  historyEl.replaceChildren(
    ...history.map(({ value, hint }) => {
      const li = document.createElement("li");
      li.className = hint;
      li.textContent = value + (hint === "higher" ? " ↑" : hint === "lower" ? " ↓" : "");
      return li;
    }),
  );

  triesEl.textContent = game.tries;
  bestEl.textContent = best ?? "-";
  input.disabled = game.won;
  guessBtn.disabled = game.won;
  newGameBtn.hidden = !game.won;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  const result = guess(game, value);
  game = result.game;
  if (result.status === "hint" || result.status === "win") {
    const hint = result.status === "win" ? "correct" : result.message.toLowerCase();
    history.push({ value, hint });
  }
  if (result.status === "win") {
    best = updateBest(best, game.tries);
    saveBest(best);
  }
  render(result.message, result.status);
  input.value = "";
  if (game.won) newGameBtn.focus();
  else input.focus();
});

newGameBtn.addEventListener("click", () => {
  game = newGame();
  history = [];
  render();
  input.focus();
});

render();
