import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "fullyhacks-theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

function readSaved(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

let saved = readSaved();

// use what they picked, if not their system setting
const getTheme = (): Theme => saved ?? (systemDark.matches ? "dark" : "light");

function apply() {
  document.documentElement.dataset.theme = getTheme();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function toggleTheme() {
  saved = getTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(STORAGE_KEY, saved);
  } catch {
    // storage can be blocked
  }
  apply();
}

systemDark.addEventListener("change", apply);
apply();

export function useTheme() {
  return { theme: useSyncExternalStore(subscribe, getTheme), toggleTheme };
}
