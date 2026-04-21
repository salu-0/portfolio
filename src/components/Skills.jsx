import { motion } from "framer-motion";
import { skillCategories } from "../data";
import { SkillIcon } from "./SkillIcon";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export function Skills() {
  return (
    <section id="skills" className="relative z-10 scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Skills
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Technologies I use to design, build, and ship software.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.name}
              custom={ci}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={cardVariants}
              whileHover={{
                y: -4,
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="group glass-panel rounded-2xl p-6 shadow-lg transition hover:border-mint/35 hover:shadow-glow-sm"
            >
              <h3 className="font-display text-lg font-semibold text-gradient">
                {cat.name}
              </h3>
              <ul className="mt-5 space-y-4">
                {cat.items.map((skill) => (
                  <li
                    key={skill.label}
                    className="flex items-center gap-3 text-muted"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/45 text-mint transition group-hover:border-mint/35 group-hover:text-emerald-300">
                      <SkillIcon name={skill.icon} />
                    </span>
                    <span className="font-medium text-white">{skill.label}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
