import { contact, stacks } from '../lib/data'
import type { Content } from './pt'

const aiTools = [
  'AI agents', 'LangChain', 'LangGraph', 'RAG', 'Claude Code', 'Cursor', 'Gemini', 'LLM APIs',
  'Prompt engineering', 'Spec-Driven Development', 'AI-assisted testing and documentation',
]

export const en: Content = {
  meta: {
    title: 'Vitor Rebula Nogueira — Software Engineer',
    description:
      'Full stack software engineer based in Belo Horizonte, Brazil. APIs, integrations and interfaces with Node.js, Java and React, plus an AI agent in production.',
  },
  nav: {
    sections: {
      sobre: 'About',
      trajetoria: 'Experience',
      ia: 'Applied AI',
      skills: 'Stack',
      alem: 'Beyond code',
      contato: 'Contact',
    },
    cta: "Let's talk",
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    education: 'PUC Minas · Software Eng. · 2027/1',
    language: 'Language',
    useLight: 'Use light theme',
    useDark: 'Use dark theme',
  },
  hero: {
    badge: 'Open to new opportunities',
    portraitAlt: 'Portrait of Vitor Rebula Nogueira',
    intro: {
      before:
        'Full stack software engineer. I build APIs, integrations and interfaces with Node.js, Java and React, and I shipped an ',
      strong: 'AI agent',
      after: ' to production that triages invoices.',
    },
    viewExperience: 'View experience',
    getInTouch: 'Get in touch',
    stats: [
      { value: '3+', label: 'years of experience' },
      { value: '28→40', label: 'points per sprint, approximate team average' },
      { value: '1M+', label: 'records behind real-time estimates' },
    ],
    terminal: [
      { prompt: 'whoami', output: 'Vitor Rebula Nogueira' },
      { prompt: 'role --current', output: 'Software Engineer @ LEVTY' },
      { prompt: 'stack --core', output: 'React · TypeScript · Node.js · Spring Boot' },
      { prompt: 'focus --ai', output: 'LangChain · LangGraph · RAG · Spec-Driven Dev' },
      { prompt: 'status', output: 'shipping · mentoring · blue belt' },
    ],
    projects: {
      invoices: {
        title: 'Invoice agent',
        text: 'Identifies the project and cost center and runs the import with SEFAZ/SEFIN. Triage used to be manual.',
      },
      issqn: {
        title: 'ISSQN tax estimates',
        text: 'Combines municipal and Central Bank data in real time, across more than 1 million records.',
      },
      realtime: {
        title: 'Real-time monitoring',
        text: 'WebSocket and Kafka instead of polling: over 1 second less per request.',
      },
      routes: {
        title: 'Route monitoring',
        text: 'Built end to end, with 15% more route reuse and fewer idle trips.',
      },
    },
    bookLabels: {
      open: 'Open project',
      close: 'Close and see the next project',
      link: 'See the projects under Experience',
    },
  },
  about: {
    title: 'From backend to frontend, close to the users.',
    paragraphs: [
      "I started working in software development in 2022. Since then, I've worked in logistics, industrial simulation, and legal and tax processes. I work with REST APIs, integrations, messaging and web interfaces, and I like to understand the problem with the people who will use the system.",
      "I've been studying Software Engineering at PUC Minas since 2023 and expect to graduate in 2027/1. I live in Belo Horizonte, Brazil, and I'm open to remote, hybrid or on-site work.",
    ],
    values: [
      {
        title: 'Technical quality',
        description: "Tested and reviewed code, with attention to detail and to the client's perspective.",
      },
      {
        title: 'Autonomy',
        description: 'From gathering requirements with business teams to a solution in production.',
      },
      {
        title: 'Continuous learning',
        description: 'Hackathons and personal projects to try out new technologies.',
      },
      {
        title: 'Responsible use of AI',
        description: 'I use AI every day, with tests and review before code is merged.',
      },
    ],
  },
  experience: {
    title: 'From logistics to applied AI.',
    description:
      'Three companies, across logistics, industrial simulation, and legal and tax processes. For each one, what I did and the outcome.',
    current: 'Current',
    items: [
      {
        period: 'Dec 2025 — present',
        company: 'LEVTY',
        role: 'Software Engineer',
        description:
          'Implementation consulting for the SYDLE ONE platform. I work on digitizing legal, tax and commercial processes.',
        highlights: [
          {
            title: 'From about 28 to about 40 points per sprint.',
            description:
              'I made AI agents (Claude Code and Cursor) a standard practice in a team of 20 to 25 people for writing and reviewing code, generating tests and running an automated first-pass code review.',
          },
          {
            title: 'Automated invoice triage.',
            description:
              'I built and shipped to production an AI agent that identifies the project and cost center and runs the import in integration with SEFAZ/SEFIN (Brazilian tax authorities). Triage used to be manual.',
          },
          {
            title: 'ISSQN estimates over more than 1 million records.',
            description:
              'I designed a stateless query-time layer, with Elasticsearch as the read datastore, that combines municipal and Central Bank data to estimate recovery of ISSQN, a municipal service tax, in real time.',
          },
          {
            title: 'Traceable legal and commercial processes.',
            description:
              'I modeled manual workflows in BPMN and restructured them on SYDLE ONE, with middleware and automation scripts in JavaScript. I also integrated payments with Itaú bank over SFTP.',
          },
        ],
        stack: stacks.levty,
        current: true,
      },
      {
        period: 'May 2024 — Dec 2025',
        company: 'Vetta Tecnologia S.A. (SMSGroup)',
        role: 'Software Engineering Intern',
        description:
          'Viridis Dynamics and Viridis Dispatch, simulation products that optimize cost and production in industrial plants, with a focus on sustainability.',
        highlights: [
          {
            title: 'Over 1 second less per request.',
            description:
              'On the main monitoring screen, used by 100% of the customer base, I replaced polling every 5 seconds with real-time communication over WebSocket and Kafka.',
          },
          {
            title: 'Test coverage from 35% to over 80%.',
            description: 'Achieved together with the team, by continuously writing unit and integration tests.',
          },
          {
            title: 'Components used across multiple products.',
            description:
              "I built modular React and TypeScript components for the company's internal library and developed visual model validation with React Flow.",
          },
          {
            title: 'Maintenance and production fixes.',
            description:
              'I maintained APIs, screens and integrations, including legacy code, and fixed bugs using logs and database queries.',
          },
        ],
        stack: stacks.vetta,
      },
      {
        period: 'Jul 2022 — May 2024',
        company: 'Amitran Mudanças',
        role: 'Full Stack Developer',
        description: 'My first job in the field, building software to support the operations of a moving company.',
        highlights: [
          {
            title: '15% more route reuse.',
            description:
              'I built a route monitoring system end to end, with REST APIs in Java, Spring Boot and MySQL and a React interface. It reduced costs and idle trips.',
          },
          {
            title: 'From paper and spreadsheets to a system.',
            description:
              "I gathered requirements with logistics, sales and finance, digitized their processes and integrated the system with the trucks' tracker, reducing manual operations work.",
          },
        ],
        stack: stacks.amitran,
      },
    ],
  },
  ai: {
    title: 'AI in daily work and in production.',
    description:
      'I use AI every day for development, mainly Claude Code, and build systems with agents and language models.',
    pillars: [
      {
        title: 'Agents as a team practice',
        description:
          'I made Claude Code and Cursor a standard practice in a team of 20 to 25 people at LEVTY. Average velocity went from about 28 to about 40 points per sprint.',
      },
      {
        title: 'Invoice agent in production',
        description:
          'Two agents orchestrated with LangGraph and Gemini Flash, connected to the database and integrated with SEFAZ/SEFIN.',
      },
      {
        title: 'AI-assisted code review',
        description: 'AI runs an automated first-pass code review, as an extra layer before merging.',
      },
      {
        title: "RAG in this site's chat",
        description:
          'Answers questions about my career with Gemini Flash and RAG, with a restricted scope, usage limits and protections against prompt injection.',
      },
      {
        title: 'Spec-Driven Development',
        description:
          'A request becomes user stories, then architecture, and only then code. The specs guide both the team and the agents.',
      },
    ],
    pipelineTitle: 'Multi-agent development pipeline',
    pipelineDescription:
      'It takes a brief and adds a module to an existing system. Each agent plays a role from a product and engineering team, with models chosen for cost-effectiveness at each step.',
    pipelineSteps: [
      { role: 'Analyst', model: 'Gemini Flash', task: 'Enriches the request with the current context of the system.' },
      { role: 'Product Owner', model: 'Claude Haiku', task: 'Turns the brief into user stories.' },
      { role: 'Architect', model: 'Claude Sonnet', task: "Defines the module's architecture based on what already exists." },
      { role: 'Developer', model: 'Claude Opus', task: 'Implements the module and fixes whatever QA rejects.' },
      { role: 'QA', task: 'Writes and runs tests. The cycle only ends when all of them pass.' },
      { role: 'Final validation', model: 'Claude Sonnet', task: 'The PO tests the result in the browser with Playwright.' },
    ],
    toolsLabel: 'Tools',
    tools: aiTools,
  },
  skills: {
    title: 'Tools to build from scratch to production.',
    groups: [
      {
        label: 'Frontend',
        items: [
          'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Styled Components', 'Redux',
          'Context API', 'React Flow', 'react-i18next', 'Responsive UI', 'E-commerce',
        ],
      },
      {
        label: 'Backend & APIs',
        items: [
          'Node.js', 'NestJS', 'Java', 'Spring Boot', 'Python', 'REST APIs', 'API integration',
          'JWT authentication', 'Asynchronous programming',
        ],
      },
      {
        label: 'Messaging & Architecture',
        items: [
          'Kafka', 'RabbitMQ', 'WebSocket', 'Event-driven architecture', 'Microservices', 'Clean Code',
          'SOLID', 'Design Patterns',
        ],
      },
      {
        label: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'SQL', 'MongoDB', 'Elasticsearch', 'Prisma'],
      },
      {
        label: 'Infra & Quality',
        items: [
          'Docker', 'Git', 'Git Flow', 'CI/CD', 'AWS (basic)', 'Jest', 'React Testing Library', 'Code review',
          'Scrum/Kanban',
        ],
      },
      {
        label: 'Applied AI',
        items: aiTools,
      },
      {
        label: 'Platforms',
        items: ['SYDLE ONE', 'BPMN'],
      },
    ],
  },
  beyond: {
    title: 'Curiosity, teaching and a blue belt.',
    description:
      'I enjoy teaching, both at work and on the mat. I also take part in hackathons and build personal projects.',
    photoAlt: 'Hackathon photo',
    items: [
      {
        title: 'Hackathons & personal projects',
        description: 'I take part in hackathons and build personal projects to explore new technologies outside work.',
      },
      {
        title: 'Mentoring',
        description:
          'I help interns and early-career developers by sharing knowledge and supporting them with the hardest problems.',
      },
      {
        title: 'Jiu-jitsu — blue belt',
        description: 'I train and help teach beginners, so they can improve and gain confidence.',
      },
      {
        title: 'Fluent English (C1)',
        description: "I've worked in teams that ran 100% in English, in both technical discussions and documentation.",
      },
    ],
  },
  contact: {
    title: "Let's build something together.",
    description:
      "I'm looking for full stack, backend, frontend or applied AI roles. I live in Belo Horizonte, Brazil, and would consider offers in other cities.",
    resumes: [
      { label: 'Resume', href: contact.resumeEn },
      { label: 'Currículo (PT)', href: contact.resumePt },
    ],
    footer: 'Belo Horizonte, Brazil · Software Engineering',
  },
  chat: {
    dialog: "Chat with Vitor's assistant",
    eyebrow: 'Ask the AI',
    title: 'Assistant about Vitor',
    open: 'Open AI chat',
    close: 'Close chat',
    greeting:
      "Hi! I'm an AI that answers questions about Vitor: experience, stack, education and projects. What would you like to know?",
    suggestions: [
      "What is Vitor's current role?",
      'Which technologies does he work with?',
      'How does he use AI at work?',
    ],
    placeholder: 'Ask about Vitor...',
    inputLabel: 'Your question',
    send: 'Send question',
    typing: 'Typing',
    disclaimer: 'AI-generated answer · may contain errors',
    pausedTitle: 'AI on a break',
    pausedText:
      "This chat runs on Gemini's free tier and a knowledge base about Vitor. The free tokens have run out for now, or the service is overloaded. Please try again later.",
    pausedContact: 'In the meantime, contact him directly:',
    email: 'Email',
    errors: {
      rate_limited: 'Too many questions in a short time. Please try again in a moment.',
      error: "I couldn't answer right now. Please try again in a moment.",
    },
  },
}
