// Connects the game logic to the page.
import { newGame, guess, updateBest, MIN, MAX } from "./game.js";
import { trackVisit, trackWin } from "./stats.js";
import { POPUPS, winPopup, shouldShowIntro } from "./popups.js";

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
const restartBtn = document.getElementById("restart");
const popup = document.getElementById("popup");
const popupCard = popup.querySelector(".popup-card");
const popupTitle = document.getElementById("popup-title");
const popupText = document.getElementById("popup-text");
const popupBtn = document.getElementById("popup-btn");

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
  // New game link: only mid-game (after the first guess, before a win).
  restartBtn.classList.toggle("is-hidden", game.tries === 0 || game.won);
  restartBtn.tabIndex = game.tries === 0 || game.won ? -1 : 0;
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
  let popupKind = null;
  if (result.status === "win") {
    const isNewBest = best === null || game.tries < best;
    popupKind = winPopup(game.tries, best);
    best = updateBest(best, game.tries);
    saveBest(best);
    trackWin();
    detail += isNewBest ? " New best!" : ` Best is ${best}.`;
  }
  render({ ...result, detail });
  input.value = "";
  if (game.won) newGameBtn.focus();
  else input.focus();
  if (result.status === "win" && popupKind) showPopup(popupKind);
});

function startNewGame() {
  game = newGame();
  history = [];
  render();
  input.focus();
}

newGameBtn.addEventListener("click", startNewGame);
restartBtn.addEventListener("click", startNewGame); // gives up the current game; the best score stays

// Popups
let focusAfterPopup = null;

function showPopup(kind) {
  const { title, text, button, tone } = POPUPS[kind];
  popupTitle.textContent = title;
  popupText.textContent = text;
  popupBtn.textContent = button;
  popupCard.dataset.tone = tone;
  focusAfterPopup = document.activeElement;
  popup.hidden = false;
  popupBtn.focus();
}

function hidePopup() {
  if (popup.hidden) return;
  popup.hidden = true;
  focusAfterPopup?.focus();
}

popupBtn.addEventListener("click", hidePopup);
popup.addEventListener("click", (event) => {
  if (event.target === popup) hidePopup(); // tap outside the card
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hidePopup();
});

render();
trackVisit();

let storage = null;
try { storage = window.localStorage; } catch { /* blocked */ }
// How to play banner: first visit only, gone after the first guess or on close.
const intro = document.getElementById("intro");
if (storage && shouldShowIntro(storage)) intro.hidden = false;
document.getElementById("intro-close").addEventListener("click", () => { intro.hidden = true; });
form.addEventListener("submit", () => { intro.hidden = true; });
