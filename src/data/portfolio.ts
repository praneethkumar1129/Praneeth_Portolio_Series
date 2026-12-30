/**
 * Central portfolio data — generated from Praneeth's resume (Yeturi_Praneeth_Resume.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Yeturi Praneeth Kumar',
  displayName: 'Yeturi Praneeth Kumar',
  firstName: 'Praneeth',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A Yeturi ORIGINAL',
  role: 'Full-Stack Developer & AI Engineer',
  tagline: ['Full-Stack Developer & AI Engineer', 'CSE(AI)', 'Java'],
  intro:
    'A B.Tech Computer Science and Engineering (Artificial Intelligence) student (CGPA 8.5) and Full-Stack Developer & AI Engineer building AI-powered platforms, multi-agent systems and real-time applications with Java, Python, React, Node.js, FastAPI and cloud technologies.',
  location: 'Anantapur, Andhra Pradesh',
  email: 'praneethkumar1129@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/praneeth-kumar-yeturi-b35194312/',
    github: 'https://github.com/praneethkumar1129',
  },
  resumePdf: '/assets/Yeturi_Praneeth_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Praneeth Kumar',
  },
  interests: ['System Design', 'Cloud Computing (AWS)', 'Machine Learning'],
};

export const education = [
  {
    school: 'Madanapalle Institute of Technology and Science',
    place: 'Madanapalle',
    degree: 'Bachelor of Technology — Computer Science and Engineering (Artificial Intelligence)',
    period: 'October 2024 – Present',
    score: 'CGPA 8.59',
  },
  {
    school: 'Narayana Junior College',
    place: 'Anantapur',
    degree: 'BIEAP — MPC',
    period: 'June 2022 – May 2024',
    score: 'Score 893/1000',
  },
];

export const experience = [
  {
    company: 'PragyaShal Cloud Academy',
    role: 'AI Engineer Intern',
    place: 'Madanapalle, AP',
    period: 'Jun 2026 – Jul 2026',
    points: [
      'Developed an AI-powered multi-agent business KPI investigation and root-cause analysis system using Python, FastAPI, LangGraph, Gemini API, and Google Cloud services.',
      'Built a Cloud data pipeline using BigQuery, Cloud Functions, Pub/Sub, and Cloud Storage for ETL and analytics across sales, inventory, marketing, customer, and financial data.',
      'Integrated Isolation Forest for anomaly detection and Gemini AI to generate business insights, executive dashboards, and automated reports.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
  id: 'internal-docs-ai-agent',
  title: 'Internal Docs Q&A AI Agent',
  year: '2025',
  genre: 'AI • LLM • AWS • Full Stack',
  logline: 'An AI-powered knowledge assistant that enables users to query internal company documents and retrieve relevant information through an intelligent conversational interface.',
  stack: ['React', 'Tailwind CSS', 'AWS Bedrock', 'Netlify'],
  build: [
    'Developed an AI-powered document Q&A agent using AWS Bedrock to query internal company documents and retrieve relevant information through natural language interactions.',
    'Built an interactive frontend with React and Tailwind CSS, integrating a knowledge base to simplify document discovery and improve internal information accessibility.',
    'Achieved Top 12 among 300+ teams in Hackathon 360° through collaborative full-stack development.'
  ],
  features: [
    'AI-powered document question answering',
    'AWS Bedrock integration',
    'Internal knowledge-base integration',
    'Natural language document search',
    'Interactive React-based interface',
    'Responsive UI with Tailwind CSS',
    'Netlify deployment'
  ],
  metrics: [
    { value: 'Top 12', label: 'hackathon achievement' },
    { value: '300+', label: 'competing teams' },
    { value: 'AWS', label: 'AI infrastructure' }
  ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
  id: 'rythumitra',
  title: 'RythuMitra',
  year: '2026',
  genre: 'AgriTech • AI • Full Stack • SaaS',
  logline: 'An AI-powered agriculture assistance platform helping farmers make smarter farming decisions through crop recommendations, disease detection, weather insights and agricultural services.',
  stack: ['React', 'Vite', 'Python', 'FastAPI', 'MongoDB Atlas', 'Gemini API', 'OpenWeatherMap API'],
  build: [
    'Developed a full-stack agriculture assistance platform using React and FastAPI, integrating farmer registration, crop recommendations, agricultural services and real-time weather information.',
    'Designed a smart farming dashboard featuring soil and water-based crop recommendations, plant disease detection, multi-crop land division and market demand visualization.',
    'Implemented voice-assisted farmer onboarding with Telugu text-to-speech, JWT authentication, weather alerts and an agricultural job marketplace.'
  ],
  features: [
    'Voice-assisted farmer registration',
    'Telugu text-to-speech dashboard',
    'Soil, water and location-based crop recommendations',
    'Smart multi-crop land division',
    'Plant disease detection through image uploads',
    'Market demand visualization with Recharts',
    'Real-time weather alerts and farming insights',
    'Agricultural job marketplace',
    'Government schemes information',
    'JWT-based authentication'
  ],
  metrics: [
    { value: '10+', label: 'agriculture-focused features' },
    { value: 'Telugu', label: 'voice-assisted experience' },
    { value: 'Real-Time', label: 'weather integration' },
    { value: 'Full Stack', label: 'end-to-end architecture' }
  ],
    github: 'https://github.com/praneethkumar1129/RythuMitra',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
  id: 'modern-chat',
  title: 'Modern Chat',
  year: '2025',
  genre: 'Real-Time • Backend • WebSockets • Security',
  logline: 'A secure real-time communication platform featuring password-protected chat rooms, WebSocket-based messaging and live user presence tracking.',
  stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Socket.io'],
  build: [
    'Developed a secure real-time chat platform supporting 100+ concurrent users with password-protected rooms and real-time communication.',
    'Implemented WebSocket-based messaging using Socket.io, achieving sub-second response times and real-time user presence tracking.',
    'Optimized server-side performance through ephemeral in-memory message handling, eliminating persistent message storage requirements.'
  ],
  features: [
    'Real-time WebSocket communication',
    'Password-protected chat rooms',
    '100+ concurrent user support',
    'Live user presence tracking',
    'Sub-second message response',
    'In-memory message handling',
    'Secure room-based communication',
    'Responsive React interface'
  ],
  metrics: [
    { value: '100+', label: 'concurrent users supported' },
    { value: '<1s', label: 'message response time' },
    { value: '100%', label: 'elimination of persistent message storage' }
  ],
    github: 'https://github.com/praneethkumar1129/SecretTalk',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
]; 

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
  id: 'kodemaster',
  title: '1st Prize Winner',
  org: 'Kodemaster.ai Hackathon',
  detail: 'Secured first place in the hackathon, winning ₹35,000 prize money.',
  laurel: '1st Prize • ₹35,000',
},
{
  id: 'hackathon-360',
  title: 'Top 12 Finalist',
  org: 'Hackathon 360° 2.0',
  detail: 'Ranked among the top 12 teams out of 300+ participating teams.',
  laurel: 'Top 12 • ₹4,000',
},
{
  id: 'hackerrank',
  title: '4-Star Badges',
  org: 'HackerRank',
  detail: 'Achieved 4-star ratings in SQL, Python, and C programming.',
  laurel: 'SQL • Python • C',
},
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'NPTEL', name: 'Database Management System', link: 'https://drive.google.com/file/d/1MqkJHchXeaGD4S8mzPmEGxEYddAsxAjN/view?usp=drive_link' },
  { issuer: 'NPTEL', name: 'Fundamentals of Artificial Intelligence', link: 'https://drive.google.com/file/d/1GqyUQ-lrE-bHaN457t6fIdssgGG4HMXf/view?usp=drive_link' },
  { issuer: 'NPTEL', name: 'Deep Learning', link: 'https://drive.google.com/file/d/1PWSRP5SQDPzkoTCF3A24eIJoSpTwgsff/view?usp=sharing' },
  { issuer: 'AWS', name: 'AWS Certified AI Practitioner', link: 'https://drive.google.com/file/d/1h8e5p0a9T6f5gBaOP2ROfwWHZfkkspGn/view?usp=drive_link' },
  { issuer: 'AWS', name: 'AWS Academy Graduate – Cloud Foundations', link: 'https://www.credly.com/badges/2d4810f9-3dbe-444d-99b9-61312ea5e7df/public_url' },
  { issuer: 'MongoDB', name: 'MongoDB Certified Associate Developer', link: 'https://www.credly.com/badges/fd3362bd-743a-4c4d-a68e-b1fdc5d46811/public_url' },
  { issuer: 'GitHub', name: 'GitHub Foundations', link: 'https://drive.google.com/file/d/1o0fkCAMRWTg1oMwxlqu6t6wnOpBv66Vq/view?usp=sharing' },
  { issuer: 'Pearson', name: 'IT Specialist – HTML and CSS', link: 'https://www.credly.com/badges/e4a55298-e396-41d8-a032-283aafe9fab7/public_url' },
  { issuer: 'Oracle', name: 'Java Certified Foundations Associate', link: 'https://drive.google.com/file/d/1g-yyceHtLg_k2RWiOIJqH0MMcGlaH90P/view?usp=sharing' },
  { issuer: 'Oracle', name: 'Oracle Certified Foundations Associate – Database', link: 'https://drive.google.com/file/d/10-DzabbcH2vHrI6bAohoT8czKRZMa2kV/view?usp=drive_link' },
  { issuer: 'Cisco', name: 'HTML Essentials', link: 'https://www.credly.com/badges/eb27ca95-3b2a-4948-bef9-0385d1d49055/public_url' },
  { issuer: 'Cisco', name: 'CSS Essentials', link: 'https://www.credly.com/badges/3b37497f-6a61-4889-af3c-ed337a460a0b/public_url' },
  { issuer: 'Cisco', name: 'JavaScript Essentials 1', link: 'https://www.credly.com/badges/9cdd4d55-6ecc-463f-b254-811ccdd0539c/public_url' },
  { issuer: 'Cisco', name: 'JavaScript Essentials 2', link: 'https://www.credly.com/badges/0e1b036e-4318-4c8e-b750-2aca77314442/public_url' },
  { issuer: 'Cisco', name: 'Python Essentials 1', link: 'https://www.credly.com/badges/0e21e3eb-d8ef-4770-95d7-dcbd6f8696b1/public_url' },
  { issuer: 'Udemy', name: 'Microsoft Azure Hands-On Training (AZ-900, AZ-104, AZ-305)', link: 'https://drive.google.com/file/d/1KrXClhY0nJ3Acxs7DioNf4Q1rpaMvgPT/view?usp=sharing' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
  id: 'languages',
  title: 'Programming Languages',
  subtitle: 'Core programming languages',
  skills: [
    { name: 'Java', mono: 'Jv' },
    { name: 'Python', mono: 'Py' },
    { name: 'C', mono: 'C' },
    { name: 'SQL', mono: 'Sq' },
    { name: 'JavaScript', mono: 'Js' },
  ],
},
{
  id: 'fundamentals',
  title: 'CS Fundamentals',
  subtitle: 'Core computer science concepts',
  skills: [
    { name: 'DSA', mono: 'Ds' },
    { name: 'OOP', mono: 'Oo' },
    { name: 'Problem Solving', mono: 'Ps' },
    { name: 'Operating Systems', mono: 'Os' },
    { name: 'System Design (Basics)', mono: 'Sd' },
    { name: 'Computer Networks', mono: 'Cn' },
  ],
},
{
  id: 'backend-ai-data',
  title: 'Backend, AI & Data',
  subtitle: 'Backend development & machine learning',
  skills: [
    { name: 'FastAPI', mono: 'Fa' },
    { name: 'Node.js', mono: 'No' },
    { name: 'Express.js', mono: 'Ex' },
    { name: 'LangGraph', mono: 'Lg' },
    { name: 'Scikit-learn', mono: 'Sk' },
    { name: 'Pandas', mono: 'Pd' },
    { name: 'NumPy', mono: 'Np' },
    { name: 'BigQuery', mono: 'Bq' },
  ],
},
{
  id: 'cloud-tools',
  title: 'Cloud & Tools',
  subtitle: 'Cloud platforms & development tools',
  skills: [
    { name: 'Google Cloud Platform', mono: 'Gcp' },
    { name: 'AWS', mono: 'Aw' },
    { name: 'Git', mono: 'Gt' },
    { name: 'VS Code', mono: 'Vs' },
    { name: 'Jupyter Notebook', mono: 'Jn' },
    { name: 'Google Colab', mono: 'Gc' },
  ],
},
{
  id: 'frontend',
  title: 'Frontend & Visualization',
  subtitle: 'Web development & data visualization',
  skills: [
    { name: 'React', mono: 'Re' },
    { name: 'TypeScript', mono: 'Ts' },
    { name: 'HTML', mono: 'Ht' },
    { name: 'CSS', mono: 'Cs' },
    { name: 'Power BI', mono: 'Pb' },
    { name: 'Microsoft Excel', mono: 'Xl' },
  ],
},
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'System Design', mono: 'Sd' },
      { name: 'Cloud Computing (AWS)', mono: 'Aw' },
      { name: 'Machine Learning', mono: 'Ml' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['Oracle Java Certified Foundations Associate', 'HackerRank 4-star'],
  Python: ['PolicyGuard AI', 'AI Engineer Intern – PragyaShal', 'Cisco Python Essentials 1', 'HackerRank 4-star'],
  C: ['HackerRank 4-star'],
  SQL: ['NPTEL Database Management System', 'Oracle Database Foundations', 'HackerRank 4-star'],
  JavaScript: ['Cisco JavaScript Essentials 1 & 2'],
  React: ['Payment Gateway System', 'Multi-Tenant SaaS Platform'],
  HTML: ['Pearson IT Specialist – HTML and CSS', 'Cisco HTML Essentials'],
  CSS: ['Pearson IT Specialist – HTML and CSS', 'Cisco CSS Essentials'],
  'Node.js': ['Payment Gateway System', 'Multi-Tenant SaaS Platform'],
  'Express.js': ['Payment Gateway System'],
  FastAPI: ['AI Engineer Intern – PragyaShal'],
  LangGraph: ['AI Engineer Intern – PragyaShal'],
  'Scikit-learn': ['B.Tech CSE(AI)', 'NPTEL Deep Learning'],
  Pandas: ['AI Engineer Intern – PragyaShal'],
  NumPy: ['AI Engineer Intern – PragyaShal'],
  BigQuery: ['AI Engineer Intern – PragyaShal'],
  'Google Cloud Platform': ['AI Engineer Intern – PragyaShal'],
  'AWS': ['AWS Certified AI Practitioner', 'AWS Academy Cloud Foundations'],
  Docker: ['Payment Gateway System'],
  'Docker Compose': ['Multi-Tenant SaaS Platform'],
  'Git': ['GitHub Foundations'],
  PostgreSQL: ['Payment Gateway System', 'Multi-Tenant SaaS Platform'],
  MongoDB: ['MongoDB Certified Associate Developer'],
  DSA: ['GFG 300+', 'CodeChef 200+', '850+ problems solved'],
  'Cloud Computing (AWS)': ['AWS Certified AI Practitioner', 'AWS Academy Cloud Foundations'],
  'Machine Learning': ['B.Tech CSE(AI)', 'NPTEL Deep Learning', 'NPTEL Fundamentals of AI'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2022 – 2024',
    synopsis: 'Intermediate years at Narayana Junior College, Anantapur — Mathematics, Physics and Chemistry.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'BIEAP, MPC at Narayana Junior College, Anatapr — finishing with a score of 893/1000.',
        tags: ['MPC', 'BIEAP'],
        runtime: 'Jun 2022 – May 2024',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: CSE AI & ML',
    period: '2024 – Present',
    synopsis: 'B.Tech in Computer Science and Engineering (Artificial Intelligence) at Madanapalle Institute of Technology and Scinece, Madanapalle.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence) — CGPA 8.59.',
        tags: ['B.Tech', 'CSE(AI)', 'CGPA 8.59'],
        runtime: 'Oct 2024 – Present',
        palette: violet,
      },
      
      {
        code: 'S02 E02',
        title: 'The Problem Solver',
        description: 'GFG 300+ (1436), CodeChef 200+ and HackerRank 4-star badges in SQL, Python and C.',
        tags: ['DSA', 'LeetCode', 'GFG', 'CodeChef', 'HackerRank'],
        runtime: '850+ problems',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning to Build',
    period: '2025 – 2026',
    synopsis: 'One year of intensive Full-Stack Development training as a Trainee at Technical Hub Pvt Ltd.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Trainee',
        description: 'Intensive Full-Stack Development training covering frontend, backend, database integration and deployment workflows.',
        tags: ['FSD', 'Frontend', 'Backend', 'Databases'],
        runtime: 'May 2025 – Jun 2026',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Developer',
        description: 'Developed responsive web applications — user interfaces, server-side logic and database connectivity.',
        tags: ['React', 'Node.js', 'Express.js'],
        runtime: 'Technical Hub',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'The Deployer',
        description: 'Deployed and managed web applications with version control, debugging and end-to-end development practices.',
        tags: ['Git / GitHub', 'Deployment'],
        runtime: 'Technical Hub',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: '2026',
    synopsis: 'Three Originals — an AI platform, a payment gateway and a multi-tenant SaaS — plus national-level recognition.',
    episodes: [
          {
        code: 'S04 E01',
        title: 'The AI Builder',
        description: 'PolicyGuard AI — LLM-based Q&A and key-information extraction across 500+ policy documents at 92% accuracy.',
        tags: ['Python', 'NLP', 'LLM'],
        runtime: '2025',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The Architect',
        description: 'Payment Gateway System and Multi-Tenant SaaS Platform — state machines, microservices, tenant isolation and RBAC.',
        tags: ['Node.js', 'PostgreSQL', 'Docker'],
        runtime: '2025 – 2026',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'The Hackathon Winner',
        description: '1st Prize at Kodemaster.ai Hackathon (₹35,000) and Top 12 Finalist at Hackathon 360° 2.0 out of 300+ teams.',
        tags: ['Kodemaster.ai', 'Hackathon 360°'],
        runtime: 'National stage',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: 'The AI Intern',
    period: 'Jun 2026 – Jul 2026',
    synopsis: 'AI Engineer Intern at PragyaShal Cloud Academy — building multi-agent KPI investigation systems on Google Cloud.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The AI Engineer',
        description: 'Developed a multi-agent business KPI investigation system using Python, FastAPI, LangGraph, Gemini API and Google Cloud.',
        tags: ['Python', 'FastAPI', 'LangGraph', 'GCP', 'Gemini AI'],
        runtime: 'Jun 2026 – Jul 2026',
        palette: jade,
      },
      {
        code: 'S05 E02',
        title: 'The Cloud Builder',
        description: 'Built a Cloud data pipeline using BigQuery, Cloud Functions, Pub/Sub and Cloud Storage for ETL across sales, inventory and financial data.',
        tags: ['BigQuery', 'Cloud Functions', 'Pub/Sub'],
        runtime: 'PragyaShal Cloud Academy',
        palette: ocean,
      },
    ],
  },
  {
    number: 6,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The interests on the resume point to the next arc of the story.',
    episodes: [
      {
        code: 'S06 E01',
        title: 'The Next Chapter',
        description: 'Exploring System Design, Cloud Computing (AWS) and Machine Learning.',
        tags: ['System Design', 'AWS', 'Machine Learning'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'Java', detail: 'Listed as primary on the resume • Oracle certified', palette: amber },
  { label: 'The AI Original', title: 'PolicyGuard AI', detail: '500+ documents • 92% accuracy', palette: crimson },
  { label: 'Hackathon Winner', title: 'Kodemaster.ai', detail: '1st Prize • ₹35,000', palette: ocean },
  { label: 'Top 12 Finalist', title: 'Hackathon 360° 2.0', detail: 'Out of 300+ teams', palette: violet },
  { label: 'Academic high', title: 'CGPA 8.59', detail: 'B.Tech CSE(AI) • MITS', palette: jade },
  { label: 'Cloud credential', title: 'AWS AI Practitioner', detail: 'AWS Certified', palette: amber },
  { label: 'Problems solved', title: '850+', detail: 'LeetCode 350+ • GFG 300+ • CodeChef 200+', palette: crimson },
  { label: 'AI Internship', title: 'PragyaShal Cloud Academy', detail: 'AI Engineer Intern • Jun–Jul 2026', palette: ocean },
  { label: 'Database credential', title: 'MongoDB', detail: 'Certified Associate Developer', palette: jade },
  { label: 'Current focus', title: 'System Design', detail: 'with Cloud (AWS) & Machine Learning', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE(AI)',
    lines: ['Madanapalle Institute of Technology and Science, Madanapalle', 'October 2024 – Present'],
    chips: ['CGPA 8.59'],
  },
  {
    kicker: 'Skills',
    title: 'Java first.',
    lines: ['Python, C, C++ · React, Node.js, Express.js', 'PostgreSQL, MongoDB, MySQL · Docker, REST, JWT'],
    chips: ['Java', 'Python', 'React', 'Node.js', 'Docker', 'PostgreSQL'],
  },
  {
    kicker: 'Experience',
    title: 'AI Engineer Intern',
    lines: ['PragyaShal Cloud Academy · Jun 2026 – Jul 2026', 'Multi-agent KPI investigation · LangGraph · Gemini API · Google Cloud', 'BigQuery · Cloud Functions · Pub/Sub · Isolation Forest'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['PolicyGuard AI — 500+ documents, 92% accuracy', 'Payment Gateway — 1,000+ transactions, 99.8% uptime', 'Multi-Tenant SaaS — 50+ tenants, zero unauthorized access'],
  },
  {
    kicker: 'Achievements',
    title: 'Top Moments',
    lines: ['1st Prize — Kodemaster.ai Hackathon • ₹35,000', 'Top 12 Finalist — Hackathon 360° 2.0 (300+ teams)', 'HackerRank 4-star in SQL, Python & C'],
  },
  {
    kicker: 'Certified',
    title: '16 Certifications',
    lines: ['AWS · MongoDB · Oracle · GitHub · Pearson', 'NPTEL · Cisco · Udemy'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['System Design · Cloud Computing (AWS) · Machine Learning'],
  },
];

export type ProfileId = 'praneeth' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'praneeth',
    name: 'Praneeth',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
