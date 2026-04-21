import { useEffect, useMemo, useState } from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { projects } from "../data";

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || projects.length <= 1) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 2800);
    return () => clearInterval(id);
  }, [isPaused]);

  const arranged = useMemo(() => {
    const total = projects.length;
    return projects.map((project, idx) => {
      let offset = idx - activeIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      return { project, idx, offset };
    });
  }, [activeIndex]);

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-24 overflow-hidden bg-gradient-to-b from-black via-black to-black py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            My Projects
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            Click any card to bring it to center. Auto-rotates and pauses on
            hover.
          </p>
        </div>

        <div
          className="relative mx-auto mt-20 h-[500px] w-full max-w-6xl [perspective:1600px] md:h-[540px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="absolute inset-x-0 top-8 bottom-24 [transform-style:preserve-3d]">
            {arranged.map(({ project, idx, offset }) => {
              const abs = Math.abs(offset);
              const visible = abs <= 2;
              const isCenter = offset === 0;

              const translateX = offset * 248;
              const translateZ = isCenter ? 72 : -abs * 195;
              const rotateY = offset * -40;
              const scale = isCenter ? 1.08 : 0.88 - abs * 0.07;
              const opacity = isCenter ? 1 : abs === 1 ? 0.68 : 0.35;

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="absolute left-1/2 top-1/2 w-[min(88vw,360px)] cursor-pointer rounded-3xl text-left outline-none [transform-style:preserve-3d]"
                  style={{
                    transform: `translate(-50%, -50%) translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 50 - abs,
                    pointerEvents: visible ? "auto" : "none",
                    visibility: visible ? "visible" : "hidden",
                    transition:
                      "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease-in-out, box-shadow 300ms ease-in-out",
                  }}
                  aria-label={`Focus ${project.title}`}
                >
                  <article
                    className={`group overflow-hidden rounded-3xl border bg-white/10 backdrop-blur-xl ${
                      isCenter
                        ? "border-mint/45 shadow-[0_22px_55px_rgba(0,0,0,0.45),0_0_42px_rgba(0,255,153,0.18)]"
                        : "border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.38)]"
                    }`}
                  >
                    <div className="aspect-video overflow-hidden bg-black/55">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        width={800}
                        height={450}
                      />
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-mint/35 bg-black/45 px-2 py-0.5 text-[0.6875rem] font-semibold text-mint sm:text-xs"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.liveUrl &&
                          project.liveUrl !== "#" && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl border border-mint/50 bg-mint/10 px-4 py-2 text-xs font-semibold text-mint transition hover:border-mint hover:bg-mint/20 sm:text-sm"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <FaExternalLinkAlt
                                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                                aria-hidden
                              />
                              Preview
                            </a>
                          )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black transition hover:brightness-95 sm:px-5 sm:text-sm"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaGithub className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
                          GitHub
                        </a>
                      </div>
                    </div>
                  </article>
                </button>
              );
            })}
          </div>

          <div className="pointer-events-none absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2">
            {projects.map((project, i) => (
              <span
                key={project.id}
                className={`h-2.5 rounded-full transition-all ${
                  i === activeIndex
                    ? "w-8 bg-mint shadow-[0_0_18px_rgba(0,255,153,0.55)]"
                    : "w-2.5 bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
