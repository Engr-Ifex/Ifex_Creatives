import {
  Layout,
  Server,
  Database,
  Code,
  Wrench,
  Palette,
  Clapperboard,
  HardDrive,
  PenTool,
} from "lucide-react";
import { DiPhotoshop, DiIllustrator } from "react-icons/di";
import { FaAws } from "react-icons/fa6";
import {
  SiHtml5,
  SiCss,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiSupabase,
  SiVercel,
  SiNetlify,
  SiJavascript,
  SiPostman,
  SiReact,
  SiNodedotjs,
  SiGit,
  SiGithub,
} from "react-icons/si";

export const skillsData = [
  {
    title: "Frontend Development",
    icon: Layout,
    description: "Building responsive and modern UI with performance in mind.",
    skills: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      {  name: "React.js", icon:  SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    description: "Creating scalable APIs and server-side logic.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
    ],
  },
  {
    title: "Database & Cloud",
    icon: Database,
    description: "Managing data and deploying modern applications.",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Firebase", icon: SiFirebase },
      { name: "Supabase", icon:  SiSupabase },
      { name: "Vercel", icon: SiVercel },
      { name: "Netlify", icon: SiNetlify },
      { name: "AWS", icon: FaAws },
      { name: "VPS", icon: HardDrive },
    ],
  },
  {
    title: "Programming Languages",
    icon: Code,
    description: "Core languages used to build applications.",
    skills: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: Wrench,
    description: "Tools that improve workflow and development efficiency.",
    skills: [
      { name: "Git", icon: SiGit},
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
    ],
  },
  {
    title: "Creative Design",
    icon: Palette,
    description: "Designing visually compelling and user-friendly graphics.",
    skills: [
      { name: "Adobe Photoshop", icon: DiPhotoshop },
      { name: "Adobe Illustrator", icon: DiIllustrator },
      { name: "CapCut (Video Editing)", icon: Clapperboard },
      { name: "Pixellab (Graphics)", icon: PenTool },
    ],
  },
];

export const developmentSkills = skillsData.filter(
  (category) => category.title !== "Creative Design"
);
