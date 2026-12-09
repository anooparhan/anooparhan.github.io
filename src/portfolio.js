export const profile = {
  name: 'Anoop R A',
  role: 'Backend / Full Stack Developer',
  location: 'Thrissur, Kerala, India',
  email: 'anooparhan@gmail.com',
  phone: '+91 88481 48544',
  github: 'https://github.com/anooparhan',
  linkedin: 'https://www.linkedin.com/in/anoop-r-a-274b8a2b3',
}

export const projects = [
  {
    id: 'careerlama',
    name: 'CareerLama',
    type: 'Career & recruitment platform',
    status: 'In development',
    theme: 'violet',
    description: 'A recruitment platform for candidates and employers with an in-app wallet and an AI chatbot for technical support.',
    stack: ['Django', 'DRF', 'FastAPI', 'Celery', 'Kafka', 'Docker', 'OpenAI'],
    contribution: 'Built CareerLama’s AI chatbot for technical support using OpenAI and retrieval-augmented generation (RAG). Also built the wallet service for AI credits and Lama Coins used to access in-app features.',
    architecture: [
      { icon: 'wallet', label: 'Wallet service', highlight: 'AI credits & Lama Coins', detail: 'The wallet service manages AI credits and Lama Coins so users can use their balances to access features within CareerLama.' },
      { icon: 'support', label: 'AI chatbot', highlight: 'AI support chatbot', detail: 'I built CareerLama’s AI chatbot for technical support. It uses retrieval-augmented generation (RAG) to retrieve relevant product help and give OpenAI the context to answer technical questions.' },
      { icon: 'users', label: 'Accounts & hiring', detail: 'Dedicated Auth, Jobseeker, and Employer services handle identity and the two sides of the hiring platform.' },
      { icon: 'network', label: 'Service events', detail: 'Apache Kafka handles event communication between services, including services for hiring, wallets, and resume processing.' },
      { icon: 'file', label: 'Resumes', detail: 'A dedicated resume-processing service runs alongside the core hiring services.' },
    ],
  },
  {
    id: 'crm',
    name: 'Lead Management CRM',
    type: 'Employee calling & lead operations',
    status: 'In production',
    theme: 'teal',
    description: 'A production CRM that automates lead intake, routes enquiries across business units, and prioritizes follow-up calls.',
    stack: ['Django', 'DRF', 'PostgreSQL', 'Celery', 'Redis', 'Meta APIs', 'Docker'],
    contribution: 'Built lead workflows, employee activity tracking, and performance APIs. Deploy and maintain the CRM on cloud-hosted Linux with Docker, Nginx, Gunicorn, and PostgreSQL.',
    architecture: [
      { icon: 'inbox', label: 'Lead intake', detail: 'Meta integrations create leads automatically. The CRM handles duplicates, assignment, and transfers.' },
      { icon: 'network', label: 'Lead routing', detail: 'Routing rules direct leads to the right business unit. Round-robin assignment distributes leads within the workflow.' },
      { icon: 'phone', label: 'Call priority', detail: 'The backend auto-calling algorithm prioritizes leads using CRM status and scheduled follow-ups. Celery and Redis run background workflows.' },
      { icon: 'chart', label: 'Team analytics', detail: 'Activity tracking and performance APIs serve employees, team leads, and business-unit heads with role-based access.' },
    ],
  },
]

export const experience = [
  {
    title: 'Application Developer',
    company: 'Ibis Group of Institutions',
    dates: 'May 2025 – Present',
    current: true,
    theme: 'violet',
    icon: 'workflow',
    stack: ['Django', 'FastAPI', 'Celery', 'Kafka', 'OpenAI', 'Docker', 'Linux', 'GitLab CI/CD'],
    highlights: [
      'Build and maintain a production CRM and CareerLama with Python, Django, DRF, and FastAPI.',
      'Automated Meta lead intake, deduplication, round-robin routing, and call prioritization. Built activity tracking, performance APIs, and role-based access controls.',
      'Built CareerLama’s wallet and AI support chatbot with RAG. Integrated Kafka events and secure webhooks, and automated jobs with Celery and Redis.',
      'Host and maintain Docker services on cloud Linux servers. Manage Git pushes, pulls, and merge requests, automate releases with GitLab CI/CD, and troubleshoot production services and logs.',
    ],
  },
  {
    title: 'Python Django Developer',
    company: 'Aventus Informatics',
    dates: 'Jan 2025 – Apr 2025',
    theme: 'teal',
    icon: 'code',
    stack: ['Python', 'Django', 'REST APIs'],
    highlights: ['Developed REST APIs and database-backed features with Django models, serializers, and authentication.'],
  },
  {
    title: 'Backend Developer · Python Django',
    company: 'Greekslabs Technologies',
    dates: 'Aug 2024 – Oct 2024',
    theme: 'amber',
    icon: 'chart',
    stack: ['Python', 'Django', 'Brokerage APIs'],
    highlights: ['Built backend components for algorithmic trading, integrating brokerage APIs and trading-data workflows.'],
  },
  {
    title: 'Full Stack Django Developer Intern',
    company: 'Skill Haara',
    dates: 'May 2024 – Jul 2024',
    theme: 'sky',
    icon: 'layers',
    stack: ['Django', 'REST APIs', 'JavaScript', 'Bootstrap'],
    highlights: ['Developed REST APIs and full-stack features with Django, HTML, CSS, JavaScript, and Bootstrap.'],
  },
]

export const productionWork = [
  {
    icon: 'server',
    title: 'Cloud deployment & hosting',
    detail: 'Host and deploy Dockerized Python services on Linux. The production CRM uses Nginx for incoming requests, Gunicorn to run Django, and PostgreSQL for application data.',
  },
  {
    icon: 'git',
    title: 'Code & release management',
    detail: 'Manage Git branches, pushes, pulls, and GitLab merge requests. Configure CI/CD pipelines to automate releases to development and production environments.',
  },
  {
    icon: 'activity',
    title: 'Production service maintenance',
    detail: 'Monitor Linux services and application logs, troubleshoot deployment and runtime issues, and maintain background workers powered by Celery and Redis.',
  },
]

export const skills = [
  { icon: 'server', theme: 'violet', title: 'Backend', items: ['Python', 'Django', 'DRF', 'FastAPI', 'REST APIs', 'Microservices'] },
  { icon: 'network', theme: 'teal', title: 'Async & messaging', items: ['Celery', 'Celery Beat', 'Redis', 'Apache Kafka'] },
  { icon: 'bot', theme: 'rose', title: 'AI & automation', items: ['OpenAI API', 'RAG', 'AI chatbots', 'LLM integration'] },
  { icon: 'database', theme: 'sky', title: 'Databases', items: ['PostgreSQL', 'SQLite', 'Query optimization'] },
  { icon: 'cloud', theme: 'amber', title: 'Cloud & production', items: ['Linux hosting', 'Docker', 'Nginx', 'Gunicorn', 'GitLab CI/CD'] },
  { icon: 'shield', theme: 'green', title: 'Security', items: ['JWT', 'OAuth', 'OTP authentication', 'Role-based access'] },
]

export const education = [
  { title: 'Master of Computer Applications', school: 'Bharathiar University', dates: '2021 – 2024' },
  { title: 'Bachelor of Computer Applications', school: 'University of Calicut', dates: '2017 – 2020' },
  { title: 'Diploma in Python', school: 'Livewire CADD Centre' },
]
