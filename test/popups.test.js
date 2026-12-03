import { test } from "node:test";
import assert from "node:assert/strict";
import { winPopup, shouldShowIntro, POPUPS } from "../src/popups.js";

test("the first time under 6 tries shows Incredible!", () => {
  assert.equal(winPopup(5, null), "incredible"); // no best yet
  assert.equal(winPopup(4, 8), "incredible");    // best was 6 or more
  assert.equal(winPopup(5, 6), "incredible");    // best was exactly 6
});

test("Incredible! does not repeat once the best is already under 6", () => {
  assert.equal(winPopup(3, 5), null);     // new best, already under 6: New best! in the box only
  assert.equal(winPopup(5, 3), null);     // two away from best
  assert.equal(winPopup(4, 4), null);     // tied the best
});

test("Almost there! still shows when the best is already under 6", () => {
  assert.equal(winPopup(5, 4), "almost");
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
