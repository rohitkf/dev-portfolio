import { site } from "@/lib/site"

export type JourneyEntry = {
  period: string
  org: string
  role: string
  place: string
  /** One line on what the time there amounted to. */
  note?: string
  kind: "Education" | "Work" | "Next"
}

const history: JourneyEntry[] = [
  {
    period: "2019",
    org: "SCMS School of Engineering & Technology",
    role: "B.Tech, Computer Science & Engineering",
    place: "Kerala, IN",
    note: "Built Droopy, a deep-learning driver fatigue detector, and published it as an IEEE paper.",
    kind: "Education",
  },
  {
    period: "2019 – 2021",
    org: "Wipro",
    role: "Project Engineer",
    place: "Chennai, IN",
    note: "Backend APIs in Java and Spring Boot, and the technical contact between the client and a five-person team. Best Individual Contributor award.",
    kind: "Work",
  },
  {
    period: "2021 – 2022",
    org: "Chargebee",
    role: "Frontend Engineer",
    place: "Chennai, IN",
    note: "Moved the website to Nuxt, which made it 36% faster, and built the testing setup that cut bugs by 18%.",
    kind: "Work",
  },
  {
    period: "2024",
    org: "University of Greenwich",
    role: "MSc Data Science",
    place: "London, UK",
    note: "Built Summify, which summarises product reviews with RoBERTa and PEGASUS.",
    kind: "Education",
  },
  {
    period: "2024 – 2026",
    org: "Jaja Finance",
    role: "AI Engineer",
    place: "London, UK",
    note: "Agents for AIRI, an FCA-regulated banking chatbot, on Bedrock and LangGraph: 14% more accurate answers, 28% more issues resolved in real time, 42% lower running cost.",
    kind: "Work",
  },
  {
    period: "2026 – now",
    org: "SThree",
    role: "AI Engineer",
    place: "London, UK",
    note: "Building an agentic recruitment platform from scratch on Azure, with multi-agent orchestration to match candidates to roles.",
    kind: "Work",
  },
]

export const journey: JourneyEntry[] = site.openToWork
  ? [
      ...history,
      {
        period: "Next",
        org: "Your team?",
        role: "AI Engineer",
        place: "",
        kind: "Next",
      },
    ]
  : history

export const recognition = [
  "IEEE paper: A Novel and Efficient Real Time Driver Fatigue and Yawn Detection-Alert System",
  "Best Individual Contributor, Wipro",
  "IBM AI Engineering Professional",
  "Microsoft Azure Fundamentals (AZ-900)",
]

export type Skill = {
  name: string
  /** File name in /public/tech, when there is a logo for it. */
  icon?: string
}

export type SkillCluster = {
  id: string
  label: string
  color: string
  skills: Skill[]
}

/**
 * Four groups, in the same order and colours as the four clusters the point
 * cloud forms behind this section (see uColorA–D in the scene).
 */
export const skillClusters: SkillCluster[] = [
  {
    id: "genai",
    label: "Generative AI & agents",
    color: "var(--color-uv)",
    skills: [
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "Bedrock Agents" },
      { name: "Azure OpenAI" },
      { name: "Microsoft Agent Framework" },
      { name: "Semantic Kernel" },
      { name: "Hugging Face" },
      { name: "Langfuse" },
    ],
  },
  {
    id: "ml",
    label: "Machine learning & data",
    color: "var(--color-ember)",
    skills: [
      { name: "Python", icon: "python" },
      { name: "PyTorch", icon: "pytorch" },
      { name: "TensorFlow", icon: "tensorflow" },
      { name: "Keras", icon: "keras" },
      { name: "scikit-learn", icon: "scikit-learn" },
      { name: "pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "SQL", icon: "sql" },
      { name: "Matplotlib", icon: "matplotlib" },
      { name: "seaborn", icon: "seaborn" },
      { name: "Plotly" },
      { name: "Tableau", icon: "tableau" },
    ],
  },
  {
    id: "web",
    label: "Web & APIs",
    color: "var(--color-rose)",
    skills: [
      { name: "TypeScript" },
      { name: "React", icon: "reactjs" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Vue", icon: "vue" },
      { name: "Nuxt", icon: "nuxtjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "Java", icon: "java" },
      { name: "Spring Boot", icon: "spring" },
      { name: "GraphQL" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & MLOps",
    color: "var(--color-bone)",
    skills: [
      { name: "AWS SageMaker" },
      { name: "AWS" },
      { name: "Azure AI Foundry" },
      { name: "Docker", icon: "docker" },
      { name: "Terraform" },
      { name: "GitHub Actions" },
      { name: "Jenkins" },
      { name: "MongoDB", icon: "mongo-db" },
      { name: "DynamoDB" },
    ],
  },
]
