export const profile = {
  name: 'Sara Shaik',
  firstName: 'Sara',
  monogram: 'SS',
  role: 'Computer Science & Engineering Student',
  tagline: 'Aspiring Software Developer.',
  intro:
    'A motivated, detail-oriented software developer with a strong foundation in programming, data structures, and problem-solving. Passionate about building efficient, user-friendly applications and continually learning new technologies.',
  email: 'sara958111@gmail.com',
  phone: '9032948100',
  location: 'Vempalli, 516329',
  socials: {
    linkedin: 'https://linkedin.com/in/sarashaik123',
  },
  aboutImage:
    'https://images.pexels.com/photos/6195663/pexels-photo-6195663.jpeg?auto=compress&cs=tinysrgb&w=900',
};

export const aboutCards = [
  { label: 'Education', value: 'B.Tech CSE, 2023–2027' },
  { label: 'Focus Areas', value: 'Programming & web development' },
  { label: 'Strengths', value: 'Problem-solving & collaboration' },
  { label: 'Based In', value: 'Vempalli, 516329' },
];

export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: 'code',
    skills: [
      { name: 'C', note: 'Programming' },
      { name: 'Python', note: 'Programming' },
      { name: 'Java', note: 'Programming' },
      { name: 'JavaScript', note: 'Web development' },
    ],
  },
  {
    title: 'Web Development',
    icon: 'layout',
    skills: [
      { name: 'HTML', note: 'Web development' },
      { name: 'CSS', note: 'Web development' },
    ],
  },
  {
    title: 'Database & Tools',
    icon: 'database',
    skills: [
      { name: 'SQL', note: 'Database querying' },
      { name: 'MySQL', note: 'Database' },
      { name: 'Git & GitHub', note: 'Version control' },
      { name: 'VS Code', note: 'Development' },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  category: string;
  stack: string[];
  image: string;
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Personal Portfolio Website',
    description:
      'A responsive portfolio website showcasing skills, projects, and contact information.',
    category: 'Web Development',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image:
      'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true,
  },
  {
    title: 'Student Management System',
    description:
      'A web application for managing student records with create, read, update, and delete operations.',
    category: 'Web Application',
    stack: ['Python', 'MySQL'],
    image:
      'https://images.pexels.com/photos/159299/graphic-design-studio-tracfone-programming-html-159299.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true,
  },
  {
    title: 'To-Do List Application',
    description:
      'A simple, interactive to-do list app with local storage functionality.',
    category: 'Web Development',
    stack: ['JavaScript', 'HTML', 'CSS', 'Local Storage'],
    image:
      'https://images.pexels.com/photos/136320/pexels-photo-136320.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export const projectCategories = [
  'All',
  ...Array.from(new Set(projects.map((project) => project.category))),
];

export const education = [
  {
    title: 'B.Tech in Computer Science and Engineering',
    place: 'KLM College for Women',
    period: '2023–2027',
    detail: '',
  },
  {
    title: 'Intermediate (MPC)',
    place: 'Devi Junior College',
    period: '2021–2023',
    detail: '',
  },
  {
    title: 'SSC',
    place: 'Vijaya Bharathi High School',
    period: '2020–2021',
    detail: '',
  },
];

export const certifications = [
  'English Language for Competitive Exams — NPTEL',
  'Quantum Fundamentals Program — Protronics (2025–2026)',
];

export const achievements = [
  {
    title: 'Coding Challenges & Hackathons',
    period: '',
    detail: 'Actively participated in coding challenges and hackathons.',
  },
  {
    title: 'Project-Based Learning',
    period: '',
    detail: 'Completed multiple projects and consistently improved problem-solving skills.',
  },
  {
    title: 'Online Programs',
    period: '',
    detail: 'Certified in multiple online programs related to programming and technologies.',
  },
];
