export const profile = {
  name: "MANISH",
  badge: "OPEN TO FULL STACK DEVELOPMENT OPPORTUNITIES",
  role: "FULL STACK DEVELOPER",
  headline: "FULL STACK DEVELOPER",
  secondaryStack: "React.js • Node.js • Express.js • MongoDB",
  supportingText: "Building responsive interfaces, scalable backend services, and complete end-to-end web applications.",
  secondaryCapability: "DevOps & Cloud",
  location: "Bengaluru, Karnataka",
  bioHeadline: "Full Stack Developer with hands-on experience building responsive web applications using React.js, JavaScript, Node.js, Express.js, and MongoDB.",
  bioDescription: "Experienced in REST APIs, authentication, CRUD operations, API integration, database-driven applications, and responsive user interfaces.",
  aboutParagraphs: [
    "Full Stack Developer focused on building modern, responsive, and database-driven web applications. I work across the application stack — from designing React.js interfaces and integrating APIs to developing Node.js/Express.js backend services and managing MongoDB data.",
    "My development experience includes authentication, CRUD operations, REST APIs, API integration, reusable UI components, responsive design, debugging, testing, and performance optimization.",
    "I also have practical exposure to Docker, GitHub Actions, CI/CD, Linux, and Microsoft Azure, allowing me to understand application deployment and development workflows beyond the codebase."
  ]
};

export const links = {
  github: "https://github.com/manishvenki07",
  linkedin: "https://linkedin.com/in/manish-v",
  email: "mailto:manishvenki07@gmail.com",
  rawEmail: "manishvenki07@gmail.com",
  phone: "+91 6361798848",
  location: "Bengaluru, Karnataka",
  resume: "/Manish-Resume.pdf"
};

export const architectureFlow = [
  { step: "01", label: "USER", detail: "Client Browser & Mobile UI", icon: "User" },
  { step: "02", label: "REACT.JS", detail: "Component Architecture & State", icon: "Layout" },
  { step: "03", label: "REST API", detail: "HTTP/JSON & WebSocket Transport", icon: "ArrowLeftRight" },
  { step: "04", label: "NODE.JS / EXPRESS.JS", detail: "Business Logic & Middleware", icon: "Server" },
  { step: "05", label: "MONGODB", detail: "Document Data & Schema Design", icon: "Database" },
  { step: "06", label: "DOCKER", detail: "Containerized Runtime Isolation", icon: "Box" },
  { step: "07", label: "CI/CD", detail: "Automated Build & Test Pipeline", icon: "GitBranch" },
  { step: "08", label: "AZURE", detail: "Cloud Infrastructure Deployment", icon: "Cloud" }
];

export const howIBuild = [
  {
    id: "01",
    title: "FRONTEND",
    accent: "blue",
    featured: true,
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
    description: "Building responsive, reusable, and user-focused interfaces with modern frontend technologies."
  },
  {
    id: "02",
    title: "BACKEND",
    accent: "blue",
    featured: true,
    tech: ["Node.js", "Express.js", "Flask", "REST APIs", "Authentication", "CRUD Operations"],
    description: "Developing backend services and APIs that power complete application workflows."
  },
  {
    id: "03",
    title: "DATABASE",
    accent: "blue",
    featured: true,
    tech: ["MongoDB", "MongoDB Atlas", "SQL Server", "Firebase Realtime Database"],
    description: "Designing and integrating data-driven applications with structured database workflows."
  },
  {
    id: "04",
    title: "DEVELOPMENT WORKFLOW",
    accent: "slate",
    featured: false,
    tech: ["Git", "GitHub", "Docker", "GitHub Actions", "CI/CD", "Azure"],
    description: "Managing source code, containerization, deployment workflows, and application delivery."
  }
];

export const skills = {
  Frontend: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Angular"],
  Backend: ["Node.js", "Express.js", "Flask", "REST APIs", "Authentication (JWT)", "CRUD Operations", "WebSockets"],
  Databases: ["MongoDB", "MongoDB Atlas", "SQL Server", "Firebase Realtime DB", "InfluxDB"],
  Languages: ["JavaScript", "Python", "TypeScript", "C", "C++", "SQL"],
  "DevOps & Cloud": ["Docker", "Docker Compose", "Git", "GitHub Actions", "CI/CD", "Azure", "Nginx", "Linux"],
  Tools: ["Postman", "VS Code", "Vite", "npm/yarn", "Webpack", "Prettier", "ESLint"]
};

