"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { animate } from "motion";

export type Model = "computer" | "silicon" | "orbit" | "arcade";
export default function Scene({ model }: { model: Model }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const running = useRef(true);
  useEffect(() => {
    const el = canvas.current!,
      reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined,
      closed = false;
    function preference() {
      running.current = !reduce.matches;
      setPaused(reduce.matches);
    }
    preference();
    reduce.addEventListener("change", preference);
    if (!reduce.matches)
      animate(
        ".intro > *",
        { opacity: [0, 1], y: [12, 0] },
        { duration: 0.55, delay: (i) => i * 0.07 },
      );
    const load =
      model === "computer" ? import("./computer") : import("./models");
    load
      .then(({ draw }) => {
        if (!closed) {
          dispose = draw(el, running, model);
          setReady(true);
        }
      })
      .catch(() => setReady(false));
    return () => {
      closed = true;
      dispose?.();
      reduce.removeEventListener("change", preference);
    };
  }, [model]);
  return (
    <div data-model={model} className={ready ? "scene" : "scene poster"}>
      <canvas ref={canvas} aria-hidden="true" />
      {model === "silicon" && (
        <div className="chip-label" aria-hidden="true">
          FIG. 01 &nbsp; / &nbsp; PROCESSOR
        </div>
      )}
      {ready && (
        <button
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => {
            running.current = !running.current;
            setPaused(!running.current);
          }}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      )}
    </div>
  );
}
