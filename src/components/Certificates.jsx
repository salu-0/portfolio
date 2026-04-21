import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FaAward,
  FaAws,
  FaChevronLeft,
  FaChevronRight,
  FaGoogle,
  FaMicrosoft,
} from "react-icons/fa";
import { SiCoursera, SiPython } from "react-icons/si";
import { certificates } from "../data";

const DEG = Math.PI / 180;
/** Exactly six slots on the arc: offsets −3 … +2 (three left of center, two right). */
function isCertificateVisible(offset) {
  return offset >= -3 && offset <= 2;
}
/** Wider horizontal spread + deeper Z so neighbors don’t sit under the center card. */
const STEP_DEG = 28;
const ARC_RADIUS = 520;
const X_MULT = 1.22;
const Z_DEPTH = 2.85;
/** Extra recession (px) per step from center — keeps ±1/±2 from overlapping the hero card. */
const EXTRA_Z_PUSH = -72;
const TRANSITION =
  "transform 850ms cubic-bezier(0.45, 0, 0.55, 1), opacity 700ms cubic-bezier(0.45, 0, 0.55, 1), box-shadow 400ms ease";

function arcTransform(offset) {
  const abs = Math.abs(offset);
  const angleRad = offset * STEP_DEG * DEG;
  const translateX = Math.sin(angleRad) * ARC_RADIUS * X_MULT;
  let translateZ = (Math.cos(angleRad) - 1) * ARC_RADIUS * Z_DEPTH;
  translateZ += abs * EXTRA_Z_PUSH;
  const translateY = -abs * 12;
  const rotateY = -offset * 26;
  const rotateX = offset * -3.2;
  const isCenter = offset === 0;
  const scale = isCenter
    ? 0.96
    : Math.max(0.58, 1 - abs * 0.11 - (abs >= 3 ? 0.06 : 0));
  const opacity =
    abs === 0
      ? 1
      : abs === 1
        ? 0.88
        : abs === 2
          ? 0.62
          : abs === 3
            ? 0.4
            : 0.18;
  return { translateX, translateY, translateZ, rotateY, rotateX, scale, opacity };
}

/** IBM 8-bar style mark (Simple Icons–style layout; not an official trademark asset). */
function IbmMark({ className }) {
  const bars = [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2];
  return (
    <svg
      viewBox="0 0 48 20"
      className={className}
      aria-hidden
      fill="currentColor"
    >
      {[0, 16, 32].map((x) =>
        bars.map((y, i) => (
          <rect key={`${x}-${i}`} x={x} y={y} width="12" height="1.55" rx="0.35" />
        ))
      )}
    </svg>
  );
}

function CertificateBrand({ brand, className }) {
  const drop = "drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)]";
  switch (brand) {
    case "google":
      return (
        <FaGoogle
          className={`${className} ${drop}`}
          aria-hidden
        />
      );
    case "aws":
      return <FaAws className={`${className} ${drop}`} aria-hidden />;
    case "microsoft":
      return (
        <FaMicrosoft
          className={`${className} ${drop}`}
          aria-hidden
        />
      );
    case "coursera":
      return (
        <SiCoursera
          className={`${className} ${drop}`}
          aria-hidden
        />
      );
    case "python":
      return (
        <SiPython
          className={`${className} ${drop}`}
          aria-hidden
        />
      );
    case "ibm":
      return (
        <IbmMark
          className={`${className} text-white/95 ${drop}`}
        />
      );
    default:
      return <FaAward className={`${className} ${drop}`} aria-hidden />;
  }
}

function stackZIndex(offset) {
  if (offset === 0) return 130;
  const abs = Math.abs(offset);
  return 108 - abs * 18 + (offset > 0 ? 1 : 0);
}

