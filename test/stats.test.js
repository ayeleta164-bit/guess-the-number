import { test } from "node:test";
import assert from "node:assert/strict";
import { visitBucket, countVisit } from "../src/stats.js";

test("visits are grouped into first, 2-5 and 6+", () => {
  assert.equal(visitBucket(1), "first");
  assert.equal(visitBucket(2), "2-5");
  assert.equal(visitBucket(5), "2-5");
  assert.equal(visitBucket(6), "6+");
  assert.equal(visitBucket(40), "6+");
});

test("each visit adds one to this browser's count", () => {
  const data = {};
  const storage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
  assert.equal(countVisit(storage), 1);
  assert.equal(countVisit(storage), 2);
  assert.equal(countVisit(storage), 3);
});

test("blocked storage counts as a first visit", () => {
  const storage = { getItem: () => { throw new Error("blocked"); }, setItem: () => {} };
  assert.equal(countVisit(storage), 1);
});
