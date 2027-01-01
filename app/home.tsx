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
import ScrambleName from "./name";
import ScrollReveal from "./reveal";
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
const skillGroups = [
  ["Languages", "C, C++, Python, JavaScript, TypeScript, SQL, QML"],
  ["AI & ML", "RAG, LangChain, LangGraph, TensorFlow, OpenCV, pgvector"],
  ["Frontend", "React, Next.js, Tailwind CSS, Vite, HTML5, CSS3"],
  ["Backend", "Node.js, Express.js, FastAPI, Flask, REST APIs"],
  [
    "Databases",
    "PostgreSQL, pgvector, Redis, SQLite, Supabase, MongoDB, MySQL",
  ],
  ["Cloud", "Cloudflare Workers, Vercel, Firebase, Google Cloud"],
  ["Tools", "Git, GitHub Actions, Docker, Docker Compose, Linux"],
  [
    "Testing & CI",
    "pytest, Playwright, Google Test, Continuous Integration (CI)",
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
      <ScrollReveal />
      <section className="hero">
        <div className="intro">
          <div className="heroMeta">
            <div className="campus">
              IIITDM Kancheepuram <span>/</span> Class of 2029
            </div>
            <span className="openBadge">
              <i aria-hidden="true" /> Open to Work
            </span>
          </div>
          <ScrambleName />
          <p className="role">
            Dual Degree B.Tech + M.Tech in Computer Science and Engineering,
            IIITDM Kancheepuram
          </p>
          <p className="pitch">
            I build AI tools, intelligent applications, and reliable software
            systems.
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
      <section id="work" className="blockSection" data-reveal="">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(projects).map(([slug, p], idx) => (
            <a
              key={slug}
              href={"/projects/" + slug + "/"}
              className={"card " + slug}
              data-reveal=""
              style={{ transitionDelay: `${idx * 70}ms` }}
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
        <div className="moreWork" data-reveal="">
          <a
            href="https://github.com/segfault1010?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={17} />
            View GitHub for other projects
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <section id="skills" className="blockSection" data-reveal="">
        <h2>
          Skills<span>.</span>
        </h2>
        <div className="skillsGrid">
          {skillGroups.map(([s, t], idx) => (
            <div
              key={s}
              className="skill"
              data-reveal=""
              style={{ transitionDelay: `${idx * 55}ms` }}
            >
              <strong>{s}</strong>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="about" className="blockSection" data-reveal="">
        <h2>
          About me<span>.</span>
        </h2>
        <div className="bio">
          <p>
            I’m a third-year Computer Science student interested in machine
            learning, generative AI, and the intersection of AI and software
            engineering. I’m particularly curious about how machines can
            understand code, reason about complex systems, and assist in solving
            problems that traditionally require substantial human effort.
          </p>
          <p>
            Beyond this, I’m deeply interested in machine learning methods, the
            capabilities and limitations of generative models, and intelligent
            systems that interact with the real world. I enjoy understanding how
            these models work beneath the surface—not just using existing
            tools—and hope to explore these areas further through research.
          </p>
        </div>
      </section>
      <section id="education" className="blockSection" data-reveal="">
        <h2>
          Education<span>.</span>
        </h2>
        <div className="edu">
          <div className="eduHead">
            <div>
              <h3>IIITDM Kancheepuram</h3>
              <p className="eduDegree">
                Dual Degree (B.Tech + M.Tech) in Computer Science and
                Engineering
              </p>
            </div>
            <span className="eduPeriod">2024 – 2029</span>
          </div>
          <p className="eduMeta">
            Indian Institute of Information Technology, Design and
            Manufacturing, Kancheepuram · Chennai, India
          </p>
        </div>
      </section>
      <section id="opensource" className="blockSection" data-reveal="">
        <h2>
          Open source<span>.</span>
        </h2>
        <p className="subNote">Omarchy plugins</p>
        {plugins.map(([name, path, detail], idx) => (
          <a
            key={name}
            href={git + "omarchy-" + path}
            className="row"
            data-reveal=""
            style={{ transitionDelay: `${idx * 55}ms` }}
          >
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
