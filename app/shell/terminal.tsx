"use client";
import { useRef, useState } from "react";
import { CornerDownLeft, X } from "lucide-react";
import { projects } from "../projects";

const hints = ["help", "projects", "about", "contact"];
export default function Terminal() {
  const input = useRef<HTMLInputElement>(null);
  const [reply, setReply] = useState("");
  function run(text: string) {
    const cmd = text.trim().toLowerCase() || "help";
    if (input.current) input.current.value = "";
    if (cmd === "clear") setReply("");
    else if (cmd === "theme") {
      document.querySelector<HTMLButtonElement>(".themeSwitch")?.click();
      setReply("");
    } else if (cmd === "ls" || cmd === "work") setReply("projects");
    else if (cmd === "whoami") setReply("about");
    else setReply(hints.includes(cmd) ? cmd : "unknown");
  }
  return (
    <section className="terminal" aria-label="Portfolio terminal">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(input.current?.value ?? "");
        }}
      >
        <label htmlFor="command">
          <i aria-hidden="true" />
          dharmendra<span>@</span>portfolio<span>:~$</span>
        </label>
        <input
          id="command"
          ref={input}
          placeholder="Type a command…"
          aria-label="Portfolio command"
          autoComplete="off"
          spellCheck={false}
          onKeyDown={(e) => {
            if (e.key === "Escape") setReply("");
          }}
        />
        <button aria-label="Run command" title="Run command">
          <CornerDownLeft size={17} />
        </button>
        <div className="shortcuts">
          {hints.map((cmd) => (
            <button type="button" key={cmd} onClick={() => run(cmd)}>
              {cmd}
            </button>
          ))}
        </div>
      </form>
      {reply && (
        <div className="response">
          <div role="status">
            {reply === "help" &&
              "projects (ls) · about (whoami) · contact · theme · clear"}
            {reply === "unknown" &&
              "Unknown command. Try help for the command list."}
            {reply === "projects" &&
              Object.entries(projects).map(([slug, p]) => (
                <a key={slug} href={`/projects/${slug}/`}>
                  {p.name} ↗
                </a>
              ))}
            {reply === "about" && (
              <>
                Computer science student at IIITDM Kancheepuram, class of 2029.{" "}
                <a href="#about">More about me ↓</a>
              </>
            )}
            {reply === "contact" && (
              <>
                <a href="mailto:dharmendra2007yt@gmail.com">
                  dharmendra2007yt@gmail.com
                </a>
                <a href="#contact">Social links ↓</a>
              </>
            )}
          </div>
          <button
            aria-label="Clear output"
            onClick={() => {
              setReply("");
              input.current?.focus();
            }}
          >
            <X size={17} />
          </button>
        </div>
      )}
    </section>
  );
}
