import {
  faReact,
  faAws,
  faNodeJs,
  faNode,
  faHtml5,
  faCss3Alt,
  faPython,
  faGit,
  faGithub,
  faDocker,
  faYarn,
  faNpm,
  faUbuntu,
  faJs,
  faFacebook,
  faTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

import { 
  faFileExcel,
  faPhone,
  faEnvelope,
  faDatabase,
  faCloud,
  faCode,
  faBrain,
  faCog,
  faServer,
  faLayerGroup,
  faRobot,
  faMicrochip,
  faChartLine,
  faCube,
  faBolt,
  faLock,
  faPlug,
  faWaveSquare,
  faCircleNodes,
  faDollarSign,
  faEye,
  faShield,
  faBoxesStacked,
  faGears,
  faComments,
  faCreditCard,
  faProjectDiagram,
  faPeopleGroup
} from "@fortawesome/free-solid-svg-icons";

export const NavLinks = [
  { href: "#about-me", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certificates" },
  { href: "#contribution", label: "Contributions" },
  { href: "#contact-me", label: "Contact" },
];

export const Skills = [
  // ===== FRONTEND DEVELOPMENT =====
  { src: faReact, text: "Next.js", category: "Frontend", level: "Advanced", priority: 1 },
  { src: faReact, text: "React.js", category: "Frontend", level: "Advanced", priority: 2 },
  { src: faJs, text: "TypeScript", category: "Frontend", level: "Advanced", priority: 3 },
  { src: faReact, text: "Redux", category: "Frontend", level: "Advanced", priority: 4 },
  { src: faHtml5, text: "HTML5", category: "Frontend", level: "Advanced", priority: 5 },
  { src: faCss3Alt, text: "CSS3", category: "Frontend", level: "Advanced", priority: 6 },
  { src: faCss3Alt, text: "Tailwind CSS", category: "Frontend", level: "Advanced", priority: 7 },
  { src: faCube, text: "Framer Motion", category: "Frontend", level: "Intermediate", priority: 8 },
  { src: faJs, text: "JavaScript", category: "Frontend", level: "Advanced", priority: 9 },
  { src: faComments, text: "Chat UIs", category: "Frontend", level: "Advanced", priority: 10 },
  
  // ===== BACKEND DEVELOPMENT =====
  { src: faNodeJs, text: "Node.js", category: "Backend", level: "Advanced", priority: 1 },
  { src: faNode, text: "Express.js", category: "Backend", level: "Advanced", priority: 2 },
  { src: faServer, text: "REST APIs", category: "Backend", level: "Advanced", priority: 3 },
  { src: faLayerGroup, text: "Microservices", category: "Backend", level: "Advanced", priority: 4 },
  { src: faCode, text: "API Development", category: "Backend", level: "Advanced", priority: 5 },
  { src: faBolt, text: "Serverless", category: "Backend", level: "Advanced", priority: 6 },
  { src: faWaveSquare, text: "WebSocket", category: "Backend", level: "Advanced", priority: 7 },
  { src: faPlug, text: "Webhooks", category: "Backend", level: "Advanced", priority: 8 },
  
  // ===== AI & MACHINE LEARNING =====
  { src: faBrain, text: "LLMs", category: "AI/ML", level: "Advanced", priority: 1 },
  { src: faRobot, text: "OpenAI", category: "AI/ML", level: "Advanced", priority: 2 },
  { src: faRobot, text: "Llama", category: "AI/ML", level: "Advanced", priority: 3 },
  { src: faDatabase, text: "RAG", category: "AI/ML", level: "Advanced", priority: 4 },
  { src: faBrain, text: "AI Agents", category: "AI/ML", level: "Advanced", priority: 5 },
  { src: faCode, text: "Whisper ASR", category: "AI/ML", level: "Advanced", priority: 6 },
  { src: faBrain, text: "ML", category: "AI/ML", level: "Intermediate", priority: 7 },
  { src: faPython, text: "Python", category: "AI/ML", level: "Advanced", priority: 8 },
  { src: faChartLine, text: "Data Analysis", category: "AI/ML", level: "Intermediate", priority: 9 },
  
  // ===== CLOUD & AWS =====
  { src: faAws, text: "AWS", category: "Cloud", level: "Advanced", priority: 1 },
  { src: faCloud, text: "AWS Lambda", category: "Cloud", level: "Advanced", priority: 2 },
  { src: faCloud, text: "AWS S3", category: "Cloud", level: "Advanced", priority: 3 },
  { src: faCloud, text: "AWS EC2", category: "Cloud", level: "Advanced", priority: 4 },
  { src: faEnvelope, text: "AWS SES", category: "Cloud", level: "Advanced", priority: 5 },
  { src: faCloud, text: "Vercel", category: "Cloud", level: "Intermediate", priority: 6 },
  
  // ===== DATABASES =====
  { src: faDatabase, text: "MongoDB", category: "Database", level: "Advanced", priority: 1 },
  { src: faDatabase, text: "PostgreSQL", category: "Database", level: "Advanced", priority: 2 },
  { src: faDatabase, text: "Redis", category: "Database", level: "Advanced", priority: 3 },
  { src: faDatabase, text: "Mongoose", category: "Database", level: "Advanced", priority: 4 },
  { src: faCode, text: "Schema Design", category: "Database", level: "Advanced", priority: 5 },
  
  // ===== DEVOPS & TOOLS =====
  { src: faDocker, text: "Docker", category: "DevOps", level: "Advanced", priority: 1 },
  { src: faGit, text: "Git", category: "DevOps", level: "Advanced", priority: 2 },
  { src: faGithub, text: "GitHub", category: "DevOps", level: "Advanced", priority: 3 },
  { src: faGears, text: "CI/CD", category: "DevOps", level: "Intermediate", priority: 4 },
  { src: faUbuntu, text: "Linux", category: "DevOps", level: "Intermediate", priority: 5 },
  { src: faCode, text: "Postman", category: "DevOps", level: "Advanced", priority: 6 },
  
  // ===== AUTOMATION & WORKFLOW =====
  { src: faCircleNodes, text: "n8n", category: "Automation", level: "Advanced", priority: 1 },
  { src: faCog, text: "Appsmith", category: "Automation", level: "Advanced", priority: 2 },
  { src: faBolt, text: "Automation Scripts", category: "Automation", level: "Advanced", priority: 3 },
  { src: faWaveSquare, text: "Notifications", category: "Automation", level: "Advanced", priority: 4 },
  
  // ===== INTEGRATIONS & PAYMENTS =====
  { src: faCreditCard, text: "Payment APIs", category: "Integrations", level: "Advanced", priority: 1 },
  { src: faDollarSign, text: "Billing Workflows", category: "Integrations", level: "Advanced", priority: 2 },
  { src: faPlug, text: "Odoo ERP", category: "Integrations", level: "Advanced", priority: 3 },
  { src: faPlug, text: "API Integrations", category: "Integrations", level: "Advanced", priority: 4 },
  
  // ===== ARCHITECTURE & SECURITY =====
  { src: faBoxesStacked, text: "Multi-tenant", category: "Architecture", level: "Advanced", priority: 1 },
  { src: faShield, text: "OpenFGA", category: "Architecture", level: "Advanced", priority: 2 },
  { src: faLock, text: "Authorization", category: "Architecture", level: "Advanced", priority: 3 },
  { src: faProjectDiagram, text: "DDD", category: "Architecture", level: "Advanced", priority: 4 },
  { src: faLayerGroup, text: "Modular Design", category: "Architecture", level: "Advanced", priority: 5 },
  { src: faEye, text: "Observability", category: "Architecture", level: "Intermediate", priority: 6 },
  
  // ===== CORE COMPUTER SCIENCE =====
  { src: faCog, text: "DSA", category: "Core CS", level: "Advanced", priority: 1 },
  { src: faMicrochip, text: "Embedded Systems", category: "Core CS", level: "Intermediate", priority: 2 },
  
  // ===== PROJECT MANAGEMENT =====
  { src: faPeopleGroup, text: "Agile", category: "Soft Skills", level: "Advanced", priority: 1 },
  { src: faNpm, text: "NPM", category: "Tools", level: "Advanced", priority: 2 },
  { src: faYarn, text: "Yarn", category: "Tools", level: "Advanced", priority: 3 },
  { src: faFileExcel, text: "Excel", category: "Tools", level: "Intermediate", priority: 4 },
];

export const SocialMedia = [
  { src: faGithub, label: "GitHub", link: "https://github.com/BishalPatgiri" },
  { src: faLinkedin, label: "LinkedIn", link: "https://www.linkedin.com/in/bishal-patgiri-a80704198/" },
  { src: faTwitter, label: "Twitter", link: "https://x.com/BishalP5" },
  { src: faFacebook, label: "Facebook", link: "https://www.facebook.com/bishal.p.9" },
];

// Each layer of the 3D stack, top to bottom, and the skill categories it holds.
export const StackLayers = [
  { id: "interface", name: "Interface", line: "What people see and touch. Fast, typed, and clear about what just happened.", categories: ["Frontend"] },
  { id: "services", name: "Services", line: "APIs, webhooks and payments, split into parts that can ship on their own.", categories: ["Backend", "Integrations"] },
  { id: "intelligence", name: "Intelligence", line: "Document Q&A, summarization, transcription and agents that run in production.", categories: ["AI/ML"] },
  { id: "data", name: "Data", line: "Schemas designed around how the product reads and writes.", categories: ["Database"] },
  { id: "cloud", name: "Cloud", line: "Where it runs, how it gets there, and the automation that keeps it moving.", categories: ["Cloud", "DevOps", "Automation"] },
  { id: "foundations", name: "Foundations", line: "The engineering underneath: architecture, security, algorithms and embedded systems.", categories: ["Architecture", "Core CS", "Soft Skills", "Tools"] },
];

export const ProjectsList = [
  {
    image:
      "https://user-images.githubusercontent.com/103960628/193427517-21406fb5-b47e-430e-a1c9-000ff89e303e.png",
    git: "https://github.com/BishalPatgiri/Toggl-Track-Clone",
    text: "A time tracking and project management app, front end and back end, cloned in 5 days as a team with React, Express, Node.js and MongoDB.",
    deployed: "https://clone-toggl-track.netlify.app/",
    title: "Toggl Track clone",
  },
  {
    image:
      "https://user-images.githubusercontent.com/103960628/201537925-e145ca3b-6b69-449a-a3b4-549577dbbe38.png",
    git: "https://github.com/BishalPatgiri/Geekbuying-E-Commerce",
    text: "An online store for electronics, from small gadgets to the larger machines people use every day.",
    deployed: "https://geekbuying-clone-app.netlify.app/",
    title: "Geekbuying clone",
  },
  {
    image:
      "https://user-images.githubusercontent.com/104014308/188278962-d6006f9a-c3d7-49f8-b2ec-2c560440f941.JPG",
    git: "https://github.com/BishalPatgiri/Clone-of-Booking.com",
    text: "A travel booking site built as a group project with React, Redux and REST APIs.",
    // https://booking-com-clone.netlify.app/ returns 404. Add the new address here to show the link again.
    deployed: "",
    title: "Booking.com clone",
  },
  {
    image:
      "https://user-images.githubusercontent.com/103960628/198090451-5338ca63-2ed5-4160-ac99-04b0adae18c9.png",
    git: "https://github.com/BishalPatgiri/Naturesbasket-Clone",
    text: "An online grocery store for natural and fresh food.",
    deployed: "https://naturesbasket-clone.netlify.app/",
    title: "Nature's Basket clone",
  },
];

export const contactMeOption=[
  { medium:'Phone',icon:faPhone,detail:"+91 8638299172"},
  { medium:'Email',icon:faEnvelope,detail:"bishalpatgiri67@gmail.com"},
]

// Issuers and dates are taken from the certificates themselves.
export const certificates = [
  { name: "Full-Time Web Development Program", issuer: "Masai School and NSDC", date: "November 2022", file: "Masai_Passout_Certificate.pdf", preview: "masai-full-stack" },
  { name: "Second position, B.Tech in Electronics & Communication", issuer: "Central Institute of Technology Kokrajhar", date: "2021", file: "Securing_2nd_position_ECE_Btech.pdf", preview: "ece-second" },
  { name: "Embedded System Design with ARM", issuer: "NPTEL, IIT Kharagpur", date: "January to March 2021", file: "NPTEL Certification for Embedded System Design with ARM.pdf", preview: "nptel-arm" },
  { name: "DSA Ninja", issuer: "Masai School", date: "", file: "DSA_ninja.pdf", preview: "dsa-ninja" },
  { name: "Machine Learning for All", issuer: "University of London on Coursera", date: "December 2020", file: "Machine Learning for all certificate.pdf", preview: "ml-for-all" },
  { name: "Machine Learning & Python", issuer: "DevTown", date: "", file: "Machine_learning and Python.pdf", preview: "ml-python" },
  { name: "Predict Poisonous Mushrooms using Random Forest in R", issuer: "Coursera Project Network", date: "December 2020", file: "Machine Learning Predict Poisonous Mushrooms using R.pdf", preview: "ml-mushrooms" },
  { name: "Internet of Things", issuer: "Internshala Trainings", date: "June 2019", file: "Internet of Things Training - Certificate of Completion.pdf", preview: "iot" },
  { name: "Basics of Web Development Certificate Course", issuer: "Masai School", date: "February 2022", file: "certificate-basics-of-web-development-certificate-course-60be613562c85c7521421464.pdf", preview: "web-basics-masai" },
  { name: "Basics of Web Development", issuer: "DevTown", date: "", file: "Basics Web_Development.pdf", preview: "web-basics-devtown" },
  { name: "Introduction to HTML", issuer: "Coursera Project Network", date: "June 2020", file: "Certificate Introduction to HTML.pdf", preview: "intro-html" },
  { name: "Digital Marketing", issuer: "Internshala Trainings", date: "November 2021", file: "Digital Marketing Training - Certificate of Completion (2).pdf", preview: "digital-marketing" },
  { name: "Largest online engineering seminar in India", issuer: "Forethought India", date: "", file: "Largest_Conference_Engineering.pdf", preview: "engineering-seminar" },
];
