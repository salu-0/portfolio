import { motion } from "framer-motion";
import { FaGraduationCap, FaChartLine, FaLaptopCode } from "react-icons/fa";

const sectionFade = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const highlights = [
  { Icon: FaGraduationCap, text: "MCA / Degree" },
  { Icon: FaChartLine, text: "CGPA: 8.12" },
  { Icon: FaLaptopCode, text: "Interests: Web Development, Cloud" },
];

export function About() {
  return (
    <section id="about" className="section-dark relative z-10 scroll-mt-24 py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={sectionFade}
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            About Me
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            I&apos;m a passionate software developer with experience in building
            full-stack applications. I enjoy solving real-world problems and
            continuously learning new technologies.
          </p>
          <ul className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
            {highlights.map(({ Icon, text }) => (
              <li
                key={text}
                className="glass-panel flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted shadow-glow-sm transition hover:border-mint/40 hover:shadow-glow-sm"
              >
                <Icon className="h-4 w-4 shrink-0 text-mint" aria-hidden />
                <span className="text-white">{text}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
