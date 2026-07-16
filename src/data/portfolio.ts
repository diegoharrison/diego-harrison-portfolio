export const personalInfo = {
  name: "Diego Harrison de Sousa Mesquita",
  shortName: "Diego Harrison",
  initials: "DH",
  linkedin: "https://linkedin.com/in/diegoharrison",
  github: "https://github.com/diegoharrison",
  email: "diegoharrisonsm@gmail.com",
};

export const experienceCompanies = [
  "Ahoy Belago",
  "Blite",
  "Buspay",
  "Framework Digital",
  "JBQ Global",
  "SIS Soluções",
  "FitBank Pagamentos",
  "IHM Stefanini",
  "Inova Energy",
];

export const experienceTags = [
  [".NET Core", "Microsserviços", "DDD", "CQRS", "MongoDB", "React"],
  [".NET Core", "Microsserviços", "Clean Architecture", "MediatR", "SQL Server", "Angular"],
  ["ASP.NET Web API", ".NET Core", "RabbitMQ", "DynamoDB", "Redis", "MassTransit"],
  [".NET Core", "Node.js", "Kafka", "RabbitMQ", "Angular", "Docker"],
  [".NET Core", ".NET Framework", "RabbitMQ", "React", "SQL Server", "Docker"],
  ["Node.js", "React", "PostgreSQL", "Azure DevOps"],
  [".NET Core", "ASP.NET MVC", "jQuery", "Docker", "SQL Server"],
  ["Node.js", "Express.js", "React", "PL/SQL", "Oracle", "PWA"],
  ["PHP", "AngularJS", "Ionic", "Android (Java)", "Delphi", "SQL"],
];

export const architectureIcons = [
  "network",
  "layers",
  "workflow",
  "activity",
  "cloud",
  "brain",
] as const;

export const highlightIcons = [
  "server",
  "boxes",
  "zap",
  "shield",
  "sparkles",
  "bot",
] as const;

export const techStack = {
  backend: ["C#", ".NET Core", ".NET Framework", "ASP.NET", "ASP.NET MVC", "Node.js"],
  frontend: ["React", "Angular", "JavaScript", "jQuery", "HTML", "CSS", "Bootstrap"],
  cloud: ["Azure DevOps", "AWS", "Docker", "Git", "GitFlow", "CI/CD"],
  messaging: ["RabbitMQ", "Kafka", "MassTransit"],
  databases: ["SQL Server", "PostgreSQL", "MongoDB", "DynamoDB", "Redis", "Oracle"],
  ai: [
    "Cursor",
    "Kiro",
    "Claude",
    "Codex",
    "GitHub Copilot",
    "AI Agents",
    "MCP",
    "RAG",
    "LLM Workflows",
    "Prompt Engineering",
  ],
};

export const navHrefs = [
  { key: "about" as const, href: "#about" },
  { key: "experience" as const, href: "#experience" },
  { key: "expertise" as const, href: "#expertise" },
  { key: "techStack" as const, href: "#tech-stack" },
  { key: "highlights" as const, href: "#highlights" },
  { key: "contact" as const, href: "#contact" },
];

export const heroTechBadges = [".NET", "C#", "Microsserviços", "IA Generativa", "AI Agents"];
