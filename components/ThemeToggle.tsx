"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    const read = () => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
    read();
    // Follow system theme changes as long as the user hasn't chosen one.
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onSys = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem("theme"); } catch {}
      if (saved === "light" || saved === "dark") return;
      document.documentElement.setAttribute("data-theme", mq.matches ? "dark" : "light");
      read();
    };
    mq.addEventListener("change", onSys);
    return () => mq.removeEventListener("change", onSys);
  }, []);

  const flip = () => {
    const r = document.documentElement;
    const next = theme === "dark" ? "light" : "dark";
    r.classList.add("theme-fade");
    r.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch {}
    setTheme(next);
    window.setTimeout(() => r.classList.remove("theme-fade"), 550);
  };

  return (
    <button onClick={flip} aria-label="Toggle light or dark theme" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-rule bg-surface text-ink transition hover:bg-soft">
      {theme && (theme === "dark" ? <Sun size={16} /> : <Moon size={16} />)}
    </button>
  );
}
