import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "fuel-station-management",
    title: "Fuel & Wash Station Management System",
    description: "A comprehensive management system for fuel stations and car wash services built with the MERN stack.",
    longDescription: `Developed a complete management solution for fuel stations and car wash services using React.js, Node.js, and MongoDB. The system handles inventory management, customer billing, service tracking, and reporting.

As the team lead, I coordinated Agile sprints, managed GitHub-based collaboration, and conducted code reviews to ensure code quality and timely delivery.`,
    image: "/images/projects/fuel-station.png",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
    category: "fullstack",
    featured: true,
    github: "https://github.com/lasitha-dev/fuel-station-management",
    highlights: [
      "Led Agile sprints and team coordination",
      "GitHub-based collaboration and code reviews",
      "RESTful API design and implementation",
      "Real-time inventory tracking",
    ],
    date: "2024-06",
  },
  {
    id: "food-ordering-microservices",
    title: "Microservices Food Ordering App",
    description: "A modular food ordering platform built with microservices architecture, Docker, and Kubernetes.",
    longDescription: `Architected and deployed a modular food ordering platform using microservices architecture. The system includes separate services for user authentication, restaurant management, order processing, and notifications.

Implemented containerized deployment using Docker and orchestrated services with Kubernetes for scalability and reliability.`,
    image: "/images/projects/food-order.png",
    technologies: ["React.js", "Node.js", "MongoDB", "Docker", "Kubernetes", "Redis"],
    category: "fullstack",
    featured: true,
    github: "https://github.com/lasitha-dev/food-ordering-microservices",
    highlights: [
      "Service orchestration and communication",
      "Containerized deployment with Docker",
      "Kubernetes for service orchestration",
      "REST API design for microservices",
      "Event-driven architecture",
    ],
    date: "2024-12",
  },
  {
    id: "android-timer-app",
    title: "Android Timer Application",
    description: "A feature-rich timer application built with Kotlin for Android devices.",
    longDescription: `Built a mobile timer application using Android Studio and Kotlin with a focus on clean UI, usability, and performance. The app includes features like multiple timers, custom alerts, and background execution.`,
    image: "/images/projects/timer-app.png",
    technologies: ["Kotlin", "Android Studio", "XML", "Room Database"],
    category: "mobile",
    featured: false,
    github: "https://github.com/lasitha-dev/android-timer",
    highlights: [
      "Clean Material Design UI",
      "Background timer execution",
      "Custom notification system",
      "Local data persistence",
    ],
    date: "2024-03",
  },
  {
    id: "react-native-portfolio",
    title: "React Native Mobile App",
    description: "A cross-platform mobile application built with React Native.",
    longDescription: `Developed a cross-platform mobile application using React Native with a focus on code reusability and native performance. Implemented state management and navigation patterns.`,
    image: "/images/projects/rn-app.png",
    technologies: ["React Native", "JavaScript", "Redux", "React Navigation"],
    category: "mobile",
    featured: false,
    github: "https://github.com/lasitha-dev/rn-portfolio",
    highlights: [
      "Cross-platform compatibility",
      "Redux state management",
      "Native module integration",
      "Push notifications",
    ],
    date: "2024-08",
  },
  {
    id: "freelance-website-1",
    title: "Client Portfolio Website",
    description: "A responsive portfolio website built for a freelance client.",
    longDescription: `Built and deployed a responsive website using HTML, CSS, and JavaScript for a freelance client. Advised on UX improvements and managed version control via GitHub.`,
    image: "/images/projects/client-website.png",
    technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    category: "frontend",
    featured: false,
    highlights: [
      "Responsive design",
      "Smooth animations with GSAP",
      "SEO optimization",
      "Performance optimization",
    ],
    date: "2024-05",
  },
  {
    id: "api-gateway",
    title: "API Gateway Service",
    description: "A custom API gateway service for microservices architecture.",
    longDescription: `Developed a custom API gateway service that handles authentication, rate limiting, and request routing for microservices architecture.`,
    image: "/images/projects/api-gateway.png",
    technologies: ["Node.js", "Express.js", "Redis", "JWT"],
    category: "backend",
    featured: false,
    github: "https://github.com/lasitha-dev/api-gateway",
    highlights: [
      "JWT authentication",
      "Rate limiting",
      "Request routing",
      "Load balancing",
    ],
    date: "2024-10",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const projectCategories = [
  { value: "all", label: "All Projects" },
  { value: "fullstack", label: "Full Stack" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "mobile", label: "Mobile" },
];
