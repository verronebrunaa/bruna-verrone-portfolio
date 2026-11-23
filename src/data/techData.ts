import { FaJava } from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiElixir,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNextdotjs,
  SiSvelte,
  SiTailwindcss,
  SiBootstrap,
  SiGreensock,
  SiThreedotjs,
  SiGithub,
  SiFigma,
  SiPostman,
  SiJest,
  SiCypress,
  SiDocker,
  SiVercel,
  SiMysql,
  SiMongodb,
} from "react-icons/si";
import { PiFileCSharpDuotone } from "react-icons/pi";

export const techData = {
  linguagens: [
    { name: "JavaScript", icon: SiJavascript },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Java", icon: FaJava },
    { name: "C#", icon: PiFileCSharpDuotone },
    { name: "Elixir", icon: SiElixir },
  ],
  frontend: [
    { name: "HTML5", icon: SiHtml5 },
    { name: "CSS3", icon: SiCss3 },
    { name: "React.js", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Svelte", icon: SiSvelte },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Bootstrap", icon: SiBootstrap },
    { name: "GSAP", icon: SiGreensock },
    { name: "Three.js", icon: SiThreedotjs },
  ],
  ferramentas: [
    { name: "Git e GitHub", icon: SiGithub },
    { name: "Figma", icon: SiFigma },
    { name: "Postman", icon: SiPostman },
    { name: "Jest", icon: SiJest },
    { name: "Cypress", icon: SiCypress },
  ],
  infra: [
    { name: "Docker", icon: SiDocker },
    { name: "Vercel", icon: SiVercel },
    { name: "MySQL", icon: SiMysql },
    { name: "MongoDB", icon: SiMongodb },
  ],
};
