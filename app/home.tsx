import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Mail,
  Layers,
  MapPin,
  ScanSearch,
} from "lucide-react";
import Terminal from "./shell/terminal";
import { projects } from "./projects";
import Scene, { type Model } from "./scene";
const git = "https://github.com/segfault1010/";
const plugins = [
  [
    "Repo Pulse",
    "repo-pulse",
    "Track local changes and commits ahead of or behind the remote.",
  ],
  [
    "Dev Ports",
    "dev-ports",
    "Find the process behind a port and stop stalled development servers.",
  ],
  [
    "Meeting Guard",
    "meeting-guard",
    "Monitor microphone, camera and screen sharing activity.",
  ],
  [
    "Shortcuts",
    "shortcuts",
    "Restore rejected key bindings while preserving concurrent edits.",
  ],
];
export default function Home({
  model = "computer",
  shell = false,
}: {
  model?: Model;
  shell?: boolean;
}) {
  return (
    <div className="wrap">
      <section className="hero">
        <div className="intro">
          <div className="campus">
            IIITDM Kancheepuram <span>/</span> Class of 2029
          </div>
          <h1>
            Dharmendra R<span>.</span>
          </h1>
          <p className="role">Computer Science Student</p>
          <p className="pitch">
            I build AI tools and real-time systems, from code search engines to
            multiplayer auctions.
          </p>
          <div className="actions flex items-center">
            <a className="btn primary" href="#work">
              View work <ArrowDown size={18} />
            </a>
            <a className="btn" href="mailto:dharmendra2007yt@gmail.com">
              <Mail size={17} /> Email me
            </a>
          </div>
        </div>
        <Scene model={model} />
        {model === "orbit" && (
          <div className="coordinates">
            13°05′ N &nbsp; 80°16′ E &nbsp; / &nbsp; Chennai, India
          </div>
        )}
        {model === "arcade" && (
          <div className="sticker" aria-hidden="true">
            AI
            <br />
            &amp; SYS
          </div>
        )}
      </section>
      {shell && <Terminal />}
      <section id="work" className="blockSection">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(projects).map(([slug, p]) => (
            <a
              key={slug}
              href={"/projects/" + slug + "/"}
              className={"card " + slug}
            >
              <div className="art" aria-hidden="true" />
              <div className="flex items-center gap-3 relative">
                <div className="mark">
                  {slug === "repomind" ? (
                    <Layers />
                  ) : slug === "pagepilot" ? (
                    <ScanSearch />
                  ) : slug === "civiclens" ? (
                    <MapPin />
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M4 16Q13 13 16 4M8 20Q17 16 20 8" />
                    </svg>
                  )}
                </div>
                <h3>{p.name}</h3>
                <ArrowUpRight className="ml-auto" />
              </div>
              <p>{p.intro}</p>
              <div className="tags">
                {p.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>
      <section id="about" className="blockSection">
        <h2>
          About me<span>.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bio">
            <p>
              I’m Dharmendra, a computer science student based in Chennai,
              India. I’m pursuing a dual B.Tech and M.Tech at IIITDM
              Kancheepuram, graduating in 2029.
            </p>
            <p>
              As an AI Joint Core Member of the CS Club, I work with teammates
              on data preparation, training and evaluation for computer vision
              and predictive models.
            </p>
            <p>
              I was an on-site finalist at VIT Chennai’s Empower-Tech Hackathon
              and completed the Machine Learning Specialization from
              DeepLearning.AI.
            </p>
          </div>
          <div>
            {[
              ["Languages", "Python, TypeScript, JavaScript, C, C++, SQL, QML"],
              [
                "Web & systems",
                "React, Next.js, Node.js, FastAPI, PostgreSQL, Redis",
              ],
              ["AI & data", "pgvector, TensorFlow, OpenCV, MongoDB"],
              [
                "Tools & testing",
                "Docker, Linux, GitHub Actions, pytest, Playwright",
              ],
            ].map(([s, t]) => (
              <div key={s} className="skill">
                <strong>{s}</strong>
                <p>{t}</p>
              </div>
            ))}
          </div>
        </div>
        <h3 className="sub">Open source · Omarchy plugins</h3>
        {plugins.map(([name, path, detail]) => (
          <a key={name} href={git + "omarchy-" + path} className="row">
            <Github />
            <strong>{name}</strong>
            <p>{detail}</p>
            <ArrowUpRight />
          </a>
        ))}
      </section>
    </div>
  );
}
