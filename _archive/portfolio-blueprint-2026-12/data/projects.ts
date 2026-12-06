// Sources: the CV, and the README of each linked repository.
import type { Build, CaseStudy } from "@/types";

const gh = "https://github.com/lasitha-dev";

export const caseStudies: CaseStudy[] = [
  {
    id: "task-platform",
    title: "Task Management System",
    kind: "Microservices on Azure, then hardened",
    year: "2026",
    problem:
      "A Kanban platform split into user, task, notification and reporting services behind one API gateway. A second edition audited it against the OWASP Top 10 and fixed what the audit found.",
    myPart: [
      "Developed and deployed the Docker-based MERN services to Microsoft Azure.",
      "Worked on reporting and analytics, so progress and status are visible on dashboards.",
      "Owned gateway security in the hardened edition: Helmet headers, CORS policy, rate limiting and gateway audits.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Docker", "Azure", "GitHub Actions", "OWASP ZAP"],
    links: [
      { label: "Original repository", href: `${gh}/Task-Management-System` },
      { label: "Hardened edition", href: `${gh}/secure-task-management-system` },
    ],
    lab: "gateway",
    labTitle: "Attack the gateway",
    labHint: "Send a request and see which layer stops it.",
    diagram: "mesh",
    narrow: ["Task", "Management", "System"],
  },
  {
    id: "adrs-research",
    title: "AI framework for livestock health",
    kind: "Final-year research, team of four",
    year: "2026",
    problem:
      "Smallholder farms often get veterinary attention late. The research joins image diagnostics, body condition, geospatial analysis and outbreak-risk forecasting in one veterinary review workflow.",
    myPart: [
      "Led Smart Diagnostics: a staged computer-vision pipeline for foot-and-mouth disease, lumpy skin disease and mastitis.",
      "Led the evaluation reporting for the component.",
      "Maintain the public research showcase site.",
    ],
    stack: ["Python", "FastAPI", "PyTorch", "TensorFlow", "YOLOv8", "React", "MongoDB"],
    links: [
      { label: "Research showcase", href: "https://adrs-website-coral.vercel.app/" },
      { label: "Repository", href: `${gh}/R26-SE-013` },
    ],
    lab: "cascade",
    labTitle: "Walk the diagnosis cascade",
    labHint: "Step an illustrated case through each model stage.",
    diagram: "cascade",
    narrow: ["AI framework", "for livestock", "health"],
    shots: [
      {
        src: "adrs-diagnosis",
        alt: "ADRS Smart Diagnostics screen with a lesion mask over a cattle photograph and a predicted condition panel",
        caption: "Smart Diagnostics prototype. Screen values are examples.",
        w: 1900,
        h: 997,
      },
      {
        src: "adrs-map",
        alt: "ADRS geospatial screen with a map of northern Sri Lanka, a case marker and a timeline player",
        caption: "Geospatial module, built by a teammate.",
        w: 1920,
        h: 1080,
      },
    ],
  },
  {
    id: "solar-microgrid",
    title: "Smart Solar Microgrid Trading",
    kind: "Web, Android and C# API platform",
    year: "2026",
    problem:
      "Prosumers reserve energy slots at microgrid nodes and operators verify each transfer on site. Every rule lives in one C# Web API, so the web and Android clients cannot disagree.",
    myPart: [
      "Built the operator dashboard: current and pending bookings, transaction history and verification activity.",
      "Contributed QR-backed transaction verification across the Android app and API.",
      "Expanded view-model and data-layer tests for the operator flow.",
    ],
    stack: ["Kotlin", "C#", "ASP.NET Web API", "React", "MongoDB", "SQLite"],
    links: [{ label: "Repository", href: `${gh}/smart-solar-microgrid-trading-system` }],
    lab: "reservation",
    labTitle: "Test the reservation rules",
    labHint: "Move the booking and the clock. The server rules answer.",
    diagram: "solar",
    narrow: ["Smart Solar", "Microgrid", "Trading"],
  },
  {
    id: "adrs-system",
    title: "Animal Disease Reporting System",
    kind: "Internship, University of Peradeniya",
    year: "2025 to 2026",
    problem:
      "Veterinary officers needed one accurate place for farm, animal and disease records, and a way to follow trends across districts.",
    myPart: [
      "Developed the system in Java, Spring Boot, Thymeleaf and PostgreSQL.",
      "Built dashboards and configurable reports filtered by district and animal type.",
      "Implemented role-based workflows for administrators, field and district officers.",
    ],
    stack: ["Java", "Spring Boot", "Thymeleaf", "PostgreSQL", "JavaScript"],
    links: [
      { label: "Repository", href: `${gh}/Animal-Disease-Reporting-System` },
      {
        label: "Published abstract",
        href: "https://www.slva.org/data/files/Sessions/Scientific%20Sessions%202026/Docs/78th_SS_Abstract_Book_E_Version.pdf#page=88",
      },
    ],
    lab: "outbreak",
    labTitle: "Explore reports by district",
    labHint: "Filter the map. Every record here is synthetic.",
    diagram: "records",
    narrow: ["Animal Disease", "Reporting", "System"],
  },
  {
    id: "recruitment-swarm",
    title: "Skills-Based Recruitment Swarm",
    kind: "Local multi-agent system",
    year: "2026",
    problem:
      "Screening candidates takes several judgement steps. Four agents pass shared state through a LangGraph workflow on local models, so no CV leaves the machine.",
    myPart: [
      "Built Agent 3, the Tech Evaluator.",
      "Wrote its QuestionBankTool and the automated evaluation for it.",
    ],
    stack: ["Python", "LangGraph", "Ollama", "pytest"],
    links: [{ label: "Repository", href: `${gh}/Skills-Based-Recruitment-Swarm` }],
    lab: "swarm",
    labTitle: "Run the swarm",
    labHint: "Watch state pass from agent to agent.",
    diagram: "agents",
    narrow: ["Skills-Based", "Recruitment", "Swarm"],
  },
];

