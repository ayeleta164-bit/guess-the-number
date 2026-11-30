// Connects the game logic to the page.
import { newGame, guess, updateBest, MIN, MAX } from "./game.js";

const BEST_KEY = "guess-the-number:best";

const form = document.getElementById("guess-form");
const input = document.getElementById("guess-input");
const message = document.getElementById("message");
const triesEl = document.getElementById("tries");
const bestEl = document.getElementById("best");
const newGameBtn = document.getElementById("new-game");
const guessBtn = form.querySelector("button[type=submit]");

let game = newGame();
let best = loadBest();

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

function render(text = `I'm thinking of a number between ${MIN} and ${MAX}`, status = "info") {
  message.textContent = text;
  message.dataset.status = status;
  triesEl.textContent = `Tries: ${game.tries}`;
  bestEl.textContent = best === null ? "Best: -" : `Best: ${best} ${best === 1 ? "try" : "tries"}`;
  input.disabled = game.won;
  guessBtn.disabled = game.won;
  newGameBtn.hidden = !game.won;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = guess(game, input.value);
  game = result.game;
  if (result.status === "win") {
    best = updateBest(best, game.tries);
    saveBest(best);
  }
  render(result.message, result.status);
  input.value = "";
  if (!game.won) input.focus();
});

newGameBtn.addEventListener("click", () => {
  game = newGame();
  render();
  input.focus();
});

render();
