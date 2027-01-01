"use client";
import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const pending: HTMLElement[] = [];
    for (const el of nodes) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.94) {
        el.classList.add("reveal-wait");
        pending.push(el);
      }
    }
    if (!pending.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          target.classList.remove("reveal-wait");
          target.classList.add("reveal-in");
          observer.unobserve(target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    for (const el of pending) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return null;
}
