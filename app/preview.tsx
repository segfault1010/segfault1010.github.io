"use client";
import { useState } from "react";
import { ArrowUpRight, Monitor, Image as ImageIcon } from "lucide-react";

export default function ProjectPreview({
  slug,
  name,
  demo,
  embeddable = false,
}: {
  slug: string;
  name: string;
  demo: string;
  embeddable?: boolean;
}) {
  const [live, setLive] = useState(false);
  const label = demo.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <section className="previewFrame" aria-label={name + " preview"}>
      <div className="previewBar">
        <div className="previewDots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span className="previewUrl">{label}</span>
        <div className="previewActions">
          {embeddable && (
            <button
              type="button"
              className="previewToggle"
              onClick={() => setLive((v) => !v)}
            >
              {live ? (
                <>
                  <ImageIcon size={14} /> Snapshot
                </>
              ) : (
                <>
                  <Monitor size={14} /> Live view
                </>
              )}
            </button>
          )}
          <a
            className="previewOpen"
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="previewStage">
        {live && embeddable ? (
          <iframe
            src={demo}
            title={name + " interactive preview"}
            loading="lazy"
          />
        ) : (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="previewShot"
          >
            <img
              src={"/previews/" + slug + ".png"}
              alt={name + " live application preview"}
              width={1920}
              height={1200}
            />
            <span className="previewOverlay">
              Launch project <ArrowUpRight size={16} />
            </span>
          </a>
        )}
      </div>
    </section>
  );
}
