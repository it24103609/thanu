import { FiCode, FiServer } from 'react-icons/fi';
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiTailwindcss,
  SiOpenjdk, SiSpringboot, SiNodedotjs, SiExpress,
  SiMysql, SiSqlite, SiMongodb,
  SiGit, SiGithub, SiIntellijidea, SiVscodium, SiPostman, SiFigma, SiApachemaven,
} from 'react-icons/si';

const iconMap = {
  html5: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  tailwind: SiTailwindcss,
  code: FiCode,
  java: SiOpenjdk,
  springboot: SiSpringboot,
  server: FiServer,
  nodejs: SiNodedotjs,
  express: SiExpress,
  mysql: SiMysql,
  sqlite: SiSqlite,
  mongodb: SiMongodb,
  git: SiGit,
  github: SiGithub,
  intellij: SiIntellijidea,
  vscode: SiVscodium,
  maven: SiApachemaven,
  postman: SiPostman,
  figma: SiFigma,
};

export function getSkillIcon(iconKey) {
  return iconMap[iconKey] || FiCode;
}
