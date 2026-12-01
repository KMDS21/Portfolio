export interface Project {
  title: string;
  kind: string;
  desc: string;
  stack: string[];
  link?: { href: string; label: string };
  status: string;
}

// Six projects, in the order from portfolio-content-update.md.
export const projects: Project[] = [
  {
    title: 'Cyrus IT Website',
    kind: 'Internship · production site',
    desc: 'Rebuilt the company website frontend to match the existing site, integrated it with an Express and MongoDB backend, then delivered a Version 2 UI redesign with QA, white-box testing and a dev hosting setup.',
    stack: ['React', 'Vite', 'TypeScript', 'Express', 'MongoDB'],
    status: 'Shipped',
  },
  {
    title: 'Task Manager Web App',
    kind: 'Full-stack application',
    desc: 'Layered full-stack task manager with authentication, role-based access (super admin, admin, employee), task CRUD, file uploads and a dashboard with stat cards and charts. Built on Sequelize and Neon PostgreSQL, GitHub Actions CI with 7 automated tests (JWT, bcrypt, API integration & security) on Postgres 16, and CD to AWS EC2 (PM2) and AWS Amplify.',
    stack: ['React', 'Node.js', 'Express', 'Sequelize', 'PostgreSQL (Neon)', 'GitHub Actions', 'AWS EC2', 'AWS Amplify'],
    link: {
      href: 'https://github.com/KMDS21/Task-Manager-Web-App',
      label: 'github.com/KMDS21/Task-Manager-Web-App',
    },
    status: 'Deployed',
  },
  {
    title: 'ReadyCube Website',
    kind: 'Client project · in progress',
    desc: 'Business website with a fully customizable backend admin panel for an international client. Frontend first, backend next.',
    stack: ['React', 'Node.js', 'MongoDB'],
    status: 'In progress',
  },
  {
    title: 'E-commerce Platform',
    kind: 'Internship · in progress since 02 Nov 2026',
    desc: 'New company e-commerce website with separate consumer and enterprise product flows, built from a plan and SRS documents with an automated commit log.',
    stack: ['Next.js', 'shadcn/ui', 'Prisma 7'],
    status: 'In progress',
  },
  {
    title: 'AI Trip Planner',
    kind: 'Final-year project · University of Kelaniya',
    desc: 'AI travel planning platform for Sri Lanka’s main hubs (Kandy, the south coast, Jaffna, Nuwara Eliya, Ella, Anuradhapura, Polonnaruwa). Stage 1 pairs a guided-chat pre-trained LLM with a relational database; Stage 2 adds fine-tuned natural-language chat; Stage 3 adds LLM tool calling.',
    stack: ['Pre-trained LLM', 'Fine-tuned NLP chat', 'Relational database', 'Tool calling'],
    status: 'Proposal stage',
  },
  {
    title: 'DayTripGO',
    kind: 'Second-year project',
    desc: 'Web-based day-trip planner and information system for places within 25 km of Wadduwa (Kalutara Bodhiya, Richmond Castle, Bolgoda Lake, Kande Viharaya, Kosgoda Turtle Project): 19 functional and 12 non-functional requirements, a business portal and 13 database tables.',
    stack: ['React', 'Node.js', 'Express', 'Supabase (PostgreSQL)'],
    link: {
      href: 'https://github.com/KMDS21/DayTripGo-Visit-Planner-and-Information-System',
      label: 'github.com/KMDS21/DayTripGo-Visit-Planner-and-Information-System',
    },
    status: 'Complete',
  },
];
