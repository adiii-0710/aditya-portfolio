// ============================================================
// ADITYA KHARE — PORTFOLIO DATA
// Edit this file to update all website content
// ============================================================

export const personalInfo = {
  name: "Aditya Khare",
  firstName: "Aditya",
  lastName: "Khare",
  headline: "Driven by Curiosity. Built Through Consistency.",
  tagline: "CS Student · React Developer · Athlete",
  bio: "I'm a Computer Science student passionate about building modern digital experiences and continuously pushing myself to grow. With a background in football and combat sports, I bring discipline, consistency, and resilience into everything I create — from coding projects to complex problem-solving. What drives me most is the process of improving every day and creating work that leaves a lasting impact.",
  shortBio: "Building clean, functional, and visually engaging applications while continuously learning new technologies and pushing creative boundaries.",
  location: "Navi Mumbai, India",
  email: "adikhare2005@gmail.com",
  university: "ITM Skill University",
  universityFull: "ITM Skill University, Kharghar",
  degree: "B.Tech in Computer Science",
  year: "1st Year",
  expectedGraduation: "2028",
  status: "Open to opportunities",
};

export const social = {
  github: "https://github.com/adiii-0710",
  linkedin: "https://www.linkedin.com/in/aditya-khare-821749378/",
  instagram: "https://www.instagram.com/_adii_070/",
  email: "mailto:adikhare2005@gmail.com",
};

export const stats = [
  { value: "7+", label: "Years in Football" },
  { value: "3", label: "Sports Competed" },
  { value: "2", label: "Live Projects" },
  { value: "5+", label: "Tech Skills" },
];

export const skills = [
  {
    category: "Languages",
    items: [
      { name: "JavaScript", level: "comfortable" },
      { name: "HTML5", level: "comfortable" },
      { name: "CSS3", level: "comfortable" },
      { name: "Python", level: "familiar" },
      { name: "C++", level: "familiar" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: "comfortable" },
      { name: "Tailwind CSS", level: "familiar" },
      { name: "Bootstrap", level: "familiar" },
      { name: "Framer Motion", level: "familiar" },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git", level: "familiar" },
      { name: "GitHub", level: "familiar" },
      { name: "VS Code", level: "familiar" },
      { name: "Vercel", level: "familiar" },
      { name: "Canva", level: "familiar" },
    ],
  },
  {
    category: "AI Tools",
    items: [
      { name: "ChatGPT", level: "comfortable" },
      { name: "Claude", level: "comfortable" },
      { name: "GitHub Copilot", level: "comfortable" },
    ],
  },
  {
    category: "Currently Exploring",
    items: [
      { name: "Node.js", level: "exploring" },
      { name: "MongoDB", level: "exploring" },
      { name: "Firebase", level: "exploring" },
      { name: "Postman", level: "exploring" },
      { name: "TypeScript", level: "exploring" },
    ],
  },
];

export const projects = [
  {
    id: "01",
    name: "Sorting Algorithm Visualizer",
    shortDesc: "Real-time algorithm visualization through interactive animations.",
    description:
      "A web-based visualization tool designed to help users understand how sorting algorithms work through real-time animations and interactive visual representations. Built to make algorithm learning intuitive, visual, and engaging.",
    tech: ["JavaScript", "HTML", "CSS"],
    features: [
      "Real-time sorting visualization",
      "Bubble Sort & Selection Sort",
      "Interactive UI controls",
      "Dynamic animations",
      "Responsive interface",
    ],
    github: "https://github.com/adiii-0710/Sorting-Algorithm-Visualizer",
    demo: "https://sorting-algorithm-visualizer-delta.vercel.app/",
    team: "Team of 4",
    timeline: "1 week",
    type: "Team Project",
    challenge: "Managing animation logic and synchronizing visual updates smoothly during sorting.",
    learning: "DOM manipulation, animation timing, JavaScript logic & collaborative development.",
  },
  {
    id: "02",
    name: "Time Converter",
    shortDesc: "Live timezone converter with real-time React state management.",
    description:
      "A modern React-based web application that converts local time into GMT and PST in real time. Built with clean hooks architecture, optimized state management, and live synchronization — no page refresh needed.",
    tech: ["React.js", "JavaScript", "HTML", "CSS"],
    features: [
      "Real-time clock updates",
      "GMT & PST conversion",
      "React hooks architecture",
      "Dynamic timezone handling",
      "Responsive design",
    ],
    github: "https://github.com/adiii-0710/Time-converter",
    demo: "https://time-converter-gamma.vercel.app/",
    team: "Solo",
    timeline: "1 week",
    type: "Solo Project",
    challenge: "Handling real-time updates without overwriting manual input — solved with useEffect & setInterval.",
    learning: "React hooks, state management, JavaScript Date API, real-time frontend behavior.",
  },
];

