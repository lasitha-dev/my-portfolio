import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "sliit-education",
    type: "education",
    title: "BSc (Hons) in Information Technology",
    organization: "Sri Lanka Institute of Information Technology (SLIIT)",
    location: "Sri Lanka",
    startDate: "2022-01",
    endDate: "2026-05",
    current: true,
    description: "Pursuing Bachelor of Science Honours degree with a specialization in Software Engineering. Focusing on full-stack development, software architecture, and modern development practices.",
    highlights: [
      "Specialization in Software Engineering",
      "Dean's List Award - Year 2 Semester 2",
      "Led multiple team projects using Agile methodologies",
      "GPA: First Class standing",
    ],
  },
  {
    id: "dharmaraja-education",
    type: "education",
    title: "GCE Advanced Level - Mathematics Stream",
    organization: "Dharmaraja College, Kandy",
    location: "Kandy, Sri Lanka",
    startDate: "2019-01",
    endDate: "2021-12",
    description: "Completed primary and secondary education with a focus on Mathematics, Physics, and ICT.",
    highlights: [
      "Mathematics Stream",
      "Strong foundation in analytical thinking",
      "Participated in school IT societies",
    ],
  },
  {
    id: "freelance-work",
    type: "work",
    title: "Freelance Web Developer",
    organization: "Self-employed",
    location: "Remote",
    startDate: "2023-06",
    current: true,
    description: "Building and deploying responsive websites for clients while providing UX consultation and version control management.",
    highlights: [
      "Built responsive websites using HTML, CSS, and JavaScript",
      "Advised clients on UX improvements",
      "Managed version control via GitHub",
      "Delivered projects on time and within budget",
    ],
  },
  {
    id: "mern-team-lead",
    type: "work",
    title: "Team Lead - MERN Stack Project",
    organization: "SLIIT ITP Module",
    location: "Sri Lanka",
    startDate: "2024-03",
    endDate: "2024-07",
    description: "Led a team of developers in building a Fuel & Wash Station Management System using the MERN stack.",
    highlights: [
      "Led Agile sprints and team coordination",
      "Managed GitHub-based collaboration",
      "Conducted code reviews",
      "Implemented RESTful API architecture",
    ],
  },
  {
    id: "microservices-team-lead",
    type: "work",
    title: "Team Lead - Microservices Project",
    organization: "SLIIT",
    location: "Sri Lanka",
    startDate: "2024-09",
    endDate: "2024-12",
    description: "Architected and led development of a microservices-based food ordering application with containerized deployment.",
    highlights: [
      "Designed microservices architecture",
      "Implemented Docker containerization",
      "Kubernetes orchestration",
      "Service communication patterns",
    ],
  },
];

export const education = experiences.filter((e) => e.type === "education");
export const work = experiences.filter((e) => e.type === "work");

export const achievements = [
  {
    title: "Dean's List Award",
    description: "Year 2 Semester 2 - Academic Excellence",
    year: "2024",
  },
  {
    title: "Peer Coding Support",
    description: "Voluntarily contributed to peer coding support and team project management",
    year: "2023-2024",
  },
  {
    title: "Project Leadership",
    description: "Successfully led multiple academic projects with teams of 4-6 members",
    year: "2023-2024",
  },
];
