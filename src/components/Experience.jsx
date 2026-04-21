import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaBriefcase,
  FaCode,
  FaFilePdf,
  FaLayerGroup,
} from "react-icons/fa";
import { experienceDocuments } from "../data";

const docFromLeft = {
  hidden: { opacity: 0, x: -56, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 70, damping: 20, mass: 0.9 },
  },
};

const docFromRight = {
  hidden: { opacity: 0, x: 56, y: 28, rotate: -1.2 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: { type: "spring", stiffness: 65, damping: 18, delay: 0.08 },
  },
};

const docFadeUp = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 80, damping: 22 },
  },
};

function docVariantForIndex(i) {
  if (i === 0) return docFromLeft;
  if (i === 1) return docFromRight;
  return docFadeUp;
}

function DocIcon({ variant }) {
  if (variant === "internship")
    return <FaBriefcase className="h-6 w-6 text-mint" aria-hidden />;
  if (variant === "skills")
    return <FaLayerGroup className="h-6 w-6 text-mint/80" aria-hidden />;
  return <FaCode className="h-6 w-6 text-cyan-300" aria-hidden />;
}

function docShellClass(variant) {
  if (variant === "internship")
    return "border-l-[3px] border-mint bg-gradient-to-br from-mint/[0.12] via-white/[0.04] to-transparent";
  if (variant === "skills")
    return "border-t-[3px] border-emerald-400/70 bg-gradient-to-bl from-emerald-500/[0.10] via-white/[0.04] to-transparent";
  return "border border-white/15 bg-white/[0.06]";
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 scroll-mt-24 overflow-hidden py-24"
    >
      <div
        className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-mint/[0.07] blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-32 h-64 w-64 rounded-full bg-emerald-500/[0.06] blur-[90px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Experience
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            NestSoft and SkillVertex internship records below.
          </p>
        </motion.div>

        {experienceDocuments.length > 0 && (
          <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
            {experienceDocuments.map((doc, i) => {
              const span =
                experienceDocuments.length === 1
                  ? "lg:col-span-12"
                  : experienceDocuments.length === 2
                    ? "lg:col-span-6"
                    : i === 0
                      ? "lg:col-span-7"
                      : "lg:col-span-5";
              const variants = docVariantForIndex(i);
              return (
                <motion.article
                  key={doc.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={variants}
                  whileHover={{
                    y: -8,
                    transition: { type: "spring", stiffness: 420, damping: 22 },
                  }}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_28px_60px_rgba(0,0,0,0.55),0_0_40px_rgba(0,255,153,0.08)] sm:p-8 ${span} ${docShellClass(doc.variant)}`}
                >
                  <motion.div
                    className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/[0.06]"
                    aria-hidden
                    animate={{
                      scale: [1, 1.12, 1],
                      opacity: [0.35, 0.55, 0.35],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="relative flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/40">
                      <DocIcon variant={doc.variant} />
                    </div>
                    <div className="min-w-0 flex-1 text-left">
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {doc.title}
                      </h3>
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
                        {doc.description}
                      </p>
                    </div>
                  </div>
                  <div className="relative mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                    <FaFilePdf
                      className="h-4 w-4 text-mint/80 opacity-70"
                      aria-hidden
                    />
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto inline-flex items-center gap-2 rounded-full bg-mint/15 px-4 py-2 text-sm font-semibold text-mint ring-1 ring-mint/30 transition hover:bg-mint/25 hover:ring-mint/50"
                    >
                      View Certificate
                      <FaArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {experienceDocuments.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mx-auto mt-12 max-w-lg rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-6 text-center text-sm text-muted"
          >
            Add PDFs to{" "}
            <code className="text-mint/90">src/assets/Experience</code> and
            optional titles in{" "}
            <code className="text-mint/90">experienceDocConfig</code> in{" "}
            <span className="font-mono text-xs text-white/80">data.js</span>.
          </motion.p>
        )}

      </div>
    </section>
  );
}
