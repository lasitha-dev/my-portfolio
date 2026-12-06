/** Flips between the night and day decks, cross-fading where the browser supports it. */
export function toggleTheme() {
  const root = document.documentElement;
  const flip = () => {
    const next = root.dataset.theme === "day" ? "night" : "day";
    root.dataset.theme = next;
    try {
      localStorage.setItem("deck", next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !calm) document.startViewTransition(flip);
  else flip();
}
