import { useId } from "react";
import { toggleTheme, useTheme } from "../lib/theme";

// One disc. A second disc slides across it to carve the crescent, the rays spin
// in and out, and the whole icon turns half a revolution as it changes.
export function ThemeToggle() {
  const isLight = useTheme() === "light";
  const id = useId();
  // Reduced motion snaps between the two icons, like the site's other motion.
  const t = "transition-all duration-600 ease-in-out motion-reduce:transition-none";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="grid size-8 cursor-pointer place-items-center rounded text-muted transition-colors hover:text-foreground"
    >
      <span
        aria-hidden="true"
        className={`block transition-transform duration-700 ease-in-out motion-reduce:transition-none ${
          isLight ? "rotate-180" : "rotate-0"
        }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <mask id={id}>
            <rect width="24" height="24" fill="white" />
            <circle
              r="8"
              fill="black"
              className={t}
              style={{ cx: isLight ? 32 : 18, cy: isLight ? -8 : 6 }}
            />
          </mask>
          <circle
            fill="currentColor"
            stroke="none"
            mask={`url(#${id})`}
            className={t}
            style={{ cx: 12, cy: 12, r: isLight ? 5 : 9 }}
          />
          <g
            className={t}
            style={{
              opacity: isLight ? 1 : 0,
              transform: `rotate(${isLight ? 0 : -90}deg) scale(${isLight ? 1 : 0.4})`,
              transformOrigin: "12px 12px",
            }}
          >
            <path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
          </g>
        </svg>
      </span>
    </button>
  );
}
