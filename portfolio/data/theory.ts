// Brief summary of studied theory, taken from lecture titles and slide headings
// (Year 2 Semester 2 to Year 4 Semester 2). `applied` lists systems that use the area.
export interface Area {
  title: string;
  line: string;
  modules: string[];
  topics: string[];
  applied: string[];
}

export const areas: Area[] = [
  {
    title: "Distributed systems and cloud",
    line: "How services talk, fail and recover.",
    modules: ["Distributed Systems", "Current Trends in SE", "Enterprise Application Development"],
    topics: ["RPC and RMI", "asynchronous messaging", "microservices", "fault tolerance", "clock synchronisation", "Kafka", "containers on Azure", "enterprise integration"],
    applied: ["task-platform", "food-ordering", "kafka-orders"],
  },
  {
    title: "Software architecture",
    line: "Choosing a structure, and knowing what it costs.",
    modules: ["Software Architecture"],
    topics: ["design patterns", "architectural styles", "structures and views", "quality attribute scenarios", "tactics", "evaluation", "trade-off analysis"],
    applied: ["solar-microgrid", "adrs-system", "task-platform"],
  },
  {
    title: "Secure software development",
    line: "Building security in, rather than adding it later.",
    modules: ["Secure Software Development"],
    topics: ["STRIDE threat modelling", "OWASP Top 10", "secure coding", "SAST and DAST", "OAuth 2.0 and OpenID Connect", "cryptography and TLS", "buffer overflows", "container security", "smart contracts"],
    applied: ["task-platform", "solar-microgrid"],
  },
  {
    title: "Machine learning and AI agents",
    line: "From regression to systems that plan.",
    modules: ["Machine Learning", "Current Trends in SE"],
    topics: ["optimisation", "regression", "support vector machines", "clustering", "PCA", "Bayesian methods", "reinforcement learning", "neural networks", "agent memory and tools", "fairness"],
    applied: ["adrs-research", "recruitment-swarm"],
  },
  {
    title: "Image understanding",
    line: "Turning pixels into evidence.",
    modules: ["Image Understanding and Processing"],
    topics: ["sampling and quantisation", "histogram processing", "spatial filtering", "edge detection", "morphology", "colour models"],
    applied: ["adrs-research"],
  },
  {
    title: "Data and databases",
    line: "Storing it once, finding it fast.",
    modules: ["Database Systems"],
    topics: ["object-relational design", "indexing", "query processing", "tuning", "transactions and concurrency", "XML", "NoSQL", "MapReduce"],
    applied: ["adrs-system", "food-ordering", "eco-lens"],
  },
  {
    title: "Web and mobile development",
    line: "Frameworks, devices and the people who use them.",
    modules: ["Application Frameworks", "Mobile Application Development", "User Experience Engineering"],
    topics: ["REST", "Express and Spring Boot", "React and Redux", "Docker and Kubernetes", "Android components", "user research", "prototyping", "usability testing"],
    applied: ["solar-microgrid", "eco-lens", "smart-waste"],
  },
  {
    title: "Quality and testing",
    line: "Proving that it works, and keeping it readable.",
    modules: ["SE Process and Quality Management", "Case Studies in SE"],
    topics: ["test case design", "code coverage", "cyclomatic complexity", "test-driven development", "test automation", "SOLID", "refactoring", "profiling"],
    applied: ["solar-microgrid", "smart-waste", "recruitment-swarm"],
  },
  {
    title: "Algorithms and statistics",
    line: "The reasoning underneath.",
    modules: ["Data Structures and Algorithms", "Probability and Statistics"],
    topics: ["queues, lists and trees", "recursion", "divide and conquer", "heap sort", "distributions", "statistical inference", "chi-squared tests", "regression", "time series"],
    applied: ["adrs-research"],
  },
  {
    title: "Project and professional practice",
    line: "Delivering with other people.",
    modules: ["Software Project Management", "IT Project", "Professional Skills"],
    topics: ["requirements", "agile delivery", "scope, schedule and cost", "risk", "stakeholders", "team leadership", "ethics", "intellectual property"],
    applied: ["adrs-research", "task-platform"],
  },
];
