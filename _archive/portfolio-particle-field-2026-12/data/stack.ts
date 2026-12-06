// Each technology lists the work that backs it up.
export type Tech = { name: string; group: string; used: string[] };

export const groups = ["Languages", "Backend", "Frontend & mobile", "Data & AI", "Cloud & delivery"] as const;

export const projectLabels: Record<string, string> = {
  "task-platform": "Task platform",
  "adrs-research": "Livestock AI",
  "solar-microgrid": "Solar microgrid",
  "adrs-system": "Disease reporting",
  "recruitment-swarm": "Recruitment swarm",
  food: "Food ordering",
  eco: "Eco-Lens",
  kafka: "Kafka events",
};

export const techs: Tech[] = [
  { name: "Java", group: "Languages", used: ["adrs-system", "kafka"] },
  { name: "Python", group: "Languages", used: ["adrs-research", "recruitment-swarm"] },
  { name: "JavaScript", group: "Languages", used: ["task-platform", "food", "eco", "adrs-system"] },
  { name: "C#", group: "Languages", used: ["solar-microgrid"] },
  { name: "Kotlin", group: "Languages", used: ["solar-microgrid"] },
  { name: "SQL", group: "Languages", used: ["adrs-system"] },
  { name: "Spring Boot", group: "Backend", used: ["adrs-system", "kafka"] },
  { name: "Node & Express", group: "Backend", used: ["task-platform", "food", "eco"] },
  { name: "FastAPI", group: "Backend", used: ["adrs-research"] },
  { name: "ASP.NET API", group: "Backend", used: ["solar-microgrid"] },
  { name: "Kafka", group: "Backend", used: ["kafka"] },
  { name: "React", group: "Frontend & mobile", used: ["task-platform", "adrs-research", "solar-microgrid", "food"] },
  { name: "React Native", group: "Frontend & mobile", used: ["eco"] },
  { name: "Thymeleaf", group: "Frontend & mobile", used: ["adrs-system"] },
  { name: "Android", group: "Frontend & mobile", used: ["solar-microgrid"] },
  { name: "PostgreSQL", group: "Data & AI", used: ["adrs-system"] },
  { name: "MongoDB", group: "Data & AI", used: ["task-platform", "adrs-research", "solar-microgrid", "food", "eco"] },
  { name: "PyTorch", group: "Data & AI", used: ["adrs-research"] },
  { name: "YOLOv8", group: "Data & AI", used: ["adrs-research"] },
  { name: "LangGraph", group: "Data & AI", used: ["recruitment-swarm"] },
  { name: "Docker", group: "Cloud & delivery", used: ["task-platform", "food", "kafka"] },
  { name: "Azure", group: "Cloud & delivery", used: ["task-platform"] },
  { name: "GitHub Actions", group: "Cloud & delivery", used: ["task-platform"] },
  { name: "Kubernetes", group: "Cloud & delivery", used: ["food"] },
];
