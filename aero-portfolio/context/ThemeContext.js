"use client";

import { createContext, useCallback, useEffect, useMemo, useState } from "react";

export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

// Holds the light/dark choice for the whole site and remembers it in the browser.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  // true once the saved choice has been read, so we never overwrite it with the default
  const [ready, setReady] = useState(false);

  // On first load, use the choice saved from the last visit (if any)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") setTheme(saved);
    } catch {
      // Storage can be blocked (private mode); the default theme is fine
    }
    setReady(true);
  }, []);

  // Whenever the theme changes, update <html> and save it
  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // ignore
    }
  }, [theme, ready]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  // useMemo keeps the same object between renders, so consumers don't re-render needlessly
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
