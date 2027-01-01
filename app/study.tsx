import { projects } from "./projects";
import ProjectPreview from "./preview";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
export default function Study({
  slug,
  home = "/",
}: {
  slug: keyof typeof projects;
  home?: string;
}) {
  const p = projects[slug],
    slugs = Object.keys(projects) as (keyof typeof projects)[],
    next = slugs[(slugs.indexOf(slug) + 1) % slugs.length];
  return (
    <article className={"wrap study " + slug}>
      <a className="inline-flex items-center gap-2" href={home + "#work"}>
        <ArrowLeft size={16} /> Selected work
      </a>
      <div className="banner">
        <div className="art" />
        <div className="relative">
          <div className="label">Case study</div>
          <h1>
            {p.name}
            <span>.</span>
          </h1>
          <p>{p.intro}</p>
          <div className="flex flex-wrap gap-4 mt-7">
            <a className="btn primary" href={p.demo}>
              Live demo <ArrowUpRight size={17} />
            </a>
            <a
              className="btn"
              href={"https://github.com/segfault1010/" + p.repo}
            >
              <Github size={17} /> GitHub
            </a>
          </div>
        </div>
      </div>
      <ProjectPreview
        slug={slug}
        name={p.name}
        demo={p.demo}
        embeddable={slug === "pagepilot"}
      />
      <div className="story">
        <h2>{p.question}</h2>
        <p>{p.problem}</p>
        <h2>Architecture</h2>
        <ol className="flow">
          {p.flow.map((s, i) => (
            <li key={s}>
              {s}
              {i < p.flow.length - 1 && <ArrowRight size={16} />}
            </li>
          ))}
        </ol>
        <p>{p.design}</p>
        <h2>{p.challenge}</h2>
        <p>{p.solution}</p>
        <div className="grid sm:grid-cols-2 gap-6 my-12">
          {p.results.map(([n, t]) => (
            <div key={n} className="metric">
              <strong>{n}</strong>
              <p>{t}</p>
            </div>
          ))}
        </div>
        <h2>Try it yourself</h2>
        <p>{p.check}</p>
        <a className="btn mt-6" href={p.demo}>
          Open {p.name} <ArrowUpRight size={16} />
        </a>
        <a className="next" href={home + "projects/" + next + "/"}>
          Next · {projects[next].name} <ArrowRight />
        </a>
      </div>
    </article>
  );
}
