export interface Profile {
  name: string;
  shortName: string;
  age: number;
  location: string;
  tagline: string;
  intro: string;
  about: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  resumeUrl: string;
}

export interface Role {
  id: string;
  title: string;
  organization: string;
  description: string;
  period: string;
}

export interface Project {
  id: string;
  title: string;
  description: string[];
  tags: string[];
  github: string;
  live: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface Education {
  institution: string;
  degree: string;
  graduation: string;
  cgpa: string;
  location: string;
}

export interface Brand {
  name: string;
  tagline: string;
  description: string;
  topics: string[];
}

export interface Theme {
  accent: string;
  accentSoft: string;
  displayFont: string;
  bodyFont: string;
}

export interface PortfolioContent {
  profile: Profile;
  social: SocialLinks;
  roles: Role[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education;
  brand: Brand;
  theme: Theme;
}

export const portfolioContent: PortfolioContent = {
  profile: {
    name: "Rucha Raghav Walvekar",
    shortName: "Rucha",
    age: 20,
    location: "India",
    tagline: "Computer Engineering student · thoughtful builder · curious creator",
    intro:
      "I’m a Computer Engineering student who loves turning curious questions into useful software. I build across AI, full-stack apps, and community storytelling—with care for both how things work and how they feel.",
    about:
      "I’m pursuing a B.Tech in Computer Engineering at MKSSS’s Cummins College of Engineering for Women in Pune. Alongside coursework, I contribute to student communities through documentation, technology, and content. I’m interested in making complex ideas approachable and building practical tools that people enjoy using.",
  },
  social: {
    github: "https://github.com/ruchawa-ctrl",
    linkedin: "https://www.linkedin.com/in/rucha-walvekar-8b3b07271/",
    email: "ruchawalvekar@gmail.com",
    resumeUrl: "",
  },
  roles: [
    {
      id: "startup-innovation",
      title: "Documentation Specialist",
      organization: "Startup & Innovation Cell",
      description:
        "Making ideas and initiatives easier to understand through clear, thoughtful documentation.",
      period: "Campus community",
    },
    {
      id: "csi-ccew",
      title: "Technical Team Member",
      organization: "CSI CCEW",
      description:
        "Contributing technical curiosity and hands-on support to the student computing community.",
      period: "Campus community",
    },
    {
      id: "gdg-cummins",
      title: "Content Specialist",
      organization: "GDG Cummins",
      description:
        "Creating approachable content around technology, learning, and developer community.",
      period: "Campus community",
    },
  ],
  projects: [
    {
      id: "ai-knowledge-assistant",
      title: "AI Knowledge Assistant",
      description: [
        "A RAG-powered app for asking questions about documents and getting useful, context-aware answers.",
        "Built with a React interface, FastAPI services, and ChromaDB for retrieval.",
      ],
      tags: ["React", "FastAPI", "ChromaDB", "RAG"],
      github: "",
      live: "",
    },
    {
      id: "cyberguard-xai-nids",
      title: "CyberGuard XAI-NIDS",
      description: [
        "A network intrusion detection project combining Random Forest classification with explainable AI.",
        "Includes a Gemini-powered SOC copilot served through FastAPI for additional investigation support.",
      ],
      tags: ["Random Forest", "Explainable AI", "Gemini", "FastAPI"],
      github: "",
      live: "",
    },
    {
      id: "e-voting-system",
      title: "E-Voting-System",
      description: [
        "A full-stack voter portal that brings voter-facing workflows together in one application.",
        "Combines Java, Node.js/Express, MongoDB, and a responsive HTML, CSS, and JavaScript interface.",
      ],
      tags: ["Java", "Node.js", "Express", "MongoDB", "HTML/CSS/JS"],
      github: "",
      live: "",
    },
    {
      id: "hackathon-registration-db",
      title: "HackathonRegistrationDB",
      description: [
        "A desktop application for organizing and managing hackathon registration information.",
        "Built in Java with JavaFX to provide a focused graphical interface for registration tasks.",
      ],
      tags: ["Java", "JavaFX", "Desktop app"],
      github: "",
      live: "",
    },
    {
      id: "phishing-detection",
      title: "AI-powered Phishing Detection",
      description: [
        "A web app exploring how AI can help identify potentially deceptive phishing content.",
        "Created as a project for the Citi hackathon, with a web experience centered on detection.",
      ],
      tags: ["AI", "Web app", "Citi hackathon"],
      github: "",
      live: "",
    },
  ],
  skills: [
    {
      id: "languages",
      category: "Languages",
      items: ["Java", "C", "C++", "Python", "JavaScript"],
    },
    {
      id: "frameworks",
      category: "Frameworks & development",
      items: ["React", "FastAPI", "Spring Boot", "Node.js", "Express.js", "REST APIs"],
    },
    {
      id: "ai",
      category: "AI & machine learning",
      items: ["LLMs", "Generative AI", "RAG pipelines", "ChromaDB", "OpenAI API", "Prompt engineering"],
    },
    {
      id: "data-systems",
      category: "Data & systems",
      items: ["MySQL", "MongoDB", "PostgreSQL", "Oracle SQL", "Redis", "Linux"],
    },
    {
      id: "tools",
      category: "Tools & foundations",
      items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "DSA", "OS", "DBMS", "OOP"],
    },
  ],
  education: {
    institution: "MKSSS's Cummins College of Engineering for Women",
    degree: "B.Tech in Computer Engineering",
    graduation: "2028",
    cgpa: "8.83 / 10",
    location: "Pune, India",
  },
  brand: {
    name: "Bytes & Bliss",
    tagline: "CS student meets mindful productivity.",
    description:
      "A little corner for sharing the student experience: learning to code, building good habits, and finding a calmer rhythm in a busy tech life.",
    topics: ["Student life", "Mindful productivity", "Tech learning"],
  },
  theme: {
    accent: "#8ce0cb",
    accentSoft: "#c5f5e9",
    displayFont: '"Space Grotesk", sans-serif',
    bodyFont: '"DM Sans", sans-serif',
  },
};
