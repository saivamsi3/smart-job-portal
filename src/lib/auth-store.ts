"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "candidate" | "recruiter" | "admin";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthState {
  user: AuthUser | null;
  isLoggedIn: boolean;
  userName: string;
  userRole: UserRole;
  login: (user: AuthUser) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      userName: "Guest",
      userRole: "candidate",
      login: (user) =>
        set({
          user,
          isLoggedIn: true,
          userName: user.name,
          userRole: user.role,
        }),
      logout: () =>
        set({
          user: null,
          isLoggedIn: false,
          userName: "Guest",
          userRole: "candidate",
        }),
    }),
    { name: "sjp-auth" }
  )
);

type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: "light",
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => {
      const next: Theme = state.theme === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        document.documentElement.classList.toggle("dark", next === "dark");
        localStorage.setItem("theme", next);
      }
      return { theme: next };
    }),
}));
