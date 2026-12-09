export const profile = {
  name: "Lê Đình Bảo Trân",
  shortName: "Bảo Trân",
  role: "Fullstack Developer",
  phone: "0352745575",
  phoneHref: "tel:+84352745575",
  email: "top180802@gmail.com",
  location: "Đà Nẵng, Việt Nam",
  github: "https://github.com/tran-le-1808",
  githubHandle: "tran-le-1808",
  linkedin: "https://www.linkedin.com/in/b%E1%BA%A3o-tr%C3%A2n-l%C3%AA-%C4%91%C3%ACnh-a03532221/",
  linkedinHandle: "Bảo Trân Lê Đình",
  about:
    "I am a software developer with diverse experience across web, mobile and backend. With expertise in ReactJS, Next.js, Ant Design, Material UI, MongoDB, Node.js, Nest.js, Express.js, Firebase, React Native, Laravel and PHP, I have built web applications ranging from simple to complex — and I always enjoy learning new technologies to sharpen my skills.",
};

export const stats = [
  { value: "4+", label: "Years building products" },
  { value: "3", label: "Companies" },
  { value: "4", label: "Freelance platforms shipped" },
  { value: "8.02", label: "GPA · Honors degree" },
];

export const coreSkills = [
  { name: "Next.js", years: 5 },
  { name: "Laravel", years: 4 },
  { name: "MongoDB", years: 4 },
  { name: "Nest.js", years: 4 },
  { name: "Node.js", years: 4 },
  { name: "PHP", years: 4 },
  { name: "React Native", years: 4 },
  { name: "Redux", years: 4 },
  { name: "Vue.js", years: 3 },
];

export const toolbox = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "Vue.js", "Redux", "Tailwind CSS", "Material UI", "Ant Design", "Bootstrap"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Express", "Laravel", "PHP", "RxJS", "RESTful API", "WebSockets"],
  },
  {
    group: "Mobile",
    items: ["React Native", "iOS", "Android", "FCM Push"],
  },
  {
    group: "Data & Cloud",
    items: ["MongoDB", "MySQL", "Firebase", "AWS"],
  },
  {
    group: "Integrations",
    items: ["Mapbox GL", "Google Maps API", "Stripe", "ActiveCampaign", "DEX"],
  },
  {
    group: "Quality",
    items: ["Jest", "Cypress", "SEO", "Web Performance"],
  },
];

export type Job = {
  period: string;
  title: string;
  company: string;
  summary: string;
  highlights: string[];
  tech: string[];
  current?: boolean;
};

export const jobs: Job[] = [
  {
    period: "01/2025 — Present",
    title: "Fullstack Developer",
    company: "FPT Software",
    current: true,
    summary:
      "Job-search platform tailored for the Japanese market, including a premium search module for VIP clients.",
    highlights: [
      "Developed core job-search features and a specialized VIP search portal.",
      "Built personalized job-analysis pages and search-completion workflows.",
      "Integrated complex search filters and user profile data with Java backend services.",
      "Implemented SEO practices and web-performance improvements to increase organic search visibility.",
      "Developed responsive interfaces with Next.js and CSS for desktop and mobile browsers.",
    ],
    tech: ["Next.js", "Java", "CSS", "SEO Optimization"],
  },
  {
    period: "05/2023 — 12/2024",
    title: "Full Stack Developer",
    company: "Unique Technology Company",
    summary:
      "Comm.care — a service platform for creating statewide MDS/HACC services and generating reports for funding workflows.",
    highlights: [
      "Developed and maintained NestJS features and business workflows.",
      "Integrated ActiveCampaign and DEX using NestJS HttpService and RxJS.",
      "Built reusable Observable pipelines coordinating parallel and dependent async API operations.",
      "Implemented reactive error handling, retry/timeout strategies and event-stream filtering.",
      "Maintained automated tests using Cypress and Jest.",
    ],
    tech: ["Next.js", "NestJS", "Redux", "MongoDB", "RxJS", "Jest", "Cypress", "AWS"],
  },
  {
    period: "02/2022 — 04/2023",
    title: "Fullstack Developer (Fresher)",
    company: "NewStarPaper Company",
    summary: "B2B/B2C management platforms and an internal e-commerce mobile application.",
    highlights: [
      "Built responsive B2B/B2C dashboards and e-commerce interfaces with Next.js, Redux and Material UI.",
      "Developed cross-platform iOS/Android applications with React Native and Redux.",
      "Implemented fine-grained user permissions and RBAC across web and backend services.",
      "Integrated Firebase Authentication (Google/Facebook) and FCM push notifications.",
      "Developed inventory/product workflows and multi-format Excel report exports.",
    ],
    tech: ["Next.js", "React Native", "Node.js", "Redux", "MongoDB", "Firebase", "Material UI", "Express"],
  },
];

