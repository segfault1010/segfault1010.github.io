import Navigation, { ThemeSwitch } from "./navigation";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/space-grotesk/latin-500.css";
import "./style.css";
import { Download, ArrowUp, Mail } from "lucide-react";

import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa6";

export const metadata = {
  title: {
    default: "Dharmendra R — Computer Science Student · IIITDM Kancheepuram",
    template: "%s — Dharmendra R",
  },
  description:
    "Dharmendra R is a computer science student at IIITDM Kancheepuram exploring AI, code search and real-time multiplayer systems.",
  metadataBase: new URL("https://dharmendra.me"),
};
const links = [
  ["GitHub", "https://github.com/segfault1010", Github],
  ["LinkedIn", "https://www.linkedin.com/in/dharmendra-r-7319b2256/", Linkedin],
  ["Email", "mailto:dharmendra2007yt@gmail.com", Mail],
] as const;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="wrap flex items-center justify-between">
          <a href="/" aria-label="Dharmendra R home" className="logo">
            DR<span>.</span>
          </a>
          <Navigation />
          <div className="profiles">
            <ThemeSwitch />
            {links.slice(0, 2).map(([name, url, Icon]) => (
              <a key={name} aria-label={name} title={name} href={url}>
                <Icon aria-hidden="true" />
              </a>
            ))}
            <a
              className="btn small"
              href="/resume.pdf"
              download="Dharmendra_R_Resume.pdf"
            >
              Resume <Download size={15} />
            </a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="wrap" id="contact">
          <div className="label">Contact</div>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <a className="email" href={links[2][1]}>
            dharmendra2007yt@gmail.com
          </a>
          <div className="flex items-center justify-between mt-12">
            <div className="social flex">
              {links.map(([name, url, Icon]) => (
                <a key={name} aria-label={name} title={name} href={url}>
                  <Icon />
                </a>
              ))}
            </div>
            <a href="#top" className="inline-flex gap-2 items-center">
              Back to top <ArrowUp size={16} />
            </a>
          </div>
          <p className="copyright">&copy; 2027 Dharmendra R</p>
        </footer>
      </body>
    </html>
  );
}
