export interface StatItem {
  value: number;
  decimals: number;
  label: string;
  display: string;
}

export interface ExperienceItem {
  year: string;
  company: string;
  role: string;
  duration: string;
  bullets: string[];
}

export interface CapabilityItem {
  title: string;
  items: string[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  detail: string;
}

export const personalInfo = {
  name: 'Hirva Kansara',
  role: 'Backend Developer · AI/ML & Computer Vision Enthusiast',
  tagline:
    'I build backend systems that stay fast under load, secure under access control, and reliable in production.',
  badge: 'B.Tech CSBS, PDEU',
  email: 'hirvakansara36@gmail.com',
  phone: '+91 99043 14468',
  phoneHref: 'tel:+919904314468',
  githubUsername: 'hirvak',
  github: 'https://github.com/hirvak',
  // TODO: Confirm or update LinkedIn URL
  linkedin: 'https://linkedin.com/in/hirva-kansara-b901392b2',
  // TODO: Replace /public/resume.pdf with latest resume if needed
  resumePath: '/resume.pdf',
  footerTagline: 'Backend systems, applied ML, and reliable APIs.',
};

export const statsData: StatItem[] = [
  { value: 9.27, decimals: 2, label: 'Current CGPA', display: '9.27' },
  { value: 9.53, decimals: 2, label: 'Diploma', display: '9.53' },
  { value: 2, decimals: 0, label: 'Internships', display: '2' },
  { value: 6, decimals: 0, label: 'Projects', display: '6' },
];

export const educationData = [
  {
    institution: 'PDEU (B.Tech CSBS)',
    detail: '3rd year, semester 5',
  },
  {
    institution: 'R.C. Technical Institute',
    detail: 'Diploma in Engineering',
  },
];

export const roadmapLine = {
  now: 'async REST APIs, relational models, CV integration',
  next: 'LLM agents, async worker queues, caching (Redis)',
  goal: 'high-throughput backend infrastructure, distributed services, scalable AI services',
};

export const experiencesData: ExperienceItem[] = [
  {
    year: '2026',
    company: 'Techify Solutions',
    role: 'AI/ML Intern',
    duration: '2 months',
    bullets: [
      'Built async FastAPI REST endpoints for backend services.',
      'Automated Python data-processing pipelines for model inputs.',
    ],
  },
  {
    year: '2025',
    company: 'Brainybeam Technologies',
    role: 'Data Science & ML Intern',
    duration: '45 days',
    bullets: [
      'Cleaned raw datasets and prepared feature pipelines for ML models.',
      'Trained and evaluated baseline regression models for trend predictions.',
    ],
  },
];

export const coreCapabilities: CapabilityItem[] = [
  {
    title: 'Backend API engineering',
    items: ['FastAPI', 'Pydantic', 'REST'],
  },
  {
    title: 'Computer vision and ML',
    items: ['YOLOv8', 'OpenCV', 'TensorFlow'],
  },
  {
    title: 'Relational data modelling',
    items: ['PostgreSQL', 'SQLAlchemy', 'SQL'],
  },
  {
    title: 'Auth and tooling',
    items: ['JWT', 'Passlib', 'React', 'RBAC'],
  },
];

export const skillsWallRows: string[][] = [
  ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Docker', 'C++', 'Flask'],
  ['MongoDB', 'SQL', 'TypeScript', 'AWS', 'TensorFlow', 'NumPy', 'Pandas'],
  ['Scikit-learn', 'GitHub', 'VS Code', 'OpenCV', 'Seaborn', 'JavaScript'],
  ['MERN Stack', 'Postman', 'YOLOv8', 'Matplotlib', 'HTML', 'CSS', 'Git'],
  ['Azure', 'C', 'Streamlit', 'Jupyter Notebook', 'JWT', 'REST APIs'],
];

export const skillsGroups: SkillGroup[] = [
  {
    group: 'Backend',
    items: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'JWT'],
  },
  {
    group: 'Data',
    items: ['PostgreSQL', 'SQL', 'MongoDB', 'NumPy', 'Pandas', 'Seaborn', 'Matplotlib', 'Streamlit'],
  },
  {
    group: 'AI/ML and vision',
    items: ['TensorFlow', 'Scikit-learn', 'OpenCV', 'YOLOv8', 'Machine Learning', 'AI Fundamentals', 'Computer Vision'],
  },
  {
    group: 'Languages',
    items: ['Python', 'C++', 'C', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'MERN Stack'],
  },
  {
    group: 'Tools and cloud',
    items: ['Docker', 'AWS', 'Azure', 'Git', 'GitHub', 'VS Code', 'Postman', 'Jupyter Notebook'],
  },
  {
    group: 'Learning',
    items: ['CI/CD with Jenkins', 'Deep learning and computer vision (YOLOv8 fine-tuning)'],
  },
  {
    group: 'CS fundamentals',
    items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'COA', 'DAA'],
  },
];

export const achievementsData: AchievementItem[] = [
  {
    title: 'Rank 45 in DDCET 2025',
    detail: 'Gujarat state competitive exam',
  },
  {
    title: 'Odoo Hackathon',
    detail: 'National finalist',
  },
  {
    title: 'BREACH Hackathon',
    detail: 'Anirveda PDEU technical challenge, participant',
  },
  {
    title: 'Dynavec contributor',
    detail: 'AWS vector database',
  },
];

export const dynavecHighlight = {
  repoFullName: 'codeforstartups/dynavec',
  name: 'Dynavec',
  blurb: 'Open-source serverless hybrid vector database for AWS',
  tags: [
    'hash determinism',
    'UTC timestamps',
    'Unicode handling',
    'metadata validation',
    'edge cases',
  ],
  repoUrl: 'https://github.com/codeforstartups/dynavec',
};
