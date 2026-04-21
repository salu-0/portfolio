import { motion } from "framer-motion";
import {
  FaDownload,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import heroPhoto from "../assets/image/Gemini_Generated_Image_zhuaruzhuaruzhua-removebg-preview.png";
import { heroStats, SITE } from "../data";
import { CountUp } from "./CountUp";

const social = [
  { Icon: FaGithub, href: SITE.github, label: "GitHub" },
  { Icon: FaLinkedin, href: SITE.linkedin, label: "LinkedIn" },
];

const line = {
  hidden: { opacity: 0, y: 18 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative z-10 flex min-h-[100dvh] flex-col text-white"
    >
      <div className="flex flex-1 items-center px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:items-center lg:gap-12">
          {/* Copy */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <motion.p
              custom={0}
              variants={line}
              initial="hidden"
              animate="show"
              className="font-mono text-sm font-medium tracking-wide text-zinc-400"
            >
              Software Engineer
            </motion.p>
            <motion.div
              custom={1}
              variants={line}
              initial="hidden"
              animate="show"
              className="mt-3"
            >
              <span className="font-mono text-2xl font-semibold text-zinc-200 sm:text-3xl">
                Hello I&apos;m
              </span>
            </motion.div>
            <motion.h1
              custom={2}
              variants={line}
              initial="hidden"
              animate="show"
              className="mt-2 font-mono text-4xl font-extrabold leading-[1.08] tracking-tight text-mint sm:text-5xl md:text-6xl [text-shadow:0_0_48px_rgba(0,255,153,0.28)]"
            >
              {SITE.name}
            </motion.h1>
            <motion.p
              custom={3}
              variants={line}
              initial="hidden"
              animate="show"
              className="mx-auto mt-6 max-w-4xl text-base leading-loose text-zinc-400 text-justify lg:mx-0 lg:max-w-[46rem] lg:text-left lg:text-lg"
            >
              {SITE.tagline}
            </motion.p>

            <motion.div
              custom={4}
              variants={line}
              initial="hidden"
              animate="show"
              className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center lg:justify-start"
            >
              <motion.a
                href={SITE.resumePath}
                download
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-mint bg-transparent px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-mint shadow-[0_0_24px_rgba(0,255,153,0.15)] transition hover:bg-mint/10 hover:shadow-mint-glow"
              >
                <FaDownload className="h-4 w-4" aria-hidden />
                Download CV
              </motion.a>
              <div className="flex gap-3">
                {social.map(({ Icon, href, label }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.45 + i * 0.06, type: "spring", stiffness: 260 }}
                    whileHover={{ y: -3, scale: 1.08 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-mint/50 text-mint transition hover:border-mint hover:bg-mint/10 hover:shadow-[0_0_20px_rgba(0,255,153,0.25)]"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Photo + spinning dashed ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.15 }}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <div className="relative flex h-[min(92vw,420px)] w-[min(92vw,420px)] max-w-md items-center justify-center sm:h-[400px] sm:w-[400px]">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full animate-spin-slow text-mint motion-reduce:animate-none"
                viewBox="0 0 200 200"
                aria-hidden
              >
                <circle
                  cx="100"
                  cy="100"
                  r="96"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="10 14"
                  opacity={0.85}
                />
              </svg>
              <svg
                className="pointer-events-none absolute inset-[6%] h-[88%] w-[88%] animate-spin-slow text-mint/40 [animation-direction:reverse] motion-reduce:animate-none"
                style={{ animationDuration: "34s" }}
                viewBox="0 0 200 200"
                aria-hidden
              >
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  strokeDasharray="6 18"
                />
              </svg>
              <div className="relative z-[1] h-[82%] w-[82%]">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <div className="pointer-events-none absolute inset-0 bg-black" />
                  <img
                    src={heroPhoto}
                    alt={SITE.name}
                    className="h-full w-full scale-[1.22] object-cover object-center opacity-80 grayscale contrast-53 [image-rendering:pixelated] [image-rendering:crisp-edges] drop-shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
                    width={480}
                    height={560}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black via-black/60 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_4%,rgba(255,255,255,0.12),transparent_58%)]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="border-t border-white/[0.06] bg-black/90 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-4 sm:gap-4 sm:px-6">
          {heroStats.map((s) => (
            <div
              key={s.label}
              className="text-center sm:border-l sm:border-white/[0.06] sm:pl-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <div className="font-mono text-3xl font-bold tabular-nums text-white sm:text-4xl">
                <CountUp value={s.value} />
                {s.suffix ?? ""}
              </div>
              <p className="mt-2 font-mono text-[11px] font-medium uppercase leading-snug tracking-wide text-zinc-500 sm:text-xs">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
