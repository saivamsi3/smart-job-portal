"use client";

import { useLayoutEffect } from "react";
import { useThemeStore } from "@/lib/auth-store";

export function ThemeSync() {
  const setTheme = useThemeStore((s) => s.setTheme);

  useLayoutEffect(() => {
    const t = localStorage.getItem("theme");
    const dark =
      t === "dark" ||
      (!t && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
    setTheme(dark ? "dark" : "light");
  }, [setTheme]);

  return null;
}
