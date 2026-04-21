import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { highlightShowcaseCards } from "../data";

gsap.registerPlugin(ScrollTrigger);

export function HighlightAchievements() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [centerIndex, setCenterIndex] = useState(1);
  const totalCards = highlightShowcaseCards.length;
  const canNavigate = totalCards > 1;
  const [preloadedUrls, setPreloadedUrls] = useState(() =>
    Object.fromEntries(highlightShowcaseCards.map((card) => [card.url, card.url]))
  );
  const cachedPdfUrlsRef = useRef(new Set());

  const visibleCards = useMemo(() => {
    if (totalCards === 0) return [];
    const pick = (offset) =>
      highlightShowcaseCards[(centerIndex + offset + totalCards) % totalCards];
    return [pick(-1), pick(0), pick(1)];
  }, [centerIndex, totalCards]);

  const moveCard = (dir) => {
    if (!canNavigate) return;
    setCenterIndex((prev) => (prev + dir + totalCards) % totalCards);
  };

  useEffect(() => {
    let isCancelled = false;
    const createdObjectUrls = [];

    const preloadCard = async (card) => {
      if (cachedPdfUrlsRef.current.has(card.url)) return;
      cachedPdfUrlsRef.current.add(card.url);
      try {
        const response = await fetch(card.url);
        if (!response.ok) return;
        const contentType = response.headers.get("content-type") || "";
        if (!contentType.toLowerCase().includes("pdf")) return;
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        createdObjectUrls.push(objectUrl);
        if (!isCancelled) {
          setPreloadedUrls((prev) => ({ ...prev, [card.url]: objectUrl }));
        }
      } catch {
        // Keep original URL fallback when preload fails.
      }
    };

    const prioritizedCards = [
      ...visibleCards,
      ...highlightShowcaseCards.filter(
        (card) => !visibleCards.some((visible) => visible.id === card.id)
      ),
    ];

    prioritizedCards.forEach((card) => {
      preloadCard(card);
    });

    return () => {
      isCancelled = true;
      createdObjectUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [visibleCards]);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    if (!sectionEl || !stageEl || cardRefs.current.length < 3) return undefined;

    const ctx = gsap.context(() => {
      const [leftCard, centerCard, rightCard] = cardRefs.current;
      const viewportWidth = window.innerWidth;
      const spread = Math.min(360, Math.max(140, viewportWidth * 0.24));
      const cardScale = viewportWidth < 768 ? 0.88 : 0.91;
      const sideTilt = viewportWidth < 768 ? 16 : 20;

      gsap.set(stageEl, { perspective: 1400 });
      gsap.set(cardRefs.current, {
        transformOrigin: "50% 50%",
        transformStyle: "preserve-3d",
      });
      gsap.set(centerCard, {
        x: 0,
        y: 0,
        z: 10,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        opacity: 1,
      });
      gsap.set([leftCard, rightCard], {
        x: 0,
        y: 0,
        z: -40,
        rotateY: 0,
        rotateZ: 0,
        scale: 0.96,
        opacity: 0.02,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "+=280%",
          scrub: true,
          pin: stageEl,
          anticipatePin: 1,
          onLeaveBack: () => setCenterIndex(1),
        },
      });

      tl.to(
        leftCard,
        {
          x: -spread,
          y: 18,
          z: -110,
          rotateY: sideTilt,
          rotateZ: -4,
          scale: cardScale,
          opacity: 1,
          ease: "none",
        },
        0
      )
        .to(
          rightCard,
          {
            x: spread,
            y: 18,
            z: -110,
            rotateY: -sideTilt,
            rotateZ: 4,
            scale: cardScale,
            opacity: 1,
            ease: "none",
          },
          0
        )
        .to(
          centerCard,
          {
            z: 52,
            scale: 1.03,
            boxShadow:
              "0 40px 90px rgba(0,0,0,0.55), 0 0 70px rgba(0,255,153,0.22)",
            ease: "none",
          },
          0
        )
        .to(
          cardRefs.current,
          {
            opacity: 0,
            y: -26,
            filter: "blur(10px)",
            ease: "none",
          },
          0.985
        );
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="highlight-achievements"
      ref={sectionRef}
      className="relative z-10 h-[340vh] overflow-x-clip bg-gradient-to-b from-black via-[#04120d] to-black"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[72vh] w-[72vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/[0.09] blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,255,153,0.08),transparent_45%)]" />
      </div>

      <div
        ref={stageRef}
        className="relative mx-auto flex h-screen max-w-7xl flex-col items-center justify-center px-4 sm:px-6"
      >
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Achievements
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            Scroll to unfold one showcase card into a premium three-card achievement reveal.
          </p>
        </div>

        <div className="relative h-[360px] w-screen max-w-none [transform-style:preserve-3d] sm:h-[390px]">
          <button
            type="button"
            onClick={() => moveCard(-1)}
            disabled={!canNavigate}
            className="absolute left-3 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-mint/35 bg-black/55 text-mint shadow-[0_0_18px_rgba(0,255,153,0.22)] backdrop-blur-md transition hover:bg-mint/20 disabled:cursor-not-allowed disabled:opacity-40 sm:left-6 sm:h-12 sm:w-12"
            aria-label="Show previous certificate"
          >
            <FaChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => moveCard(1)}
            disabled={!canNavigate}
            className="absolute right-3 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-mint/35 bg-black/55 text-mint shadow-[0_0_18px_rgba(0,255,153,0.22)] backdrop-blur-md transition hover:bg-mint/20 disabled:cursor-not-allowed disabled:opacity-40 sm:right-6 sm:h-12 sm:w-12"
            aria-label="Show next certificate"
          >
            <FaChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
          </button>
          {visibleCards.map((card, index) => (
            <article
              key={`slot-${index}`}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="group absolute left-1/2 top-1/2 flex h-[240px] w-[min(88vw,410px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-visible rounded-3xl border border-mint/20 bg-black/10 p-0 shadow-[0_30px_70px_rgba(0,0,0,0.52),0_0_40px_rgba(0,255,153,0.14)] backdrop-blur-2xl sm:h-[270px]"
            >
              <div
                className="relative z-10 flex h-full flex-col will-change-transform [backface-visibility:hidden] [transform-style:preserve-3d]"
              >
                <a
                  href={card.url}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 -z-10 block overflow-hidden rounded-3xl"
                  aria-label={`Open ${card.title}`}
                >
                  <iframe
                    src={`${preloadedUrls[card.url] || card.url}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    title={`${card.title} preview`}
                    className="h-full w-full scale-[1.18] origin-top bg-white"
                    loading="eager"
                  />
                </a>
                <a
                  href={card.url}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-mint/60 bg-black/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-mint opacity-0 shadow-[0_0_20px_rgba(0,255,153,0.25)] backdrop-blur-md transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
                  aria-label={`View ${card.title}`}
                >
                  View Certificate
                </a>
              </div>
              <div className="pointer-events-none absolute left-1/2 top-[calc(100%+16px)] z-30 w-[96%] -translate-x-1/2">
                <p className="truncate rounded-full border border-mint/35 bg-black/85 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-[0_0_22px_rgba(0,255,153,0.25)] backdrop-blur-md sm:text-base">
                  {card.title}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
