import type { PersonalInfo } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Lasitha Athulathmudali",
  title: "Software Engineering Undergraduate",
  email: "lasithaathulathmudali98@gmail.com",
  phone: "+94 71 141 1963",
  location: "Kandy, Sri Lanka",
  bio: `I am a highly motivated and adaptable undergraduate specializing in Software Engineering, currently in my third year of study at SLIIT. With a strong foundation in both front-end and back-end development, I am passionate about building efficient, user-friendly software solutions.

My journey in software development has led me to work with various technologies including the MERN stack, mobile development with Kotlin and React Native, and containerization with Docker and Kubernetes. I thrive in collaborative environments and have experience leading Agile teams and managing GitHub-based workflows.

I'm particularly interested in creating scalable applications and exploring microservices architecture. When I'm not coding, I enjoy contributing to peer coding support and staying updated with the latest industry trends.`,
  shortBio: "A passionate Software Engineering undergraduate building efficient, user-friendly software solutions with expertise in full-stack development.",
  social: {
    github: "https://github.com/lasitha-dev",
    linkedin: "https://linkedin.com/in/lasitha-athulathmudali",
    twitter: "https://twitter.com/lasitha_dev",
    email: "mailto:lasithaathulathmudali98@gmail.com",
  },
  resume: "/cv.pdf",
  avatar: "/images/profile.jpg",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { label: "Years of Learning", value: "3+" },
  { label: "Projects Completed", value: "10+" },
  { label: "Technologies", value: "15+" },
  { label: "Dean's List Awards", value: "1" },
];
