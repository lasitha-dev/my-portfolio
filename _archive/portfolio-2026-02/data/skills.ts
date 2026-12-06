import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "Java", level: 85 },
      { name: "Python", level: 75 },
      { name: "Kotlin", level: 70 },
      { name: "TypeScript", level: 80 },
    ],
  },
  {
    name: "Frontend Development",
    icon: "Layout",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "React.js", level: 85 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Next.js", level: 75 },
    ],
  },
  {
    name: "Backend Development",
    icon: "Server",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "Microservices", level: 70 },
    ],
  },
  {
    name: "Databases",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 75 },
      { name: "Redis", level: 60 },
    ],
  },
  {
    name: "Mobile Development",
    icon: "Smartphone",
    skills: [
      { name: "Android (Kotlin)", level: 75 },
      { name: "React Native", level: 70 },
    ],
  },
  {
    name: "Tools & Platforms",
    icon: "Wrench",
    skills: [
      { name: "Git/GitHub", level: 90 },
      { name: "Docker", level: 70 },
      { name: "Kubernetes", level: 65 },
      { name: "Postman", level: 85 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 75 },
    ],
  },
];

export const softSkills = [
  { name: "Team Leadership", icon: "Users" },
  { name: "Communication", icon: "MessageCircle" },
  { name: "Problem Solving", icon: "Lightbulb" },
  { name: "Agile Collaboration", icon: "Zap" },
  { name: "Code Review", icon: "GitPullRequest" },
  { name: "Project Management", icon: "FolderKanban" },
];

export const techStack = [
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Tailwind CSS",
  "Git",
  "Docker",
  "Kubernetes",
  "Android",
  "Kotlin",
  "React Native",
  "Postman",
  "Figma",
];
