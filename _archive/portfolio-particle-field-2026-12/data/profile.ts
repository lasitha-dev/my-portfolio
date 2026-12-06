// Source: Lasitha_Athulathmudali_CV.pdf
export const profile = {
  name: "Lasitha Athulathmudali",
  first: "Lasitha",
  last: "Athulathmudali",
  role: "Full-stack engineer, data & AI",
  headline: "I build systems that turn field data into decisions.",
  intro:
    "Final-year software engineering undergraduate at SLIIT. I work across Spring Boot, the MERN stack, C# and Python, from the API gateway to the dashboard someone relies on.",
  bio: [
    "My best work starts with messy operational data. During a six-month internship with the University of Peradeniya's Veterinary Section I built an information system that keeps farm, animal and disease records organised, with dashboards officers use to follow trends by district and animal type.",
    "Alongside it I led the Smart Diagnostics component of our final-year research on livestock health, published a conference abstract as first author, deployed Docker microservices to Azure, hardened an API gateway and built native Android operator tools.",
  ],
  facts: [
    { value: "3.50", label: "Weighted GPA" },
    { value: "2×", label: "Dean's List: Year 2 Sem 2, Year 4 Sem 1" },
    { value: "6 mo", label: "Software internship, completed" },
    { value: "1st", label: "Author, SLVA 2026 abstract" },
  ],
  email: "lasithaathulathmudali98@gmail.com",
  phone: "+94 71 141 1963",
  phoneHref: "tel:+94711411963",
  github: "https://github.com/lasitha-dev",
  linkedin: "https://linkedin.com/in/lasitha-athulathmudali",
  research: "https://adrs-website-coral.vercel.app/",
  cv: "/Lasitha_Athulathmudali_CV.pdf",
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const sections = [
  { id: "top", label: "Intro" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "builds", label: "More builds" },
  { id: "stack", label: "Stack" },
  { id: "path", label: "Path" },
  { id: "contact", label: "Contact" },
] as const;
