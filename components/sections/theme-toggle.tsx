"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { type MouseEvent, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update?: () => void | Promise<void>) => {
    ready: Promise<void>;
  };
};

const subscribe = () => () => {};

/**
 * Hydration-safe "mounted" flag: `false` during SSR / hydration, `true`
 * afterwards, without calling setState from an effect.
 */
function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

const REVEAL_DURATION_MS = 1200;

type ThemeToggleProps = {
  /** Called right as the theme switches, e.g. to dismiss the menu. */
  onToggle?: () => void;
};

/**
 * Theme switch backed by next-themes. When View Transitions are available,
 * the new theme is revealed as a circle growing from the button's centre;
 * otherwise (or with reduced motion) the theme flips instantly.
 */
export function ThemeToggle({ onToggle }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = isDark ? "light" : "dark";
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const doc = document as ViewTransitionDocument;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let applied = false;
    const applyTheme = () => {
      applied = true;
      flushSync(() => {
        setTheme(nextTheme);
        onToggle?.();
      });
    };

    if (reducedMotion || typeof doc.startViewTransition !== "function") {
      applyTheme();
      return;
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    let transition: { ready: Promise<void> };
    try {
      transition = doc.startViewTransition(applyTheme);
    } catch {
      if (!applied) applyTheme();
      return;
    }

    // The theme is already switched by the callback; only the reveal itself
    // can be interrupted (e.g. by clicking the button again mid-transition).
    void transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: REVEAL_DURATION_MS,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن"
      }
      className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-sm rounded-full border border-light-outline-variant bg-light-surface px-md font-label text-label-lg text-light-on-surface transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
    >
      {isDark ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
      <span>المظهر</span>
    </button>
  );
}
