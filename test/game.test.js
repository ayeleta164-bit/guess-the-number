import { test } from "node:test";
import assert from "node:assert/strict";
import { newGame, guess, parseGuess, randomSecret, updateBest } from "../src/game.js";

test("secret is always between 1 and 100", () => {
  assert.equal(randomSecret(() => 0), 1);
  assert.equal(randomSecret(() => 0.9999), 100);
  for (let i = 0; i < 1000; i++) {
    const n = randomSecret();
    assert.ok(n >= 1 && n <= 100);
  }
});

test("too low says Higher, too high says Lower", () => {
  const game = newGame(50);
  assert.equal(guess(game, "10").message, "Higher");
  assert.equal(guess(game, "90").message, "Lower");
});

test("correct guess wins and counts tries", () => {
  let game = newGame(42);
  game = guess(game, "10").game;
  game = guess(game, "60").game;
  const result = guess(game, "42");
  assert.equal(result.game.won, true);
  assert.equal(result.game.tries, 3);
  assert.equal(result.message, "Correct!");
  assert.equal(result.detail, "3 tries.");
});

test("first-try win uses singular 'try'", () => {
  assert.equal(guess(newGame(7), "7").detail, "1 try.");
});

test("too low and too high have their own status", () => {
  const game = newGame(50);
  assert.equal(guess(game, "10").status, "higher");
  assert.equal(guess(game, "90").status, "lower");
});

test("invalid input shows an error and does not count as a try", () => {
  const game = newGame(50);
  for (const bad of ["", "   ", "abc", "0", "101", "-5", "3.5"]) {
    const result = guess(game, bad);
    assert.equal(result.status, "error", `input: "${bad}"`);
    assert.equal(result.message, "Oops");
    assert.equal(result.detail, "Enter a number from 1 to 100");
    assert.equal(result.game.tries, 0);
  }
});

test("input with spaces around the number is accepted", () => {
  assert.deepEqual(parseGuess(" 25 "), { ok: true, value: 25 });
});

test("best score keeps the fewest tries", () => {
  assert.equal(updateBest(null, 8), 8);
  assert.equal(updateBest(8, 5), 5);
  assert.equal(updateBest(5, 9), 5);
});
