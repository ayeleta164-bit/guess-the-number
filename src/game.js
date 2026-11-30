// Game logic only: no DOM, no browser APIs. This makes it easy to test.

export const MIN = 1;
export const MAX = 100;

export function randomSecret(random = Math.random) {
  return Math.floor(random() * (MAX - MIN + 1)) + MIN;
}

export function newGame(secret = randomSecret()) {
  return { secret, tries: 0, won: false };
}

// Turns raw text from the input box into a number, or an error.
export function parseGuess(text) {
  const trimmed = String(text).trim();
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, error: `Please enter a number between ${MIN} and ${MAX}` };
  }
  const value = Number(trimmed);
  if (value < MIN || value > MAX) {
    return { ok: false, error: `Please enter a number between ${MIN} and ${MAX}` };
  }
  return { ok: true, value };
}

// Returns the new game state and the message to show.
// Invalid input does not count as a try.
export function guess(game, text) {
  if (game.won) {
    return { game, message: "Game over. Press New Game to play again", status: "info" };
  }
  const parsed = parseGuess(text);
  if (!parsed.ok) {
    return { game, message: parsed.error, status: "error" };
  }
  const tries = game.tries + 1;
  if (parsed.value < game.secret) {
    return { game: { ...game, tries }, message: "Higher", status: "hint" };
  }
  if (parsed.value > game.secret) {
    return { game: { ...game, tries }, message: "Lower", status: "hint" };
  }
  const word = tries === 1 ? "try" : "tries";
  return {
    game: { ...game, tries, won: true },
    message: `You got it in ${tries} ${word}!`,
    status: "win",
  };
}

// Best score = fewest tries. null means no best yet.
export function updateBest(best, tries) {
  return best === null || tries < best ? tries : best;
}
