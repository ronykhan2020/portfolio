import { Project, Skill, WorkMilestone } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "nexlearn",
    title: "NexLearn LMS Portal",
    description: "An intuitive learning dashboard with interactive course builders, student metrics, and dark-theme controls.",
    longDescription: "NexLearn was designed to address latency and layout alignment issues in traditional educational portals. Leveraging Next.js dynamic routing and React state management, this system features modular course creation interfaces, real-time visual progress monitoring, custom-styled SVG performance dials, and responsive canvas layouts. Styled from scratch using Tailwind CSS, it offers a seamless UX/UI across mobile and desktop devices.",
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Git/GitHub"],
    category: "Full-Stack Web Dev",
    githubUrl: "https://github.com/rony-dhaka/nexlearn-portal",
    imageSrc: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600&h=380"
  },
  {
    id: "swiftgit",
    title: "SwiftGit Repository Analytics",
    description: "A fast, client-side GitHub profile and repo visualizer utilizing GitHub REST APIs and optimized responsive grids.",
    longDescription: "SwiftGit aggregates open-source statistics for developer optimization. This tool connects directly to the GitHub API, serving repository sizes, languages breakdown, commit counts, and issue states in a clean card-based responsive deck. It employs React hooks (useEffect, useMemo) to filter and sort voluminous results interactively with zero delay. Fully configured for fluid mobile usage using Tailwind breakpoints.",
    technologies: ["React.js", "Tailwind CSS", "GitHub API", "JSON/REST"],
    category: "Frontend API Tool",
    githubUrl: "https://github.com/rony-dhaka/swiftgit-analytics",
    imageSrc: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&q=80&w=600&h=380"
  },
  {
    id: "pyautomate",
    title: "PyAutomate Schedulers",
    description: "A workflow automation center displaying background Python task outputs and file processing state via custom React logs.",
    longDescription: "PyAutomate joins React client accessibility with Python workflow versatility. Designed as a lightweight management page, users can trigger and configure Python scripts (built for spreadsheet cleanups and automated JSON data formatting). The application captures script stdout logs, parsing warning signs dynamically, and streams them into a simulated high-contrast micro-terminal component in the React UI.",
    technologies: ["React.js", "Python (Basic)", "Tailwind CSS", "HTML5/CSS3"],
    category: "System Automation",
    githubUrl: "https://github.com/rony-dhaka/pyautomate-workflows",
    imageSrc: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600&h=380"
  }
];

export const SKILLS: Skill[] = [
  {
    name: "Next.js",
    category: "frontend",
    experienceYears: 2,
    proficiency: 85,
    details: ["Server-Side Rendering (SSR)", "App Router Structure", "Dynamic Routing", "API Route handlers", "Optimized Image Assets"]
  },
  {
    name: "React.js",
    category: "frontend",
    experienceYears: 2,
    proficiency: 90,
    details: ["Custom & Built-in Hooks", "Context API State Engine", "Virtual DOM Performance", "Modular UI Components", "Strict Async Updates"]
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    experienceYears: 2,
    proficiency: 95,
    details: ["Responsive Grid/Flex Prefixes", "Custom Config Extensions", "Fluid Typography & Layouts", "Zero CSS Bloat Delivery", "State Hover Micro-Transitions"]
  },
  {
    name: "Git & GitHub",
    category: "tool",
    experienceYears: 2,
    proficiency: 85,
    details: ["Branching & Conflict Resolution", "Collaborative Pull Requests", "Git Commit Best Practices", "GitHub Pages & Hooks", "Releasing Software Tagging"]
  },
  {
    name: "HTML5 & CSS3",
    category: "frontend",
    experienceYears: 2,
    proficiency: 95,
    details: ["Semantic Layout Structure", "Modern Flexbox & Grid Systems", "Custom Native Animations", "High-Contrast Safe Colors", "Cross-Browser Stylesheet Resets"]
  },
  {
    name: "Basic Python",
    category: "backend",
    experienceYears: 1,
    proficiency: 65,
    details: ["String & File Parsing", "Background Script Schedulers", "Algorithmic Problem Solving", "JSON formatting flows", "Automation scripts"]
  }
];

export const WORK_HISTORY: WorkMilestone[] = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-Employed (Remote Teams)",
    period: "2024 - Present",
    location: "Dhaka, Bangladesh",
    description: [
      "Crafting and delivering highly scalable single-page web applications for global remote clients using Next.js and Tailwind CSS.",
      "Developing component architectures from visual Figma drafts with high responsive alignment standards.",
      "Maintaining clean and version-controlled GitHub repositories with pristine branching, reviewing changes daily.",
      "Writing background automation scripts in basic Python to batch-rename client assets and format JSON metadata feeds successfully."
    ],
    skillsTested: ["Next.js", "React.js", "Tailwind CSS", "Git/GitHub", "Python"]
  },
  {
    role: "Frontend Developer Trainee",
    company: "TechHub Dhaka Labs",
    period: "2023 - 2024",
    location: "Dhaka, Bangladesh",
    description: [
      "Translated mobile and desktop static designs into semantic HTML5 and responsive fluid CSS configurations.",
      "Integrated React client states with secure server-side REST API handlers cleanly.",
      "Practiced agile review methods, writing over 100+ clean pull requests on GitHub.",
      "Optimized load times and page speed indexes, climbing Lighthouse scores past 95 on React client builds."
    ],
    skillsTested: ["React.js", "HTML5/CSS3", "Tailwind CSS", "GitHub"]
  }
];

export const CHAT_SUGGESTIONS = [
  "What is Mehedi's stack experience?",
  "Tell me about NexLearn project details.",
  "What simple automation does he solve with Python?",
  "Is Mehedi open to remote or overseas positions?",
];
