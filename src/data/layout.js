import {
  Home,
  User,
  Briefcase,
  FolderKanban,
  Palette,
  Mail,
  Sparkles,
  ListChecks,
  FileText,
} from "lucide-react";

const home = { label: "Home", icon: Home, id: "home" };
const top = { label: "Top", icon: Home, id: "home" };
const skills = { label: "Skills", icon: Briefcase, id: "skills" };
const projects = { label: "Projects", icon: FolderKanban, id: "projects" };
const contact = { label: "Contact", icon: Mail, id: "contact" };

const developerText =
  "Building modern, scalable, and visually engaging web experiences. Focused on clean code, performance, and strong design direction.";

/*
 * What the menus and footer show on each page. Each menu item's id is the
 * section it goes to. developerLinks is the CV and GitHub.
 */
export const layouts = {
  home: {
    navItems: [
      home,
      { label: "About", icon: User, id: "about" },
      skills,
      projects,
      { label: "Brand Design", icon: Palette, id: "designs" },
      contact,
    ],
    developerLinks: true,
    footerText: developerText,
  },
  design: {
    navItems: [
      top,
      { label: "Designs", icon: Palette, id: "designs" },
      { label: "Services", icon: Sparkles, id: "services" },
      { label: "How I Work", icon: ListChecks, id: "process" },
      contact,
    ],
    developerLinks: false,
    footerText: "Logos, packaging, flyers and social media graphics.",
  },
  web: {
    navItems: [
      top,
      projects,
      skills,
      { label: "CV and GitHub", icon: FileText, id: "cv" },
      contact,
    ],
    developerLinks: true,
    footerText: developerText,
  },
};