export const builds: Build[] = [
  {
    name: "Eco-Lens",
    kind: "Mobile",
    year: "2025",
    summary: "Sustainable shopping assistant that scores products from A to F and tracks personal goals.",
    stack: ["React Native", "Expo", "Node.js", "MongoDB"],
    href: `${gh}/Eco-Lens`,
  },
  {
    name: "Food Ordering & Delivery",
    kind: "Microservices",
    year: "2025",
    summary: "Cloud-native ordering platform with auth, restaurant, order and notification services and live delivery updates.",
    stack: ["React", "Node.js", "Docker", "Kubernetes", "Redis", "Socket.io"],
    href: `${gh}/Food-Ordering-System`,
  },
  {
    name: "Smart Waste Management",
    kind: "Mobile",
    year: "2025",
    summary: "Waste collection app with crew routes, pickup scheduling and rewards.",
    role: "Bin & Collection Management module",
    stack: ["React Native", "Expo"],
    href: `${gh}/Smart-Waste-Management-System`,
  },
  {
    name: "Kafka order events",
    kind: "Microservices",
    year: "2026",
    summary: "Gateway, order, inventory and billing services exchanging events over Kafka in KRaft mode.",
    stack: ["Java", "Spring Boot", "Kafka", "Docker"],
    href: `${gh}/lab_6`,
  },
  {
    name: "CampusNav",
    kind: "Web",
    year: "2025",
    summary: "Helps new students find lecture halls and buildings.",
    stack: ["React", "Material UI", "Node.js", "MongoDB"],
    href: `${gh}/CampusNav`,
  },
  {
    name: "WorldExplorer",
    kind: "Web",
    year: "2025",
    summary: "Country explorer with accounts, search and region filters.",
    stack: ["React", "Express", "MongoDB"],
    href: `${gh}/WorldExplorer`,
  },
  {
    name: "Media Gallery",
    kind: "Web",
    year: "2025",
    summary: "Media library with Google sign-in, OTP email verification and zip downloads.",
    stack: ["React", "Vite", "Express", "Cloudinary"],
    href: `${gh}/Media-Gallery-Management-System`,
  },
];
