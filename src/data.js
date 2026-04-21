import rubberEcoCover from "./assets/image/rubbereco-cover.png";
import todoCover from "./assets/image/todo-cover.png";
import freshwaveCover from "./assets/image/freshwave-cover.png";
import quizCover from "./assets/image/quiz-cover.png";
import lostFoundCover from "./assets/image/lost-found-cover.png";

/** Update these with your real links and resume path (place file in /public). */
export const SITE = {
  name: "Salu Manoj",
  title: "Software Engineer | Web Developer",
  tagline:
    "Software Engineer with strong interest in building efficient applications and solving real-world problems. Skilled in web technologies including React, JavaScript, PHP, and backend frameworks. Strong problem-solving mindset with a focus on clean, efficient, and maintainable code.",
  email: "shalumanoj960@gmail.com",
  linkedin: "https://www.linkedin.com/in/salu-manoj-04aa26224",
  github: "https://github.com/salu-0",
  resumePath: "/Salu_Manoj_Software_developer.pdf",
  /** Optional socials (use # to disable). */
  twitter: "#",
  youtube: "#",
};

/** Hero stats — edit numbers to match your profile. */
export const heroStats = [
  { value: 1, label: "Year of experience" },
  { value: 10, label: "Projects completed" },
  { value: 8, label: "Technologies mastered" },
  { value: 200, label: "Code commits", suffix: "+" },
];

export const projects = [
  {
    id: "rubbereco",
    title: "RubberEco",
    description:
      "Eco-focused web app for rubber waste awareness and simple resource tracking.",
    tech: ["React", "PHP", "MySQL"],
    image: rubberEcoCover,
    liveUrl: "https://rubber-eco-frontend.vercel.app",
    repoUrl: "https://github.com/salu-0",
  },
  {
    id: "todo-app",
    title: "ToDo",
    description:
      "Task management web app with CRUD operations, user auth, and clean workflow UI.",
    tech: ["C#", "ASP.NET", "HTML", "CSS"],
    image: todoCover,
    liveUrl: "#",
    repoUrl: "https://github.com/salu-0/Todo",
  },
  {
    id: "freshwave",
    title: "Freshwave",
    description:
      "Full-stack application focused on streamlined operations and user workflows.",
    tech: ["PHP", "Laravel", "MySQL"],
    image: freshwaveCover,
    liveUrl: "#",
    repoUrl: "https://github.com/salu-0",
  },
  {
    id: "quiz-mcq",
    title: "Quiz",
    description:
      "MCQ prep for computer engineering interviews and company rounds—Data Structures, OS, DBMS, Networks, and more—with role-targeted quizzes and explanations after each question.",
    tech: ["PHP", "MongoDB"],
    image: quizCover,
    liveUrl: "#",
    repoUrl: "https://github.com/salu-0",
  },
  {
    id: "lost-found",
    title: "Lost & Found",
    description:
      "Campus lost-and-found system: students report lost items, list found items, and browse listings so belongings get back to their owners quickly.",
    tech: ["PHP", "MongoDB"],
    image: lostFoundCover,
    liveUrl: "#",
    repoUrl: "https://github.com/salu-0",
  },
  {
    id: "galaxy-store",
    title: "Smartphone Galaxy Store",
    description:
      "E-commerce web app with product and user management.",
    tech: ["PHP", "MySQL", "Bootstrap"],
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    liveUrl: "#",
    repoUrl: "https://github.com",
  },
];

export const skillCategories = [
  {
    name: "Frontend",
    items: [
      { label: "React", icon: "react" },
      { label: "HTML", icon: "html" },
      { label: "CSS", icon: "css" },
      { label: "JavaScript", icon: "js" },
    ],
  },
  {
    name: "Backend",
    items: [
      { label: "PHP", icon: "php" },
      { label: ".NET", icon: "dotnet" },
    ],
  },
  {
    name: "Database",
    items: [
      { label: "MySQL", icon: "mysql" },
      { label: "MongoDB", icon: "mongo" },
    ],
  },
  {
    name: "Tools",
    items: [
      { label: "Git", icon: "git" },
      { label: "Bootstrap", icon: "bootstrap" },
    ],
  },
];

/**
 * PDFs in public/certificates/ — served at /certificates/<filename>.
 * Add or remove entries so they match your actual filenames (case-sensitive on some hosts).
 */
const certificatePublicFiles = [
  "AWS architecturing solutions.pdf",
  "cybersecurity.pdf",
  "Google Data Analytics.pdf",
  "Google IT Support.pdf",
  "Google UX Design.pdf",
  "IBM AI Developer.pdf",
  "Microsoft_Full_Stack.pdf",
  "Python for Data Science.pdf",
];

function certificateTitleFromFilename(filename) {
  return filename.replace(/\.pdf$/i, "").replace(/_/g, " ");
}

function publicCertificateUrl(filename) {
  return `/certificates/${encodeURIComponent(filename)}`;
}