export type Project = {
  icon: "chat" | "map" | "hotel" | "salon" | "pos";
  period: string;
  title: string;
  tagline: string;
  highlights: string[];
  tech: string[];
  current?: boolean;
  link?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    icon: "chat",
    period: "Personal project",
    title: "Chat Zone — Chat & Play with Friends",
    tagline: "A web app for chatting with friends and challenging them to online games.",
    highlights: [
      "Real-time messaging with photo sharing.",
      "Built-in AI assistant chat powered by Google Gemini.",
      "Online multiplayer games, including a Monopoly-style board game and billiards.",
      "Voice chat inside game rooms.",
    ],
    tech: ["Gemini AI", "Real-time", "Voice chat", "Vercel"],
    link: "https://chat-zone-opal.vercel.app/",
    note: "The backend runs on Render's free tier and sleeps when idle. Please allow about 5 minutes for the server to wake up before using the demo.",
  },
  {
    icon: "map",
    period: "04/2026 — 12/2026",
    title: "GIS Real Estate & Urban Planning Mapping System",
    tagline: "Dual-web GIS platform for cadastral data, real-estate management and interactive spatial analysis.",
    highlights: [
      "Architected admin and interactive map apps with Next.js and NestJS.",
      "Mapbox GL search by address, coordinates and land-parcel identifiers.",
      "Coordinate extraction from uploaded survey images plus measurement tools.",
      "Planning-layer overlays, property inspection and point-based land lookup.",
    ],
    tech: ["Next.js", "NestJS", "Mapbox GL", "Firebase", "MongoDB", "Tailwind CSS"],
    link: "https://map.mobileland.vn/",
  },
  {
    icon: "hotel",
    period: "08/2025 — 05/2026",
    title: "Mobile Hotel Booking Application",
    tagline: "Cross-platform hotel discovery and reservation app with maps, chat and payments.",
    highlights: [
      "iOS/Android interfaces built with React Native.",
      "Google/Apple sign-in, Google Maps, real-time chat and Stripe payments.",
      "Hotel discovery, room selection and favorite-property workflows.",
    ],
    tech: ["React Native", "Laravel", "MySQL", "Stripe", "WebSockets", "Google Maps API"],
  },
  {
    icon: "salon",
    period: "04/2024 — 12/2024",
    title: "Salon & Nails Management Platform",
    tagline: "Web/mobile salon platform for appointment booking, staff operations and scheduling.",
    highlights: [
      "Customer booking and internal management interfaces with Vue.js.",
      "Real-time calendar, staff assignment, attendance and service configuration.",
    ],
    tech: ["Vue.js", "Laravel", "MySQL", "RESTful API", "Bootstrap"],
  },
  {
    icon: "pos",
    period: "02/2022 — 06/2023",
    title: "POS & Restaurant Management System",
    tagline: "Restaurant platform with POS, customer ordering and automated payments.",
    highlights: [
      "POS interfaces and Laravel/MySQL backend services.",
      "RBAC, product/category management, scheduling, CRM and promotions.",
      "Bill calculation, invoicing, table switching and server assignment.",
      "Split-bill calculations and Stripe processing for online orders.",
    ],
    tech: ["Next.js", "Laravel", "MySQL", "RESTful API", "Stripe", "Tailwind CSS"],
  },
];

export const education = {
  school: "Saigon Technology University (STU)",
  period: "01/2020 — 01/2024",
  degree: "Bachelor of Information Technology",
  note: "Graduated with Honors (GPA 8.02) and won Second Prize in the university-level IT competition.",
};

export const certifications = [
  { name: "Claude Certified Architect – Foundations", issuer: "Anthropic" },
];

export const languages = [
  { name: "Vietnamese", level: "Fluent" },
  { name: "English", level: "Intermediate" },
];
