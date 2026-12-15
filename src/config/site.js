// ============================================================
//  SITE CONTENT: edit this file to update the portfolio.
//  Empty strings ("") are never shown as dead links: buttons and
//  rows that need a missing value simply do not render.
// ============================================================

export const SITE_URL = "https://muhammed-sekoni-dairo-portfolio.vercel.app";

export const profile = {
  name: "Muhammed Sekoni-Dairo",
  firstName: "Muhammed",
  headline: "Software Developer | AI Enthusiast | Cybersecurity Enthusiast | Founder of FAGGIN",
  heroTitle: "Building Technology. Exploring Intelligence. Creating Impact.",
  intro:
    "I'm Muhammed Sekoni-Dairo, a software developer, technology enthusiast, and founder passionate about building useful digital solutions through software engineering, artificial intelligence, and innovation.",
  photo: "./images/muhammed.jpg",
  photoAlt: "Portrait of Muhammed Sekoni-Dairo",
  philosophy: "Building useful technology, acquiring knowledge, sharing ideas, and creating meaningful impact.",
};

// ----- Verified contact details (do not edit without checking) -----
export const links = {
  email: "sekonimuhammed1@gmail.com",
  whatsappUrl: "https://wa.me/2349036653273",
  whatsappLocal: "09036653273",
  whatsappIntl: "+2349036653273",
  linkedin: "https://www.linkedin.com/in/muhammed-sekoni-dairo-33b18a362/",
  x: "https://x.com/Munii_016",
  xHandle: "@Munii_016",
  github: "https://github.com/sekonimuhammed1-beep",
  repo: "https://github.com/sekonimuhammed1-beep/muhammed-sekoni-dairo-portfolio",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "founder", label: "FAGGIN" },
  { id: "contact", label: "Contact" },
];

export const about = {
  title: "A developer still early in the journey, building in the open.",
  paragraphs: [
    "Technology is where my curiosity keeps leading me: how software is made, what it can do for people, and how to build things that are actually useful. I'm early in my career, and I'd rather say that plainly than dress it up.",
    "I'm building my foundation in HTML, CSS, JavaScript and React, using Git and GitHub to manage my work, and learning Python. I learn by building, and this site and my work at FAGGIN are where I practise.",
    "Artificial intelligence and cybersecurity are the two areas I keep coming back to. I'm studying how AI can be applied responsibly, and how systems are designed to be secure from the start.",
    "In June 2026 I started Chalite Tech, a founder-led technology initiative. On 1 December 2026 it became FAGGIN. Leading a team has shown me how much of building a product is planning, research and coordination, not only code.",
    "What ties it together is a simple commitment: keep learning, share what I learn, and build things that make a meaningful difference.",
  ],
};

// group: "building" = tools and disciplines I work with now; "learning" = actively learning or exploring.
export const skillGroups = [
  {
    id: "building",
    title: "What I build with",
    text: "The tools and disciplines I use in my projects today.",
    tech: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React.js", icon: "react" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
    disciplines: ["Software Development", "Frontend Development", "UI/UX and Product Development"],
  },
  {
    id: "learning",
    title: "What I'm learning and exploring",
    text: "Areas I'm studying and growing into. I'm not claiming mastery here.",
    tech: [{ name: "Python", icon: "python", note: "Currently learning" }],
    disciplines: ["Artificial Intelligence", "Cybersecurity", "Software Quality Assurance", "Technical Research"],
  },
];