export const experience = [
  {
    year: "2024 — Present",
    title: "B.Tech Computer Science",
    org: "ITM Skill University",
    location: "Kharghar, Navi Mumbai",
    description:
      "Building a strong foundation in CS through hands-on coursework: Python, C++, Data Structures & Algorithms, Web Development, JavaScript, React.js, HTML/CSS, and German. Actively shipping projects and developing real-world skills alongside academics.",
    type: "education",
    highlight: "1st Year · Expected 2028",
  },
  {
    year: "2024",
    title: "Event Volunteer",
    org: "SummerHacks Hackathon",
    location: "ITM Skill University",
    description:
      "Volunteered during the college's SummerHacks hackathon, contributing to event coordination, managing logistics, and supporting participants throughout the event. Gained insight into hackathon culture and collaborative tech environments.",
    type: "volunteer",
    highlight: "Event Coordination",
  },
  {
    year: "2017 — Present",
    title: "Competitive Footballer",
    org: "School & Local Leagues",
    location: "Navi Mumbai, India",
    description:
      "7+ years as an Attacking Midfielder & Defender. Competed in school and local-level matches, consistently training within team environments. Football built my discipline, teamwork, consistency, and ability to perform under pressure — all of which I channel into my work as a developer.",
    type: "sports",
    highlight: "AMF & Defender · 7+ Years",
  },
  {
    year: "2020 — 2023",
    title: "Combat Sports Athlete",
    org: "Kickboxing & Mixed Karate",
    location: "Navi Mumbai, India",
    description:
      "Competed in kickboxing and mixed karate competitions, earning medals and a trophy. Consistent training developed explosive focus, physical endurance, and mental toughness — traits that translate directly into sustained, high-quality work.",
    type: "sports",
    highlight: "Medals & Trophy",
  },
];

export const achievements = [
  {
    icon: "",
    title: "Combat Sports Medals",
    description: "Earned medals and a trophy competing in kickboxing and mixed karate tournaments.",
    category: "Sports",
  },
  {
    icon: "",
    title: "7+ Years of Football",
    description: "Competed as Attacking Midfielder & Defender in school and local-level tournaments across multiple seasons.",
    category: "Sports",
  },
  {
    icon: "",
    title: "Coding Competition",
    description: "Participated in a college-level coding competition and received a participant certificate.",
    category: "Tech",
  },
  {
    icon: "",
    title: "2 Live Deployments",
    description: "Built and deployed two fully functional web applications on Vercel as a 1st-year CS student.",
    category: "Tech",
  },
  {
    icon: "",
    title: "SummerHacks Volunteer",
    description: "Volunteered at SummerHacks hackathon, contributing to event coordination and participant support.",
    category: "Community",
  },
  {
    icon: "",
    title: "CGPA 8.12",
    description: "Achieved 8.12 CGPA in the first semester of B.Tech Computer Science at ITM Skill University.",
    category: "Academic",
  },
];

// EmailJS config - replace with your actual credentials
export const emailjsConfig = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};