"use client";
import { Sun, Moon } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const path = usePathname();
  const home = path.startsWith("/shell/")
    ? "/shell/"
    : path.startsWith("/projects/")
      ? "/"
      : "";
  return (
    <nav className="flex">
      <a href={home + "#work"}>Work</a>
      <a href={home + "#about"}>About</a>
      <a href={home + "#education"}>Education</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

export function ThemeSwitch() {
  const path = usePathname();
  if (path !== "/" && !/^[/](shell|projects)([/]|$)/.test(path)) return null;
  function toggle() {
    const root = document.documentElement;
    const next =
      getComputedStyle(document.body).colorScheme === "dark" ? "light" : "dark";
    root.dataset.shellMode = next;
    try {
      localStorage.setItem("dr-shell-mode", next);
    } catch {}
  }
  return (
    <button
      className="themeSwitch"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
    >
      <Moon size={19} />
      <Sun size={19} />
    </button>
  );
}