export function Certificates() {
  const total = certificates.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const go = useCallback(
    (dir) => {
      if (total <= 0) return;
      setActiveIndex((i) => (i + dir + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3800);
    return () => clearInterval(id);
  }, [isPaused, total]);

  const arranged = useMemo(() => {
    if (total === 0) return [];
    return certificates.map((cert, idx) => {
      let offset = idx - activeIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      return { cert, idx, offset };
    });
  }, [activeIndex, total]);

  const paintOrder = useMemo(() => {
    return [...arranged].sort(
      (a, b) => Math.abs(a.offset) - Math.abs(b.offset)
    );
  }, [arranged]);

  return (
    <section
      id="certifications"
      className="relative z-10 scroll-mt-24 overflow-x-hidden bg-gradient-to-b from-black via-black to-black py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/2 h-[min(80vw,520px)] w-[min(90vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/[0.06] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            My Certifications
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            Curved 3D showcase — click a card to focus it, or use arrows. Auto
            advances and pauses on hover.
          </p>
        </div>

        {total === 0 ? (
          <div className="mx-auto mt-14 max-w-xl rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-8 text-center text-muted backdrop-blur-md">
            <p className="text-sm leading-relaxed">
              No certificates listed yet. Add PDF files under{" "}
              <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-mint">
                public/certificates/
              </code>{" "}
              and register each filename in{" "}
              <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-mint">
                certificatePublicFiles
              </code>{" "}
              in <span className="font-mono text-xs text-white/90">src/data.js</span>.
            </p>
          </div>
        ) : (
        <div
          className="relative mx-auto mt-16 h-[min(82vh,620px)] w-full max-w-[90rem] md:h-[640px]"
          style={{
            perspective: "1800px",
            perspectiveOrigin: "50% 38%",
            isolation: "isolate",
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute left-1 top-1/2 z-[130] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white shadow-lg backdrop-blur-md transition hover:border-mint/50 hover:bg-mint/15 hover:text-mint sm:left-2 sm:h-12 sm:w-12 md:left-4"
            aria-label="Previous certificate"
          >
            <FaChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="absolute right-1 top-1/2 z-[130] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white shadow-lg backdrop-blur-md transition hover:border-mint/50 hover:bg-mint/15 hover:text-mint sm:right-2 sm:h-12 sm:w-12 md:right-4"
            aria-label="Next certificate"
          >
            <FaChevronRight className="h-4 w-4" />
          </button>

          <div
            className="absolute inset-x-0 top-6 bottom-16 md:bottom-20"
            style={{ transformStyle: "preserve-3d" }}
          >
            {paintOrder.map(({ cert, idx, offset }) => {
              const abs = Math.abs(offset);
              const visible = isCertificateVisible(offset);
              const {
                translateX,
                translateY,
                translateZ,
                rotateY,
                rotateX,
                scale,
                opacity,
              } = arcTransform(offset);

              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group absolute left-1/2 top-[44%] w-[min(74vw,200px)] cursor-pointer rounded-[22px] border-0 bg-transparent p-0 text-left outline-none min-[400px]:w-[min(74vw,218px)] sm:top-[45%] sm:w-[min(68vw,228px)] md:w-[min(62vw,236px)]"
                  style={{
                    transform: `translate(-50%, -50%) translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
                    transformStyle: "preserve-3d",
                    opacity,
                    zIndex: stackZIndex(offset),
                    pointerEvents: visible ? "auto" : "none",
                    visibility: visible ? "visible" : "hidden",
                    transition: TRANSITION,
                  }}
                  aria-label={`Focus certificate ${cert.title}`}
                >
                  <article
                    className={`overflow-hidden rounded-[22px] border backdrop-blur-xl transition-[transform,box-shadow] duration-500 ease-out will-change-transform [backface-visibility:hidden] group-hover:-translate-y-2 group-hover:scale-[1.03] ${
                      offset === 0
                        ? "border-white/25 bg-white/[0.12] shadow-[0_28px_60px_rgba(0,0,0,0.55),0_0_48px_rgba(0,255,153,0.14)] group-hover:shadow-[0_32px_70px_rgba(0,0,0,0.55),0_0_56px_rgba(0,255,153,0.22)]"
                        : "border-white/15 bg-white/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.45)] group-hover:border-mint/25 group-hover:shadow-[0_24px_50px_rgba(0,0,0,0.5),0_0_36px_rgba(0,255,153,0.12)]"
                    }`}
                    style={{
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    <div
                      className={`relative flex h-32 items-center justify-center sm:h-36 ${cert.gradientClass}`}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.35)_0%,transparent_65%)] opacity-50" />
                      <div className="relative z-[1] flex items-center justify-center px-4">
                        <CertificateBrand
                          brand={cert.brand}
                          className={
                            cert.brand === "ibm"
                              ? "h-10 w-[3.4rem] sm:h-12 sm:w-[4rem]"
                              : "h-12 w-12 sm:h-14 sm:w-14"
                          }
                        />
                      </div>
                    </div>
                    <div className="border-t border-white/10 bg-black/35 px-5 py-4 sm:px-6 sm:py-5">
                      <p className="font-display text-sm font-bold leading-snug text-white sm:text-base">
                        {cert.title}
                      </p>
                      <p className="mt-1.5 text-xs text-muted sm:text-sm">
                        {cert.issuer}
                      </p>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-mint/90 px-4 py-2.5 text-sm font-semibold text-charcoal shadow-[0_0_24px_rgba(0,255,153,0.25)] transition hover:bg-mint hover:shadow-[0_0_32px_rgba(0,255,153,0.4)]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        View Certificate
                      </a>
                    </div>
                  </article>
                </button>
              );
            })}
          </div>

          <div className="pointer-events-auto absolute bottom-3 left-0 right-0 z-[130] flex justify-center px-14 sm:px-16 md:bottom-4">
            <div className="flex max-w-[min(90vw,520px)] gap-1.5 overflow-x-auto py-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-2 [&::-webkit-scrollbar]:hidden">
              {certificates.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 shrink-0 rounded-full transition-all duration-500 ease-in-out ${
                    i === activeIndex
                      ? "w-9 bg-mint shadow-[0_0_16px_rgba(0,255,153,0.55)]"
                      : "w-2 bg-white/25 hover:bg-white/40"
                  }`}
                  aria-label={`Show ${c.title}`}
                />
              ))}
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
