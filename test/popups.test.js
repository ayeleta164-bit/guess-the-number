import { test } from "node:test";
import assert from "node:assert/strict";
import { winPopup, shouldShowIntro, POPUPS } from "../src/popups.js";

test("under 6 tries shows Incredible!", () => {
  assert.equal(winPopup(5, null), "incredible");
  assert.equal(winPopup(1, 7), "incredible");
});

test("Incredible! wins over Almost there!", () => {
  // Best was 4, won in 5: both apply, Incredible! is shown.
  assert.equal(winPopup(5, 4), "incredible");
});

test("one try more than the best shows Almost there!", () => {
  assert.equal(winPopup(6, 5), "almost");
  assert.equal(winPopup(8, 7), "almost");
});

test("no popup for other wins", () => {
  assert.equal(winPopup(6, null), null); // first win, 6 tries
  assert.equal(winPopup(7, 5), null);    // two away from best
  assert.equal(winPopup(6, 6), null);    // tied the best
  assert.equal(winPopup(6, 8), null);    // new best, but not under 6
});

test("the intro shows only on the first visit", () => {
  const data = {};
  const storage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
  assert.equal(shouldShowIntro(storage), true);
  assert.equal(shouldShowIntro(storage), false);
});

test("popup texts are the approved ones", () => {
  assert.equal(POPUPS.almost.title, "Almost there!");
  assert.equal(POPUPS.almost.text, "Just one try away from your best.");
  assert.equal(POPUPS.incredible.title, "Incredible!");
  assert.equal(POPUPS.incredible.text, "Under 6 tries. Only the sharpest make it.");
});
