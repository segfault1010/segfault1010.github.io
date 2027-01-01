import Home from "../home";
import "./previews.css";
import "./experiments.css";
import "@fontsource/archivo-black/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";

const previews = ["orbit", "silicon", "arcade", "studio", "console"] as const;
type Design = (typeof previews)[number];
export const dynamicParams = false;
export const generateStaticParams = () =>
  previews.map((design) => ({ design }));
export const metadata = { robots: { index: false, follow: false } };

export default async function Preview({
  params,
}: {
  params: Promise<{ design: Design }>;
}) {
  const { design } = await params;
  const model =
    design === "studio" || design === "console" ? "computer" : design;
  return (
    <div className={design + "-preview"}>
      <Home model={model} />
      <aside aria-label="Design previews" className="wrap preview-links">
        <a href="/original/">Original</a>
        <a href="/">Shell</a>
        {previews.map((name) => (
          <a
            key={name}
            href={`/${name}/`}
            aria-current={design === name ? "page" : undefined}
          >
            {name[0].toUpperCase() + name.slice(1)}
          </a>
        ))}
      </aside>
    </div>
  );
}
