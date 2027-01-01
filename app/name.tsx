"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const TARGET = "Dharmendra R";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export default function ScrambleName() {
  const [display, setDisplay] = useState(TARGET);
  const frame = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(TARGET);
      return;
    }
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    let step = 0;
    const total = TARGET.length;
    const tick = () => {
      const revealed = Math.floor(step / 3);
      let next = "";
      for (let i = 0; i < total; i++) {
        if (TARGET[i] === " ") {
          next += " ";
        } else if (i < revealed) {
          next += TARGET[i];
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(next);
      step++;
      if (revealed <= total) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDisplay(TARGET);
        frame.current = null;
      }
    };
    frame.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    runScramble();
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [runScramble]);

  return (
    <h1 onMouseEnter={runScramble} aria-label="Dharmendra R.">
      {display}
      <span>.</span>
      <i className="cursor" aria-hidden="true" />
    </h1>
  );
}