export const projects = [
  {
    id: "devflow",
    number: "01",
    title: "DevFlow",
    subtitle: "FULL STACK DEVELOPMENT PLATFORM",
    category: "FULL STACK DEVELOPMENT",
    featured: true,
    badge: "PRIMARY FEATURED PROJECT",
    description: "End-to-end full-stack web application built with React.js, Node.js, Express.js, and MongoDB.",
    highlights: [
      "Developed a React.js frontend with responsive and reusable UI components.",
      "Built Node.js and Express.js backend services and REST API workflows.",
      "Integrated MongoDB for CRUD operations and structured application data.",
      "Implemented authentication and complete frontend-to-backend application workflows.",
      "Containerized the application using Docker and managed development workflows with Git/GitHub."
    ],
    stack: ["React.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "Docker", "Git"],
    github: "https://github.com/manishvenki/DevFlowProject-",
    live: "https://devflow-demo.vercel.app",
    architectureSummary: "Client (React.js) → Express REST API → MongoDB Atlas data persistence, containerized in Docker containers."
  },
  {
    id: "infrapilot",
    number: "02",
    title: "InfraPilot",
    subtitle: "DEVOPS AUTOMATION PLATFORM",
    category: "FULL STACK + DEVOPS",
    featured: false,
    badge: "FULL STACK + DEVOPS",
    description: "Full-stack DevOps automation platform combining application management, deployment, infrastructure, and monitoring workflows.",
    highlights: [
      "Developed a full-stack application for managing deployment and infrastructure workflows.",
      "Built application services using React.js and Node.js.",
      "Containerized services with Docker and Docker Compose.",
      "Implemented Nginx reverse proxy and service routing.",
      "Integrated Jenkins, Terraform, Kubernetes, Prometheus, and Grafana."
    ],
    stack: ["React.js", "Node.js", "Docker", "Docker Compose", "Nginx", "Jenkins", "Kubernetes", "Terraform", "Prometheus", "Grafana"],
    github: "https://github.com/manishvenki/InfraPilot_Project",
    live: null,
    architectureSummary: "React frontend dashboard interacting with Node.js automation engine, Nginx proxy, and Docker Compose services."
  },
  {
    id: "darktrace-replica",
    number: "03",
    title: "Intelligent DarkTrace Replica",
    subtitle: "AI-DRIVEN SOC & ADAPTIVE HONEYPOT PLATFORM",
    category: "FULL STACK + REAL-TIME + AI",
    featured: false,
    badge: "FULL STACK + REAL-TIME + AI",
    description: "Interactive full-stack security platform combining a React.js dashboard, backend APIs, real-time WebSocket communication, telemetry storage, and AI-driven analysis.",
    highlights: [
      "Developed the React.js SOC dashboard for monitoring threats and system activity.",
      "Integrated backend APIs for security event processing.",
      "Implemented real-time communication using WebSockets.",
      "Integrated MongoDB and InfluxDB for application and telemetry data.",
      "Containerized application services using Docker.",
      "Integrated PyTorch-based reinforcement learning components."
    ],
    stack: ["React.js", "FastAPI", "WebSockets", "MongoDB", "InfluxDB", "PyTorch", "Docker"],
    github: "https://github.com/manishvenki/Intelligent-_DarkTrace_Replica",
    live: null,
    architectureSummary: "React SOC Dashboard ← WebSockets → FastAPI Backend Server → InfluxDB Telemetry & MongoDB Data Storage."
  }
];

export const experience = [
  {
    role: "Cybersecurity Intern",
    company: "Cynux Era LLP",
    location: "Bengaluru, Karnataka",
    period: "March – June 2026",
    type: "Internship",
    description: "Conducted security analysis, monitoring, and testing across infrastructure and applications.",
    bulletPoints: [
      "Executed vulnerability assessments and risk identification procedures across active systems.",
      "Performed real-time security monitoring and incident analysis to detect anomalies.",
      "Assisted in security testing, mitigation strategies, and incident response documentation.",
      "Collaborated with cross-functional technical teams to enforce security best practices."
    ],
    tags: ["Vulnerability Assessment", "Security Monitoring", "Incident Analysis", "Risk Identification", "Mitigation"]
  },
  {
    role: "Frontend Intern",
    company: "Software Development Cell — KJU",
    location: "Bengaluru, Karnataka",
    period: "June – July 2025",
    type: "Internship",
    description: "Engineered web application frontend components and integrated backend REST APIs.",
    bulletPoints: [
      "Developed responsive, user-friendly UI layouts using Angular and Tailwind CSS.",
      "Constructed modular, reusable UI components for scalable application architecture.",
      "Integrated backend REST APIs for seamless data handling and dynamic user interactions.",
      "Participated in backend developer collaboration, code reviews, and deployment/build processes."
    ],
    tags: ["Angular", "Tailwind CSS", "Reusable Components", "API Integration", "Data Handling", "Build Processes"]
  }
];

export const education = [
  {
    degree: "M.Sc. Computer Science",
    institution: "Kristu Jayanti (Deemed to be University)",
    location: "Bengaluru, Karnataka",
    period: "2024 – 2026",
    details: "Focusing on Advanced Software Engineering, Full Stack Web Architectures, Cloud Platforms, and Distributed Systems."
  },
  {
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "Kristu Jayanti College, Autonomous",
    location: "Bengaluru, Karnataka",
    period: "2021 – 2024",
    details: "Comprehensive foundation in Data Structures, Database Systems, Web Technologies, Object-Oriented Programming, and Networking."
  }
];

export const certifications = [
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    category: "Cloud",
    icon: "Cloud"
  },
  {
    title: "Azure AI-900",
    issuer: "Microsoft Azure",
    category: "Cloud & AI",
    icon: "Cpu"
  },
  {
    title: "OCI Foundations Associate",
    issuer: "Oracle Cloud Infrastructure",
    category: "Cloud",
    icon: "Server"
  },
  {
    title: "Cisco Introduction to Cloud Computing",
    issuer: "Cisco Networking Academy",
    category: "Networking & Cloud",
    icon: "Globe"
  },
  {
    title: "Anthropic's Claude 101",
    issuer: "Anthropic",
    category: "AI Technologies",
    icon: "Zap"
  }
];
