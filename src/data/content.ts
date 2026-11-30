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
    location: "Pune, Maharashtra",
    tagline: "Computer Engineering student · seeking a software engineering internship",
    intro:
      "I’m a Computer Engineering student skilled in Python, FastAPI, and React, with hands-on experience building RAG/LLM applications and explainable machine-learning systems for cybersecurity. I’m seeking a software engineering internship and have solved 1,000+ DSA problems through consistent practice.",
    about:
      "I’m pursuing a B.Tech in Computer Engineering at MKSSS’s Cummins College of Engineering for Women, Pune, with an expected graduation in May 2028 and a CGPA of 8.83/10. I enjoy building practical software across AI, cybersecurity, full-stack development, and systems programming, while contributing to student technology communities.",
  },
  social: {
    github: "https://github.com/ruchawa-ctrl",
    linkedin: "https://www.linkedin.com/in/rucha-walvekar-8b3b07271/",
    email: "ruchawalvekar@gmail.com",
    resumeUrl: "/Rucha-Walvekar-Resume.pdf",
  },
  roles: [
    {
      id: "csi-ccew",
      title: "Core Technical Team Member",
      organization: "CSI CCEW",
      description:
        "Built Git workflows and CI/CD pipelines to automate builds, tests, and deployments.",
      period: "Dec 2025 – Present",
    },
    {
      id: "gdgsoc-cummins",
      title: "Content Lead",
      organization: "GDGSoC Cummins",
      description:
        "Researched emerging technologies and led a team publishing technical articles reaching 1,000+ students.",
      period: "Oct 2025 – Present",
    },
    {
      id: "microsoft-learn-student-chapter",
      title: "Documentation Head",
      organization: "Microsoft Learn Student Chapter, CCEW",
      description:
        "Led documentation for events and workshops, producing guides for more than 100 participants.",
      period: "Aug 2025 – Present",
    },
    {
      id: "team-aaveg-robocon",
      title: "Coding Team Member",
      organization: "Team Aaveg Robocon Cummins",
      description:
        "Contributed to the coding domain alongside robotics and mechanical team members.",
      period: "Jan 2025 – Jan 2026",
    },
  ],
  projects: [
    {
      id: "cyberguard-xai-nids",
      title: "CyberGuard XAI-NIDS",
      description: [
        "Built an explainable network intrusion detection system that classifies traffic into seven classes, improving Random Forest accuracy from 93.5% to 94.5% through tuning.",
        "Added feature attributions, counterfactual robustness testing, and a Gemini-powered SOC copilot with a FastAPI dashboard deployed on Render; authored an IEEE-format research paper.",
      ],
      tags: ["Python", "Scikit-learn", "Random Forest", "FastAPI", "Gemini API", "CIC-IDS2017"],
      github: "https://github.com/dhanshreeg03/Network-Anomaly-Detection",
      live: "",
    },
    {
      id: "ai-knowledge-assistant",
      title: "AI Knowledge Assistant (RAG)",
      description: [
        "Built a RAG platform for PDF, CSV, and TXT documents, with cited answers using OpenAI or local Ollama models.",
        "Tested with 57 documents; implemented overlapping token chunks, ChromaDB retrieval, and per-answer source panels.",
      ],
      tags: ["React", "FastAPI", "ChromaDB", "OpenAI API", "Ollama", "RAG"],
      github: "https://github.com/ruchawa-ctrl/AI-Knowledge-Assistant",
      live: "",
    },
    {
      id: "customised-virtual-file-system",
      title: "Customized Virtual File System (Linux FX)",
      description: [
        "Implemented four core kernel structures in 1,052 lines of C, using Linux system calls and OS internals.",
        "Supports 18 file operations across three simultaneously open files.",
      ],
      tags: ["C", "Linux System Calls", "Operating Systems"],
      github: "https://github.com/ruchawa-ctrl/CustomisedVirtualFileSystem",
      live: "",
    },
    {
      id: "e-voting-system",
      title: "E-Voting System — ECI Voter Helpline Portal",
      description: [
        "Built Java and Node.js/Express REST endpoints with JWT authentication and tested workflows against 2,000+ voter records.",
        "Designed a normalized MongoDB schema that prevents duplicate registrations with uniqueness enforcement.",
      ],
      tags: ["Java", "Node.js", "Express", "MongoDB", "JWT", "REST APIs"],
      github: "https://github.com/ruchawa-ctrl/E-Voting-System",
      live: "",
    },
    {
      id: "autonomous-line-follower-robot",
      title: "Autonomous Line-Follower Robot",
      description: [
        "Engineered an Arduino line-following robot with an IR sensor array and Embedded C PID control for real-time navigation.",
        "Represented Cummins College at IIT Bombay’s national tech fest, placing in the top five among 25 engineering institutions.",
      ],
      tags: ["Arduino", "Embedded C", "PID Control", "IR Sensors"],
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
      items: ["LLMs", "Generative AI", "RAG pipelines", "ChromaDB", "OpenAI API", "OpenCV", "TensorFlow", "PyTorch", "Prompt engineering"],
    },
    {
      id: "data-systems",
      category: "Data & systems",
      items: ["MySQL", "MongoDB", "PostgreSQL", "Oracle SQL", "Redis", "Linux"],
    },
    {
      id: "tools",
      category: "Developer tools",
      items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Apache Tomcat", "Postman", "Docker"],
    },
    {
      id: "computer-science",
      category: "Core computer science",
      items: ["DSA (1,000+ problems)", "Operating Systems", "System Programming", "DBMS", "OOP", "Linux OS Internals", "SDLC", "Multithreading"],
    },
  ],
  education: {
    institution: "MKSSS's Cummins College of Engineering for Women",
    degree: "B.Tech in Computer Engineering",
    graduation: "May 2028",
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
