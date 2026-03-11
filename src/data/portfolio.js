// ============================================================
// PORTFOLIO DATA — Single source of truth
// Update this file to change any content on the site
// ============================================================

export const personal = {
  name: 'Naveen Kammampati',
  firstName: 'Naveen',
  lastName: 'Kammampati',
  title: 'Full Stack Developer',
  location: 'Bangalore, India',
  email: 'naveengoud5761@gmail.com',
  phone: '+91 7093582720',
  linkedin: 'https://www.linkedin.com/in/naveen-kammampati-1238a324b',
  github: 'https://github.com/naveenkammampati',
  summary:
    'Full-Stack Developer with 1+ years of experience architecting robust, scalable applications using Java, Spring Boot, and microservices within event-driven frameworks. Proficient in designing secure RESTful APIs with JWT authentication and building responsive React.js frontends that deliver engaging user experiences.',
}

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Middleware Talents Pvt. Ltd.',
    location: 'Bangalore',
    period: 'Aug 2024 – Present',
    bullets: [
      'Designed and developed a cloud-native HR platform supporting multi-country operations, enabling seamless employee management and self-service HR capabilities.',
      'Led adoption of a multi-schema data architecture per server, ensuring secure data isolation and compliance with regional standards.',
      'Built and maintained scalable backend systems using Spring Boot and MySQL, with responsive front-end interfaces in React.js, HTML5, CSS3, and JavaScript.',
      'Designed and implemented RESTful APIs for efficient, secure communication across application layers.',
      'Integrated JWT-based authentication to provide stateless, secure API access across distributed environments.',
      'Implemented Role-Based Access Control (RBAC) frameworks to manage granular data permissions across multiple organizational levels.',
      'Collaborated with cross-functional teams to ensure system scalability, performance optimization, and high availability in multi-tenant environments.',
    ],
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology',
    institution: 'Joginpally B.R Engineering College',
    location: 'Hyderabad',
    period: '2020 – 2023',
  },
]

export const skills = {
  backend: [
    { name: 'Java',        level: 85 },
    { name: 'Spring Boot', level: 82 },
    { name: 'REST APIs',   level: 83 },
    { name: 'Hibernate',   level: 74 },
    { name: 'JDBC',        level: 76 },
    { name: 'Microservices', level: 70 },
  ],
  frontend: [
    { name: 'React.js',    level: 80 },
    { name: 'JavaScript',  level: 78 },
    { name: 'HTML & CSS',  level: 86 },
    { name: 'Tailwind CSS', level: 72 },
  ],
  database: [
    { name: 'MySQL',      level: 79 },
    { name: 'PostgreSQL', level: 65 },
  ],
  tools: [
    { name: 'Git',     icon: '🌿' },
    { name: 'Postman', icon: '🧪' },
    { name: 'Maven',   icon: '📦' },
    { name: 'Swagger', icon: '📋' },
    { name: 'Figma',   icon: '🎨' },
  ],
}

export const projects = [
  {
    id: 'yarihive',
    index: '01',
    title: 'YariHive',
    subtitle: 'Cloud-Native HR Management Platform',
    type: 'Full Stack Web Application',
    status: 'Completed',
    team: '7 Members',
    stack: ['Spring Boot', 'React.js', 'Vite', 'MySQL', 'JWT', 'RBAC', 'REST API'],
    description:
      'A comprehensive cloud-native HR platform that supports multi-country operations. Enables seamless employee management, self-service HR workflows, and compliance with regional data standards through a multi-schema architecture.',
    highlights: [
      'Multi-country employee management with regional data isolation',
      'JWT-based authentication and Role-Based Access Control (RBAC)',
      'Multi-schema database architecture per organization',
      'Self-service HR workflows for leave, attendance, and payroll',
      'Scalable multi-tenant backend with Spring Boot and MySQL',
    ],
    myRole: 'Full Stack Developer — backend APIs, JWT auth, RBAC, React UI components',
  },
  {
    id: 'sramiko',
    index: '02',
    title: 'Sramiko',
    subtitle: 'Contractor & Worker Management Platform',
    type: 'Mobile + Backend Application',
    status: 'Ongoing',
    team: 'Cross-functional Team',
    stack: ['Spring Boot', 'Flutter', 'PostgreSQL', 'REST API'],
    description:
      'An ongoing platform connecting contractors and workers, managing job postings, worker assignments, skill-matching, and payment tracking. Built mobile-first using Flutter for cross-platform reach, backed by a microservices architecture.',
    highlights: [
      'Contractor and worker registration with profile management',
      'Job posting, bidding, and assignment engine',
      'Cross-platform Flutter mobile application',
      'Microservices backend architecture for scalability',
      'Real-time worker-contractor matching workflows',
    ],
    myRole: 'Backend Developer — Spring Boot services, PostgreSQL schema design, REST APIs',
  },
]

export const navLinks = [
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Contact',    href: '#contact'    },
]
