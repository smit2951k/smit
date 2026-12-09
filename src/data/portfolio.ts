// ─── Personal Info ──────────────────────────────────────────────────────────
export const personal = {
  name: "Chauhan Smit",
  firstName: "Chauhan",
  lastName: "Smit",
  nameDisplay: ["CHA", "UHAN", "SMIT"],
  profession: "Full Stack Developer",
  email: "Smit81447@gmail.com",
  linkedin: "https://www.linkedin.com/in/smit-chauhan-812929428/",
  github: "https://github.com/smit2951k",
  portfolio: "https://smit-khaki.vercel.app",
  available: true,
  availableText: "Available for Opportunities",
  year: "2025",
  heroIntro:
    "Building digital experiences that look different, work beautifully, and solve real problems.",
  about:
    "I'm a software developer focused on building modern web applications and digital experiences. I work with frontend technologies, backend systems, databases and deployment platforms to turn ideas into functional products.",
};

// ─── Skills / Technologies ───────────────────────────────────────────────────
export const technologies = {
  frontend: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  backend: ["Node.js", "Python", "Java", "C"],
  database: ["SQL", "PostgreSQL", "MongoDB"],
  tools: ["Git", "Docker", "VS Code", "Figma"],
  deployment: ["Vercel", "Railway", "Supabase", "GitHub Actions"],
};

export const allSkills = [
  "HTML", "CSS", "JavaScript", "Python", "Java", "C",
  "React", "Next.js", "Node.js", "SQL", "Git", "Docker",
];

// ─── Projects ────────────────────────────────────────────────────────────────
export const projects = [
  {
    slug: "multithreat",
    number: "01",
    name: "Multi-Threat",
    category: "Security / Web App",
    year: "2024",
    description:
      "A privacy-first threat intelligence platform. Scan emails, websites and QR codes entirely in the browser — no server uploads, no data retention.",
    brief:
      "Security tool that lets users analyze digital threats without compromising their own data.",
    problem:
      "Existing threat tools require uploading sensitive content to remote servers, creating privacy risks.",
    solution:
      "Built a fully browser-local analysis engine using JavaScript APIs so all processing happens on-device.",
    stack: ["JavaScript", "React", "Vite", "Tailwind CSS", "Web APIs"],
    features: [
      "Email phishing analysis",
      "Website reputation checker",
      "QR code scanner & decoder",
      "Completely browser-local — no data leaves your device",
      "Offline capable",
    ],
    url: "https://multi-threat.vercel.app",
    github: "https://github.com/smit2951k",
    color: "#D9FF43",
    featured: true,
  },
  {
    slug: "portfolio",
    number: "02",
    name: "Developer Portfolio",
    category: "Web Design / Development",
    year: "2025",
    description:
      "A premium, immersive editorial-style personal portfolio built with Next.js, GSAP animations, and Lenis smooth scrolling.",
    brief:
      "Create a visual identity and digital home that communicates craft and technical ability.",
    problem:
      "Generic portfolio templates fail to communicate individual personality and design sensibility.",
    solution:
      "Designed from scratch with an editorial chapter system, custom animations and a distinctive dark aesthetic.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion"],
    features: [
      "8-chapter scroll experience",
      "GSAP scroll-triggered animations",
      "Custom cursor interaction",
      "Infinite marquee system",
      "Horizontally draggable galleries",
    ],
    url: "https://smit-khaki.vercel.app",
    github: "https://github.com/smit2951k",
    color: "#8B6DFF",
    featured: false,
  },
  {
    slug: "smartcafe",
    number: "03",
    name: "SmartCafe",
    category: "Management App / Full Stack",
    year: "2024",
    description:
      "A smart café management application handling orders, inventory, staff and customer analytics in one unified dashboard.",
    brief:
      "Modernise café operations with a digital order and inventory management system.",
    problem:
      "Small café owners rely on paper-based systems, causing order errors and poor inventory tracking.",
    solution:
      "Full-stack web app with real-time order management, inventory alerts and sales reporting.",
    stack: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Supabase"],
    features: [
      "Real-time order management",
      "Inventory tracking & low-stock alerts",
      "Staff role management",
      "Sales analytics dashboard",
      "Mobile-responsive POS interface",
    ],
    url: "#",
    github: "https://github.com/smit2951k",
    color: "#FF6B35",
    featured: false,
  },
];

// ─── Marquee Texts ────────────────────────────────────────────────────────────
export const marqueeTexts = {
  hero: ["DEVELOPER", "ENGINEER", "CREATOR", "FULL STACK", "BUILDER"],
  projects: ["SELECTED PROJECTS", "CASE STUDIES", "WORK SHOWCASE"],
  tech: ["FRONTEND", "BACKEND", "DATABASE", "DEVOPS", "OPEN SOURCE"],
  available: ["AVAILABLE FOR OPPORTUNITIES", "OPEN TO WORK", "LET'S BUILD SOMETHING GREAT"],
  general: ["FULL STACK DEVELOPMENT", "BUILDING DIGITAL EXPERIENCES", "REACT", "NEXT.JS", "NODE.JS"],
};

// ─── Chapter Navigation ───────────────────────────────────────────────────────
export const chapters = [
  { id: "intro", number: "01", label: "INTRO", title: "HELLO" },
  { id: "projects", number: "02", label: "PROJECTS", title: "SELECTED WORK" },
  { id: "case-studies", number: "03", label: "CASE STUDIES", title: "DEEP DIVES" },
  { id: "web-development", number: "04", label: "WEB DEVELOPMENT", title: "BUILDS" },
  { id: "technologies", number: "05", label: "TECHNOLOGIES", title: "STACK" },
  { id: "featured", number: "06", label: "FEATURED PROJECT", title: "SPOTLIGHT" },
  { id: "playground", number: "07", label: "PLAYGROUND", title: "EXPERIMENTS" },
  { id: "contact", number: "08", label: "CONTACT", title: "LET'S TALK" },
];

