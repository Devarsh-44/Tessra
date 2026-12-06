// Page transitions between the story and the case study (React <ViewTransition>, Next 16).
// Forward (story → case study) turns the page to the left; back turns it to the right.
// The header stays put as the anchor. Styles: app/globals.css (.nav-forward / .nav-back).
export const PAGE_TRANSITION = {
  enter: { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" },
  exit: { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" },
  default: "none",
} as const;
