import "./shell.css";
import "@fontsource/ibm-plex-mono/latin-500.css";

export default function ShellFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="shell-preview">
      <script
        dangerouslySetInnerHTML={{
          __html: `try{const theme=localStorage.getItem("dr-shell-mode");if(theme==="dark"||theme==="light")document.documentElement.dataset.shellMode=theme}catch{}`,
        }}
      />
      {children}
    </div>
  );
}
