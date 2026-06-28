import {
  FiCode,
  FiCpu,
  FiDatabase,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiMail,
  FiMenu,
  FiServer,
  FiTool,
  FiUsers,
  FiX
} from "react-icons/fi";
import { FaJava } from "react-icons/fa";
import {
  SiC,
  SiCss3,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiVite,
  SiVisualstudiocode
} from "react-icons/si";

export const icons = {
  backend: FiServer,
  code: FiCode,
  database: FiDatabase,
  external: FiExternalLink,
  frontend: FiLayers,
  github: FiGithub,
  mail: FiMail,
  menu: FiMenu,
  tools: FiTool,
  close: FiX,
  cpu: FiCpu,
  users: FiUsers
};

export const skillIcons = {
  c: SiC,
  css: SiCss3,
  dsa: FiCpu,
  express: SiExpress,
  git: SiGit,
  github: SiGithub,
  html: SiHtml5,
  java: FaJava,
  javascript: SiJavascript,
  mongodb: SiMongodb,
  mysql: SiMysql,
  node: SiNodedotjs,
  problemSolving: FiCpu,
  python: SiPython,
  react: SiReact,
  redis: SiRedis,
  rest: FiCode,
  tailwind: SiTailwindcss,
  team: FiUsers,
  vite: SiVite,
  vscode: SiVisualstudiocode
};

export const skillIconColors = {
  c: "text-slate-300",
  css: "text-sky-500",
  dsa: "text-accent",
  express: "text-zinc-200",
  git: "text-orange-600",
  github: "text-white",
  html: "text-orange-500",
  java: "text-amber-500",
  javascript: "text-yellow-400",
  mongodb: "text-green-500",
  mysql: "text-cyan-500",
  node: "text-green-500",
  problemSolving: "text-accent",
  python: "text-blue-400",
  react: "text-cyan-400",
  redis: "text-red-500",
  rest: "text-teal-400",
  tailwind: "text-cyan-400",
  team: "text-indigo-300",
  vite: "text-purple-400",
  vscode: "text-sky-500"
};
