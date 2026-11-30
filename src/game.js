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
  const error = `Enter a number from ${MIN} to ${MAX}`;
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, error };
  }
  const value = Number(trimmed);
  if (value < MIN || value > MAX) {
    return { ok: false, error };
  }
  return { ok: true, value };
}

// Returns the new game state, a short message, a detail line and a status.
// Invalid input does not count as a try.
export function guess(game, text) {
  if (game.won) {
    return { game, message: "Correct!", detail: "Press Play again", status: "win" };
  }
  const parsed = parseGuess(text);
  if (!parsed.ok) {
    return { game, message: "Oops", detail: parsed.error, status: "error" };
  }
  const tries = game.tries + 1;
  if (parsed.value < game.secret) {
    return { game: { ...game, tries }, message: "Higher", detail: "Try again", status: "higher" };
  }
  if (parsed.value > game.secret) {
    return { game: { ...game, tries }, message: "Lower", detail: "Try again", status: "lower" };
  }
  return {
    game: { ...game, tries, won: true },
    message: "Correct!",
    detail: `${tries} ${tries === 1 ? "try" : "tries"}.`,
    status: "win",
  };
}

// Best score = fewest tries. null means no best yet.
export function updateBest(best, tries) {
  return best === null || tries < best ? tries : best;
}
