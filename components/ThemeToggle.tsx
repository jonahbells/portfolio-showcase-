"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { themeStorageKey, type Theme, type ThemePreference } from "@/lib/theme";

type ViewTransitionLike = {
  ready: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

const options: { id: ThemePreference; label: string }[] = [
  { id: "system", label: "System" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

const order: ThemePreference[] = ["system", "light", "dark"];

function storedPreference(): ThemePreference | null {
  try {
    const value = localStorage.getItem(themeStorageKey);
    return value === "light" || value === "dark" || value === "system" ? value : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme, preference: ThemePreference) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.themePreference = preference;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = theme === "dark" ? "#000000" : "#fbfbfd";
  });
}

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggle() {
  const [preference, setPreference] = useState<ThemePreference | null>(null);
  const savedPreference = useRef<ThemePreference | null>(null);

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    savedPreference.current = storedPreference();
    const sync = () => {
      const next = savedPreference.current ?? "system";
      applyTheme(next === "system" ? systemTheme() : next, next);
      setPreference(next);
    };
    const syncStorage = (event: StorageEvent) => {
      if (event.key === themeStorageKey || event.key === null) {
        savedPreference.current = storedPreference();
        sync();
      }
    };
    sync();
    system.addEventListener("change", sync);
    window.addEventListener("storage", syncStorage);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  function pick(next: ThemePreference, moveFocus = false, originEl?: HTMLElement | null) {
    const nextTheme = next === "system" ? systemTheme() : next;
    const currentTheme = document.documentElement.dataset.theme;
    const targetButton =
      originEl ?? document.querySelector<HTMLButtonElement>(`[data-theme-option="${next}"]`);

    savedPreference.current = next;
    try {
      localStorage.setItem(themeStorageKey, next);
    } catch {
      /* Still works for this visit. */
    }

    const commit = () => {
      applyTheme(nextTheme, next);
      flushSync(() => setPreference(next));
    };

    const doc = document as DocumentWithViewTransition;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldAnimate =
      Boolean(doc.startViewTransition) &&
      !reduceMotion &&
      Boolean(targetButton) &&
      nextTheme !== currentTheme;

    if (!shouldAnimate || !doc.startViewTransition || !targetButton) {
      applyTheme(nextTheme, next);
      setPreference(next);
      if (moveFocus) targetButton?.focus();
      return;
    }

    const rect = targetButton.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(commit);

    if (moveFocus) targetButton.focus();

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
            duration: 540,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        /* Ignore interrupted transitions during rapid switching. */
      });
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const index = order.indexOf(preference ?? "system");
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      pick(order[(index + 1) % order.length], true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      pick(order[(index + order.length - 1) % order.length], true);
    }
  }

  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Color theme" onKeyDown={onKeyDown}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="radio"
          data-theme-option={option.id}
          className={`theme-option theme-option--${option.id}`}
          aria-checked={(preference ?? "system") === option.id}
          tabIndex={(preference ?? "system") === option.id ? 0 : -1}
          aria-label={option.label}
          title={option.label}
          onClick={(event) => pick(option.id, false, event.currentTarget)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {option.id === "system" && <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8m-4-4v4" /></>}
            {option.id === "light" && <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>}
            {option.id === "dark" && <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />}
          </svg>
        </button>
      ))}
    </div>
  );
}
