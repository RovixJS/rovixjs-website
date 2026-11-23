import React, { createContext, useContext, useEffect, useState, useTransition } from "react";

export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (pref: ThemePreference) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "rovix-theme-preference";

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return "light";
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function getStoredThemePreference(): ThemePreference {
  if (typeof window === "undefined") return "light";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light" || stored === "system") {
      return stored;
    }
  } catch {
    // Graceful fallback if localStorage is restricted
  }
  return "light";
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference === "system") {
    return getSystemTheme();
  }
  return preference;
}

export function applyThemeToDom(resolved: ResolvedTheme, preference: ThemePreference) {
  if (typeof document === "undefined") return;
  try {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(resolved);
    root.setAttribute("data-theme", resolved);
    root.setAttribute("data-theme-preference", preference);
    root.style.colorScheme = resolved;
  } catch {
    // Ignore DOM update failures in non-standard environments
  }
}

const ThemeContext = createContext<ThemeContextValue>({
  preference: "light",
  resolvedTheme: "light",
  setPreference: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("light");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");
  const [, startTransition] = useTransition();

  // Initialize preference and apply on mount
  useEffect(() => {
    const initialPref = getStoredThemePreference();
    const resolved = resolveTheme(initialPref);
    setPreferenceState(initialPref);
    setResolvedTheme(resolved);
    applyThemeToDom(resolved, initialPref);

    // Listener for system OS theme changes
    let cleanupMediaQuery: (() => void) | undefined;
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      try {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleMediaChange = (e: MediaQueryListEvent) => {
          const currentPref = getStoredThemePreference();
          if (currentPref === "system") {
            const newResolved = e.matches ? "dark" : "light";
            setResolvedTheme(newResolved);
            applyThemeToDom(newResolved, "system");
          }
        };

        if (typeof mediaQuery.addEventListener === "function") {
          mediaQuery.addEventListener("change", handleMediaChange);
          cleanupMediaQuery = () => mediaQuery.removeEventListener("change", handleMediaChange);
        } else if (typeof (mediaQuery as { addListener?: unknown }).addListener === "function") {
          mediaQuery.addListener(handleMediaChange);
          cleanupMediaQuery = () => mediaQuery.removeListener(handleMediaChange);
        }
      } catch {
        // matchMedia setup error handled gracefully
      }
    }

    // Listener for multi-tab synchronization
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const updatedPref = (e.newValue as ThemePreference) || "light";
        if (updatedPref === "dark" || updatedPref === "light" || updatedPref === "system") {
          const newResolved = resolveTheme(updatedPref);
          setPreferenceState(updatedPref);
          setResolvedTheme(newResolved);
          applyThemeToDom(newResolved, updatedPref);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      if (cleanupMediaQuery) cleanupMediaQuery();
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const setPreference = (newPref: ThemePreference) => {
    try {
      localStorage.setItem(STORAGE_KEY, newPref);
    } catch {
      // LocalStorage restricted or quota exceeded
    }

    const newResolved = resolveTheme(newPref);
    startTransition(() => {
      setPreferenceState(newPref);
      setResolvedTheme(newResolved);
    });
    applyThemeToDom(newResolved, newPref);
  };

  const toggleTheme = () => {
    const nextPref: ThemePreference = resolvedTheme === "dark" ? "light" : "dark";
    setPreference(nextPref);
  };

  return (
    <ThemeContext.Provider value={{ preference, resolvedTheme, setPreference, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