/** Pastel header gradient + issuer (full Tailwind strings for JIT). */
function certificateMeta(title) {
  const t = title;
  if (/AWS/i.test(t))
    return {
      issuer: "Amazon Web Services",
      brand: "aws",
      gradientClass:
        "bg-gradient-to-br from-amber-300/40 via-orange-400/30 to-rose-400/25",
    };
  if (/Google Data Analytics/i.test(t))
    return {
      issuer: "Google Career Certificates",
      brand: "google",
      gradientClass:
        "bg-gradient-to-br from-blue-400/40 via-cyan-400/30 to-teal-300/25",
    };
  if (/Google IT Support/i.test(t))
    return {
      issuer: "Google Career Certificates",
      brand: "google",
      gradientClass:
        "bg-gradient-to-br from-sky-400/40 via-blue-400/28 to-indigo-400/25",
    };
  if (/Google UX Design/i.test(t))
    return {
      issuer: "Google Career Certificates",
      brand: "google",
      gradientClass:
        "bg-gradient-to-br from-fuchsia-400/35 via-violet-400/30 to-cyan-400/25",
    };
  if (/Google/i.test(t))
    return {
      issuer: "Google Career Certificates",
      brand: "google",
      gradientClass:
        "bg-gradient-to-br from-blue-400/40 via-cyan-400/30 to-emerald-300/25",
    };
  if (/IBM/i.test(t))
    return {
      issuer: "IBM",
      brand: "ibm",
      gradientClass:
        "bg-gradient-to-br from-sky-400/38 via-indigo-400/32 to-violet-400/28",
    };
  if (/Microsoft/i.test(t))
    return {
      issuer: "Microsoft",
      brand: "microsoft",
      gradientClass:
        "bg-gradient-to-br from-emerald-400/38 via-teal-400/30 to-cyan-300/25",
    };
  if (/cybersecurity/i.test(t))
    return {
      issuer: "Coursera",
      brand: "coursera",
      gradientClass:
        "bg-gradient-to-br from-rose-400/40 via-red-400/28 to-orange-300/25",
    };
  if (/Python.*Data Science/i.test(t))
    return {
      issuer: "IBM / Cognitive Class",
      brand: "python",
      gradientClass:
        "bg-gradient-to-br from-yellow-300/40 via-amber-400/32 to-lime-300/25",
    };
  return {
    issuer: "Professional certificate",
    brand: "default",
    gradientClass:
      "bg-gradient-to-br from-violet-400/35 via-fuchsia-400/28 to-cyan-400/25",
  };
}

export const certificates = certificatePublicFiles
  .map((filename) => {
    const title = certificateTitleFromFilename(filename);
    const { issuer, gradientClass, brand } = certificateMeta(title);
    return {
      id: filename,
      title,
      url: publicCertificateUrl(filename),
      issuer,
      gradientClass,
      brand,
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));

/** PDFs in src/assets/Experience — internship & skills docs (bundled URLs). */
const experiencePdfGlob = import.meta.glob("./assets/Experience/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

const experienceDocConfig = {
  "47_salu manoj (2) (2).pdf": {
    title: "NestSoft - Internship",
    description:
      "Their self-motivated attitude to learn new things, along with their dedication and hard work, helped them complete an internship successfully. We wish you every success in all your future endeavors.\n\nInternship: Python/Django\nDuration: 17 Jun 2024 to 17 Jul 2024",
    variant: "internship",
    sortOrder: 1,
  },
  "salumanoj.pdf": {
    title: "SkillVertex - internship",
    description:
      "Learned web development using HTML, CSS, JavaScript, server-side scripting, database integration, and other related fields.\n\nInternship: Web development (HTML, CSS, JavaScript)\nDuration: 5 May 2023 to 5 Jun 2023",
    variant: "internship",
    sortOrder: 2,
  },
};

function experienceFilenameFromPath(filePath) {
  return filePath.split("/").pop() || "";
}

export const experienceDocuments = Object.entries(experiencePdfGlob)
  .map(([path, url]) => {
    const filename = experienceFilenameFromPath(path);
    const cfg = experienceDocConfig[filename] || {
      title: filename.replace(/\.pdf$/i, "").replace(/_/g, " "),
      description: "Experience document.",
      variant: "default",
      sortOrder: 99,
    };
    return {
      id: path,
      url,
      filename,
      title: cfg.title,
      description: cfg.description,
      variant: cfg.variant,
      sortOrder: cfg.sortOrder ?? 99,
    };
  })
  .sort((a, b) => a.sortOrder - b.sortOrder);

/**
 * Achievement files in public/highlights/ — served at /highlights/<filename>.
 * Add filenames here after placing them in public/highlights.
 */
const highlightsPublicFiles = [
  "INTRODUCTION TO REACT.pdf",
  "MERN stack development.pdf",
  "NASA SPACE APPS VOLUNTEER.pdf",
  "Machine Learning with Google Colab.pdf",
  "AAVESH 25 SPORTS.pdf",
  "NASA Space Apps Challenge 2025.pdf",
  "Data Analytics.pdf",
];

function highlightTitleFromFilename(filename) {
  return filename
    .replace(/\.[^.]+$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/[,\s]+$/g, "")
    .trim()
    .toUpperCase();
}

function publicHighlightUrl(filename) {
  return `/highlights/${encodeURIComponent(filename)}`;
}

export const highlightShowcaseCards = highlightsPublicFiles.map((filename, index) => ({
  id: `highlight-${index + 1}`,
  title: highlightTitleFromFilename(filename),
  url: publicHighlightUrl(filename),
}));

const achievementLinks = highlightsPublicFiles.map((filename, index) => ({
  title: `Achievement Certificate ${index + 1}`,
  subtitle: highlightTitleFromFilename(filename),
  url: publicHighlightUrl(filename),
}));

export const achievements = [
  {
    title: "Academic achievements",
    items:
      achievementLinks.length > 0
        ? achievementLinks
        : ["Add achievement files in public/highlights and list them in data.js."],
  },
];
