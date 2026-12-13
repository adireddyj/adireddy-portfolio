// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Adi Reddy Jakkireddy',
  shortName: 'Adi Reddy',
  initials: 'AR',
  title: 'Senior Full-Stack Engineer',
  location: 'Hyderabad, India',
  email: 'adireddyjakkireddy@gmail.com',
  phone: '+91 7075794115',
  showPhone: false, // set to true to show your phone number on the site
  linkedin: 'https://www.linkedin.com/in/adi-reddy-jakkireddy-b30a81163/',
  github: 'https://github.com/adireddyj',
  resume: import.meta.env.BASE_URL + 'Adi_Reddy_Jakkireddy_Resume.pdf',
  available: 'Open to remote roles & contracts',
  roles: [
    'Full-Stack Engineer',
    'Angular & React Specialist',
    'Node.js / NestJS Developer',
    'React Native Builder',
    '3D Web Tinkerer',
  ],
  intro:
    'I build scalable web apps, real-time systems and interactive 3D experiences — from pixel-perfect Angular and React frontends to secure Node.js, Python and Java backends shipped through CI/CD to AWS.',
}

export const about = {
  paragraphs: [
    'I’m a full-stack software engineer with 8 years of experience designing, developing and maintaining scalable web applications and backend services.',
    'My strongest ground is the frontend — Angular, React, TypeScript and Three.js — with deep experience in reusable library development, application modernization and interactive 2D/3D product personalization.',
    'On the backend I build REST APIs and services with Node.js, NestJS, Python (FastAPI) and Java (Spring Boot), harden servers against common attacks, and ship through CI/CD pipelines to AWS. I also build cross-platform mobile apps with React Native and Expo, and I use AI tools like Claude every day to deliver faster.',
  ],
  stats: [
    { value: '8+', label: 'Years building software' },
    { value: '10→21', label: 'Angular versions migrated' },
    { value: '5+', label: 'Spring Boot apps upgraded' },
    { value: '3', label: 'Platforms: web, mobile, 3D' },
  ],
}

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'layout',
    color: '#7cffcb',
    items: ['Angular', 'React', 'TypeScript', 'JavaScript (ES6+)', 'RxJS', 'Three.js', 'HTML5', 'CSS3 / SCSS'],
  },
  {
    title: 'Backend',
    icon: 'server',
    color: '#38bdf8',
    items: ['Node.js', 'NestJS', 'Express.js', 'Python (FastAPI)', 'Java (Spring Boot)', 'REST APIs', 'MongoDB', 'PostgreSQL'],
  },
  {
    title: 'Mobile',
    icon: 'phone',
    color: '#ff7a59',
    items: ['React Native', 'Expo', 'Expo Router', 'In-app purchases (Android)', 'Payment gateways'],
  },
  {
    title: 'Infrastructure',
    icon: 'cloud',
    color: '#c4b5fd',
    items: ['AWS', 'GCP', 'Docker', 'Nginx', 'CI/CD pipelines', 'Auth & access control', 'Web security'],
  },
  {
    title: 'Real-Time',
    icon: 'bolt',
    color: '#fde047',
    items: ['WebRTC', 'Socket.IO', 'WebSocket', 'Twilio'],
  },
  {
    title: 'AI-Assisted Dev',
    icon: 'spark',
    color: '#f0abfc',
    items: ['Claude', 'GitHub Copilot', 'AI chatbots', 'Code generation & refactoring'],
  },
]

