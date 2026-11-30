// Behind-the-scenes stats. Nothing here is shown to the player.
// The visit counter stays in the player's own browser; only a category
// ("first", "2-5", "6+") is sent to GoatCounter, never an ID.

const VISITS_KEY = "guess-the-number:visits";

export function visitBucket(visits) {
  if (visits <= 1) return "first";
  if (visits <= 5) return "2-5";
  return "6+";
}

// Adds one to this browser's visit count and returns the new count.
export function countVisit(storage) {
  try {
    const visits = (Number(storage.getItem(VISITS_KEY)) || 0) + 1;
    storage.setItem(VISITS_KEY, String(visits));
    return visits;
  } catch {
    return 1; // Storage unavailable (e.g. private mode): treat as a first visit.
  }
}

// Sends an event to GoatCounter. Its script loads async, so wait for it briefly.
function sendEvent(path, title, triesLeft = 20) {
  const gc = window.goatcounter;
  if (gc && typeof gc.count === "function") {
    gc.count({ path, title, event: true });
  } else if (triesLeft > 0) {
    setTimeout(() => sendEvent(path, title, triesLeft - 1), 500);
  }
}

export function trackVisit() {
  let storage = null;
  try { storage = window.localStorage; } catch { /* blocked */ }
  const bucket = storage ? visitBucket(countVisit(storage)) : "first";
  sendEvent(`visit-${bucket}`, `Visit: ${bucket}`);
}

export function trackWin() {
  sendEvent("game-won", "Game won");
}
