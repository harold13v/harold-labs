"use client";
import { createContext, useContext, useState, useEffect } from "react";

type Theme = "dark" | "light";

// Se ejecuta UNA vez, solo en cliente, sin ningún effect
function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const saved = localStorage.getItem("hl-theme");
  return saved === "light" || saved === "dark" ? saved : "dark";
}

interface ThemeCtx {
  theme: Theme;
  toggle: () => void;
}

const Ctx = createContext<ThemeCtx>({ theme: "dark", toggle: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Lazy initializer — corre solo en cliente, nunca dentro de un effect
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Este effect solo sincroniza el DOM — no llama setState
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("hl-theme", theme); } catch {}
  }, [theme]);

  const toggle = () => setTheme(prev => prev === "dark" ? "light" : "dark");

  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);