export const experience = [
  {
    company: 'ValueLabs Solutions',
    role: 'Senior Software Engineer',
    period: 'May 2022 — Present',
    location: 'Hyderabad, India',
    color: '#7cffcb',
    points: [
      'Built an interactive e-commerce product personalization app with React, Three.js and Canvas, letting users customize and visualize products in real time.',
      'Architected reusable UI components and custom libraries adopted across multiple project teams.',
      'Led the modernization of legacy Angular apps and libraries from Angular 10 to Angular 21.',
      'Built REST APIs in Python (FastAPI) and Java (Spring Boot), and migrated 5+ Spring Boot apps through major version upgrades.',
      'Created CI/CD pipelines deploying to AWS, and added layered backend security against unauthorized access and common attacks.',
      'Built a real-time communication portal using Socket.IO.',
    ],
    tags: ['Angular', 'React', 'Three.js', 'FastAPI', 'Spring Boot', 'AWS', 'Socket.IO'],
  },
  {
    company: 'HiddenBrains Infotech',
    role: 'Software Engineer',
    period: 'Jan 2019 — May 2022',
    location: 'Ahmedabad, India',
    color: '#38bdf8',
    points: [
      'Developed responsive web applications with Angular, TypeScript, HTML5 and CSS3.',
      'Implemented real-time voice calling, video calling and instant messaging with Twilio and Socket.IO for a student–mentor platform.',
      'Built REST APIs and CRUD backend services powering frontend applications.',
      'Designed and implemented most of the UI/UX independently, speeding up feature delivery.',
    ],
    tags: ['Angular', 'TypeScript', 'Twilio', 'Socket.IO', 'REST APIs'],
  },
]

export const projects = [
  {
    title: 'Real-Time Chat & Calling App',
    tagline: 'WhatsApp-style messaging with voice & video calls',
    description:
      'A cross-platform messaging app where users chat in real time and make one-to-one voice and video calls. Real-time chat over Socket.IO, peer-to-peer calling over WebRTC, with a NestJS backend and PostgreSQL.',
    tags: ['React Native', 'Expo', 'NestJS', 'PostgreSQL', 'Socket.IO', 'WebRTC'],
    accent: '#7cffcb',
    icon: 'chat',
    featured: true,
    link: 'https://github.com/adireddyj',
  },
  {
    title: '3D Product Personalization',
    tagline: 'Professional project · ValueLabs',
    description:
      'An interactive e-commerce experience for customizing and visualizing a diverse range of products in real time, rendered in the browser with Three.js and Canvas.',
    tags: ['React', 'Three.js', 'Canvas', 'TypeScript'],
    accent: '#38bdf8',
    icon: 'cube',
  },
  {
    title: 'AI Chatbots',
    tagline: 'Built with Claude and other AI tools',
    description:
      'Conversational assistants built using Claude and other AI tools, exploring prompt design, tool use and practical automation.',
    tags: ['Claude', 'LLMs', 'Node.js', 'Python'],
    accent: '#f0abfc',
    icon: 'spark',
    link: 'https://github.com/adireddyj',
  },
  {
    title: 'Mobile App Suite',
    tagline: 'End-to-end mobile products',
    description:
      'Several end-to-end mobile applications covering the mobile UI, NestJS REST APIs and PostgreSQL data models, including payments and in-app purchases.',
    tags: ['React Native', 'Expo Router', 'NestJS', 'PostgreSQL'],
    accent: '#ff7a59',
    icon: 'phone',
    link: 'https://github.com/adireddyj',
  },
]

export const education = [
  {
    degree: 'B.Tech — Information Technology',
    school: 'QIS College of Engineering & Technology, Ongole (JNTUK)',
    year: '2019',
  },
  { degree: 'Intermediate (12th)', school: 'Sri Chaitanya Junior College (BIEAP)', year: '2015' },
  { degree: 'SSC (10th)', school: 'Harsha High School (BSEAP)', year: '2013' },
]

export const languages = ['English', 'Telugu', 'Hindi']

// Tech labels that orbit the 3D avatar in the hero
export const orbitTech = [
  { label: 'Angular', color: '#ff5c7a' },
  { label: 'React', color: '#38bdf8' },
  { label: 'Node.js', color: '#7cffcb' },
  { label: 'NestJS', color: '#ff7a59' },
  { label: 'Python', color: '#fde047' },
  { label: 'AWS', color: '#ffb347' },
  { label: 'Three.js', color: '#e8edf5' },
  { label: 'Expo', color: '#c4b5fd' },
]