// status: "In development" | "Live" | "Completed"
// Leave link/repo empty until a real URL exists: the buttons then do not render.
export const projects = [
  {
    id: "faggin",
    name: "FAGGIN",
    kind: "Technology company",
    status: "Active",
    role: "Founder & Team Lead",
    summary:
      "A technology and innovation company building useful solutions through artificial intelligence, software development, cybersecurity, research, education, robotics, and hardware innovation.",
    cover: "logo", // "logo" uses the official logo; otherwise a screenshot path
    coverAlt: "The official FAGGIN logo: a silver F inside a blue orbit ring",
    stack: ["Artificial Intelligence", "Software Development", "Cybersecurity", "Research", "Education", "Robotics", "Hardware"],
    overview:
      "FAGGIN is the company I lead as Founder & Team Lead. It is the evolution of my earlier startup identity, Chalite Tech, which began on 22 June 2026. The FAGGIN identity took effect on 1 December 2026. It is the same company, not a new one.",
    problem:
      "Useful technology is often built far away from the people who need it, and the knowledge behind it stays locked up. Teams starting out also struggle to turn ideas into products that last.",
    solution:
      "FAGGIN brings research, software and education together in one place, and builds products that solve concrete problems, starting with tools for social media management and learning.",
    features: [
      "Software products built in-house, including FAGGIN SocialFlow and FAGGIN Learn",
      "Research and education as part of the mission, not an afterthought",
      "Long-term interest in cybersecurity, robotics and hardware",
    ],
    statusNote: "Active. The company is in its early stages and its first products are in development.",
    link: "",
    linkLabel: "Visit FAGGIN",
    repo: "",
  },
  {
    id: "socialflow",
    name: "FAGGIN SocialFlow",
    kind: "Social media management platform",
    status: "In development",
    role: "Founder / Product Lead",
    summary:
      "A social media management platform designed to simplify social media workflows, scheduling, and publishing.",
    cover: "",
    coverAlt: "FAGGIN SocialFlow dashboard preview placeholder",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "Supabase"],
    overview:
      "FAGGIN SocialFlow is being built for everyone who manages or creates content on social media, including individuals, creators, businesses, and organizations. It brings content planning and preparation into one dashboard, with scheduling and publishing as the next steps. It is an actively developing product.",
    problem:
      "Individuals, creators, businesses, and organizations often juggle captions, pictures, timing, and several social media apps. Staying organized and posting consistently can be difficult.",
    solution:
      "One dashboard to write and preview posts, choose platforms, and plan content, with scheduling and reminders planned so posting becomes a routine instead of a scramble.",
    features: [
      "Dashboard with light and dark themes",
      "Post composer with platform selection and live preview",
      "Drafts and media upload with preview",
      "In progress: scheduling, the Smart Scheduler, Calendar and Publishing History",
    ],
    statusNote:
      "In development. The interface and composer exist. Sign-in, saving posts to the cloud, and real publishing to social platforms are not finished yet, so SocialFlow does not publish to any platform today.",
    link: "",
    linkLabel: "Open SocialFlow",
    repo: "",
  },
  {
    id: "learn",
    name: "FAGGIN Learn",
    kind: "AI-powered education platform",
    status: "In development",
    role: "Founder / Product Lead",
    summary:
      "An AI-powered educational platform for university students in Nigeria, offering learning and academic assistance.",
    cover: "",
    coverAlt: "FAGGIN Learn preview placeholder",
    stack: [],
    overview:
      "FAGGIN Learn is a product I am planning and developing for university students in Nigeria, using AI to support course learning and academic work.",
    problem:
      "Many university students need extra help understanding their courses, and good learning support is not always easy to reach or afford.",
    solution:
      "An AI-powered assistant for university course support, with a freemium model: core features free for every student, and advanced features available as a paid option.",
    features: [
      "AI-powered educational assistance",
      "University course support",
      "Learning and academic help",
      "Freemium: basic features free, advanced features paid",
    ],
    statusNote: "In development. It has not launched, and details will be added as the product takes shape.",
    link: "",
    linkLabel: "Open FAGGIN Learn",
    repo: "",
  },
];

// Timeline: only verified dates. To add a milestone, append an object. Items with an empty date still show, undated.
export const journey = [
  {
    date: "22 June 2026",
    title: "Started Chalite Tech",
    text: "Began my entrepreneurial journey as Founder & Team Lead of Chalite Tech, a founder-led technology initiative.",
  },
  {
    date: "1 December 2026",
    title: "Chalite Tech became FAGGIN",
    text: "The company moved to the FAGGIN identity. Same company, same team, a clearer direction across AI, software, cybersecurity, research, education, robotics and hardware.",
  },
  {
    date: "Now",
    title: "Building FAGGIN SocialFlow and FAGGIN Learn",
    text: "Developing two products: a social media management platform and an AI-powered learning platform for Nigerian university students.",
  },
  {
    date: "Ongoing",
    title: "Learning software, AI and cybersecurity",
    text: "Strengthening my frontend and JavaScript skills, learning Python, and studying AI and cybersecurity.",
  },
  // Add more like this when you have verified details (events, talks, certificates):
  // { date: "Month YYYY", title: "…", text: "…" },
];

export const education = [
  { name: "TechCrush", detail: "Technology training programme", status: "Graduate" },
  { name: "Federal University of Agriculture, Abeokuta (FUNAAB)", detail: "B.Sc. Pasture and Range Management", status: "Studying" },
];

export const founder = {
  role: "Founder & Team Lead",
  description:
    "FAGGIN is a technology and innovation company focused on building useful solutions through artificial intelligence, software development, cybersecurity, research, education, robotics, and hardware innovation.",
  vision:
    "My vision for FAGGIN is simple: build technology that solves real problems, share the knowledge along the way, and grow a team that does both well.",
  logo: "./images/faggin-logo.jpg",
  logoAlt: "The official FAGGIN logo: a silver F inside a blue orbit ring",
  website: "", // add FAGGIN's official URL here to show the "Visit FAGGIN" button
};

export const philosophy = {
  words: ["Knowledge.", "Wisdom.", "Innovation.", "Impact."],
  text: [
    "I believe technology should be used to solve meaningful problems, empower people, and create lasting impact.",
    "My journey is about learning, building, sharing knowledge, and contributing something valuable to the world.",
  ],
};
