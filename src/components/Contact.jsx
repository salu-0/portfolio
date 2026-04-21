import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { SITE } from "../data";

const items = [
  {
    label: "Email",
    href: `mailto:${SITE.email}`,
    text: SITE.email,
    icon: FaEnvelope,
  },
  {
    label: "LinkedIn",
    href: SITE.linkedin,
    text: "LinkedIn profile",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    href: SITE.github,
    text: "GitHub profile",
    icon: FaGithub,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-dark relative z-10 scroll-mt-24 py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/90 via-black/55 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 72, scale: 0.96, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Contact
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m open to opportunities and collaborations. Feel free to reach
            out!
          </p>
          <p className="mt-2 text-sm font-medium uppercase tracking-widest text-mint">
            Let&apos;s Connect
          </p>

          <ul className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap sm:items-stretch lg:flex-nowrap">
            {items.map(({ label, href, text, icon: Icon }) => (
              <li key={label} className="min-w-0 flex-1 sm:min-w-[240px] lg:min-w-0">
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noreferrer"}
                  className="group glass-panel flex h-full w-full items-center justify-center gap-4 rounded-2xl px-5 py-4 text-left shadow-glow-sm transition hover:border-mint/35 hover:shadow-glow-sm sm:px-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-mint/20 to-emerald-600/15 text-mint">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wider text-muted/80">
                      {label}
                    </span>
                    <span className="font-medium text-white group-hover:text-mint">
                      {text}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
