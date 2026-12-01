// Page copy. Plain facts only — sourced from portfolio-content-update.md.

export const about = [
  'I am a software engineering undergraduate at the University of Kelaniya and President of the Information Technology Students’ Association (ITSA). Three years in ITSA, from the digital media team to Vice President and now President, leading the executive committee and student, staff and industry collaboration.',
  'Since September 2026 I have been a Software Engineer Intern at Cyrus Information Technologies in Colombo: rebuilding the company website frontend, integrating its Express and MongoDB backend, taking part in white-box testing and dev hosting, and starting two new products.',
  'Outside work I ship my own full-stack tools: a layered Task Manager with GitHub Actions CI and AWS deployment, and an AI-powered Sri Lanka trip planner as my final-year project.',
];

// The moment turns every word to ink and the <strong> one to the accent.
export const statement =
  'Good software is not the loudest idea in the room — it is the one that ships, holds up under testing and keeps working after the demo is over.';

export interface Role {
  title: string;
  org: string;
  place: string;
  dates: string;
  bullets: string[];
  tech: string;
  now?: boolean;
}

export const experiences: Role[] = [
  {
    title: 'Software Engineer Intern',
    org: 'Cyrus Information Technologies (Pvt) Ltd',
    place: 'Colombo 06, Sri Lanka · On-site',
    dates: 'Sep 2026 – present · 6-month internship (planned end 14 Mar 2027)',
    now: true,
    bullets: [
      'Rebuilt the Cyrus IT website frontend in React, Vite and TypeScript',
      'Integrated it with an Express and MongoDB backend',
      'Ran white-box and progress testing reviews with the team',
      'Set up dev hosting on a custom domain for QA',
      'Wrote a four-layer backend test suite for V2',
      'Started ReadyCube and the company’s new e-commerce platform',
    ],
    tech: 'React, Vite, TypeScript, Node.js, Express, MongoDB, Next.js, shadcn/ui, Prisma, Git',
  },
];

export const experience: Role = experiences[0];

export interface LeadershipRole {
  title: string;
  dates: string;
  line: string;
  now?: boolean;
}

export const leadership: LeadershipRole[] = [
  {
    title: 'President',
    dates: 'Oct 2025 – present',
    line: 'Lead the executive committee, events and industry partnerships.',
    now: true,
  },
  {
    title: 'Vice President',
    dates: 'Oct 2024 – Oct 2025',
    line: 'Coordinate student activities, events and committee decisions.',
  },
  {
    title: 'Digital Media Team Member',
    dates: 'Nov 2023 – Nov 2024',
    line: 'Create and promote content on association platforms.',
  },
];

export interface SkillGroup {
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    name: 'Frontend',
    items: ['React', 'TypeScript', 'Vite', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'HTML', 'CSS'],
  },
  {
    name: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'JWT authentication', 'Role-based access control', 'PHP'],
  },
  {
    name: 'Databases and ORM',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma', 'Sequelize', 'Supabase', 'Firebase'],
  },
  {
    name: 'DevOps and cloud',
    items: ['Git', 'GitHub', 'GitHub Actions', 'AWS', 'Nginx', 'PM2'],
  },
  {
    name: 'Testing and documentation',
    items: ['API and integration tests', 'White-box testing', 'QA support', 'SRS (IEEE 830)', 'ER and UML diagrams', 'Gantt charts'],
  },
  {
    name: 'Leadership and coordination',
    items: ['Team leadership', 'Time management', 'Event coordination', 'Social media management'],
  },
];

export interface EducationEntry {
  degree: string;
  stream?: string;
  school: string;
  years: string;
  faculty: string;
  society?: string;
  modules?: string[];
}

export const education: EducationEntry[] = [
  {
    degree: 'Bachelor of Information and Communications Technology (BICT) Honours Degree',
    stream: 'Computer Software Engineering',
    school: 'University of Kelaniya',
    years: 'Sep 2023 – Present',
    faculty: 'Faculty of Computing and Technology',
    society: 'Information Technology Students’ Association',
    modules: ['Software Engineering', 'Databases', 'Web Development', 'QA and Testing'],
  },
  {
    degree: 'Bachelor of Information Technology (External) Degree',
    school: 'University of Moratuwa',
    years: 'Feb 2025 – Present',
    faculty: 'Faculty of Information Technology',
  },
];
