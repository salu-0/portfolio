import { useEffect, useState } from "react";

const links = [
  { href: "#top", label: "Home", match: ["", "#top"] },
  { href: "#about", label: "About", match: ["#about"] },
  { href: "#skills", label: "Skills", match: ["#skills"] },
  { href: "#projects", label: "Projects", match: ["#projects"] },
  {
    href: "#certifications",
    label: "Certificates",
    match: ["#certifications"],
  },
  {
    href: "#highlight-achievements",
    label: "Achievements",
    match: ["#highlight-achievements"],
  },
  { href: "#experience", label: "Experience", match: ["#experience"] },
  { href: "#contact", label: "Contact", match: ["#contact"] },
];

function currentHash() {
  const h = window.location.hash;
  return h || "#top";
}

export function Nav() {
  const [hash, setHash] = useState("#top");

  useEffect(() => {
    setHash(currentHash());
    const on = () => setHash(currentHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-black/92 shadow-[0_8px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <a href="#top" className="shrink-0 font-mono text-lg font-bold tracking-tight text-white">
          Salu<span className="text-mint">.</span>
        </a>
        <ul className="hidden flex-1 justify-center gap-10 text-sm font-medium text-zinc-400 md:flex">
          {links.map(({ href, label, match }) => {
            const active = match.includes(hash);
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`relative pb-1 transition-colors ${
                    active ? "text-white" : "hover:text-mint"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-mint transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 hover:scale-x-100"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href="#contact"
          className="shrink-0 rounded-full bg-mint px-5 py-2.5 text-sm font-semibold text-charcoal shadow-mint-glow transition hover:brightness-110 hover:shadow-[0_0_28px_rgba(0,255,153,0.45)]"
        >
          Hire me
        </a>
      </nav>
      <div className="border-t border-white/[0.05] px-4 py-3 md:hidden">
        <div className="flex gap-4 overflow-x-auto pb-1 text-sm font-medium [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map(({ href, label, match }) => {
            const active = match.includes(hash);
            return (
              <a
                key={href}
                href={href}
                className={`shrink-0 whitespace-nowrap ${
                  active ? "text-mint" : "text-zinc-400 hover:text-mint"
                }`}
              >
                {label}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
