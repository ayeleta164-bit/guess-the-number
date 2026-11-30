// Which popup to show, and what it says. No DOM here, so it can be tested.

export const POPUPS = {
  intro: {
    title: "How to play",
    text: "Guess a number from 1 to 100. I'll tell you higher or lower.",
    button: "Let's go",
    tone: "ready",
  },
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
    tone: "higher",
  },
};

const INTRO_KEY = "guess-the-number:seen-intro";

// After a win: "incredible" for under 6 tries (it wins over everything else),
// "almost" for one try more than the previous best, otherwise no popup.
export function winPopup(tries, previousBest) {
  if (tries < 6) return "incredible";
  if (previousBest !== null && tries === previousBest + 1) return "almost";
  return null;
}

// The intro shows once per browser.
export function shouldShowIntro(storage) {
  try {
    if (storage.getItem(INTRO_KEY)) return false;
    storage.setItem(INTRO_KEY, "1");
    return true;
  } catch {
    return false; // Storage unavailable: skip rather than show it every time.
  }
}
