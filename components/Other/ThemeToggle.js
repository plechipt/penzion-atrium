"use client";
import { useEffect, useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { applyTheme, onSystemThemeChange, toggleTheme } from "@/utils/theme";

const useBrowserLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const ThemeToggle = ({ label }) => {
  // Changing the language renders <html> again without the "dark" class
  useBrowserLayoutEffect(applyTheme, []);
  useEffect(() => onSystemThemeChange(applyTheme), []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className="flex w-11 h-11 lg:w-10 lg:h-10 shrink-0 items-center justify-center rounded-lg text-neutral-700 hover:bg-accent dark:text-neutral-300"
    >
      <Moon className="w-5 h-5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden w-5 h-5 dark:block" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
