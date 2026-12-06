/** Flips the theme, cross-fading where the browser supports view transitions. */
export function toggleTheme() {
  const root = document.documentElement;
  const flip = () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !calm) document.startViewTransition(flip);
  else flip();
}
