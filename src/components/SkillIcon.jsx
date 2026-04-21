import {
  SiReact,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPhp,
  SiDotnet,
  SiMysql,
  SiMongodb,
  SiGit,
  SiBootstrap,
} from "react-icons/si";

const map = {
  react: SiReact,
  html: SiHtml5,
  css: SiCss,
  js: SiJavascript,
  php: SiPhp,
  dotnet: SiDotnet,
  mysql: SiMysql,
  mongo: SiMongodb,
  git: SiGit,
  bootstrap: SiBootstrap,
};

export function SkillIcon({ name, className = "h-8 w-8" }) {
  const Icon = map[name];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden />;
}
