import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const THEME_COLOR: Record<Theme, string> = { dark: "#000000", light: "#f8f3e8" };
const EVENT = "themechange";

function readTheme(): Theme {
  // The inline script in index.html sets this before first paint.
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

// The prerender has no document, so it falls back to the site's default.
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "dark");
}

export function toggleTheme() {
  const next: Theme = readTheme() === "light" ? "dark" : "light";
  const apply = () => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[next]);
    window.dispatchEvent(new Event(EVENT));
  };
  // One crossfade of the whole page, so every surface and text colour changes
  // together. Browsers without view transitions just swap at once.
  if (document.startViewTransition) document.startViewTransition(apply);
  else apply();
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Private mode can block storage; the choice just won't persist.
  }
}
