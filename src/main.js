// Connects the game logic to the page.
import { newGame, guess, updateBest, MIN, MAX } from "./game.js";
import { trackVisit, trackWin } from "./stats.js";

const BEST_KEY = "guess-the-number:best";

const form = document.getElementById("guess-form");
const input = document.getElementById("guess-input");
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

const START = { message: "Ready?", detail: `Pick a number from ${MIN} to ${MAX}`, status: "ready" };

function render({ message: text, detail, status } = START) {
  message.textContent = text;
  sub.textContent = detail;
  display.dataset.status = status;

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
  form.hidden = game.won;
  newGameBtn.hidden = !game.won;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  const result = guess(game, value);
  game = result.game;
  let detail = result.detail;
  if (["higher", "lower", "win"].includes(result.status)) {
    history.push({ value, hint: result.status === "win" ? "correct" : result.status });
  }
  if (result.status === "win") {
    const isNewBest = best === null || game.tries < best;
    best = updateBest(best, game.tries);
    saveBest(best);
    trackWin();
    detail += isNewBest ? " New best!" : ` Best is ${best}.`;
  }
  render({ ...result, detail });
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
trackVisit();
