import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { SITE } from "../data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <p className="text-sm text-muted/80">
          © {year} {SITE.name}. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a
            href={`mailto:${SITE.email}`}
            className="text-muted transition hover:text-mint"
            aria-label="Email"
          >
            <FaEnvelope className="h-5 w-5" />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition hover:text-mint"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition hover:text-mint"
            aria-label="GitHub"
          >
            <FaGithub className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
