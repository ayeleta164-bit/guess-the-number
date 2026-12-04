// Which popup to show, and what it says. No DOM here, so it can be tested.

export const POPUPS = {
  incredible: {
    title: "Incredible!",
    text: "Under 6 tries. Only the sharpest make it.",
    button: "Continue",
    tone: "win",
  },
  almost: {
    title: "Almost there!",
    text: "Just one try away from your best.",
    button: "Continue",
    tone: "almost",
  },
};

const INTRO_KEY = "guess-the-number:seen-intro";

// After a win:
// "incredible" the first time a player gets under 6 tries (no best yet, or best was 6+),
// "almost" for one try more than the previous best, otherwise no popup.
export function winPopup(tries, previousBest) {
  const firstTimeUnder6 = tries < 6 && (previousBest === null || previousBest >= 6);
  if (firstTimeUnder6) return "incredible";
  if (previousBest !== null && tries === previousBest + 1) return "almost";
  return null;
}

// The How to play banner shows once per browser.
export function shouldShowIntro(storage) {
  try {
    if (storage.getItem(INTRO_KEY)) return false;
    storage.setItem(INTRO_KEY, "1");
    return true;
  } catch {
    return false; // Storage unavailable: skip rather than show it every time.
  }
}
