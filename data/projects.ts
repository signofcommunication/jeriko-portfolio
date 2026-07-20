export interface Project {
  company: string
  role: string
  period: string
  location: string
  summary: string
  tags: string[]
}

export interface ExperienceExtra {
  title: string
  org: string
  detail: string
}

export const projects: Project[] = [
  {
    company: 'Clems Grafter Creative',
    role: 'Full Stack Engineer',
    period: 'Dec 2025 — Present',
    location: 'Jakarta, Indonesia',
    summary:
      'Shipping production web systems for clients — clean interfaces, solid backends, and delivery that holds up under real use.',
    tags: ['Vue', 'Nuxt', 'Full Stack'],
  },
  {
    company: 'PT GAWS Inti Solusi',
    role: 'Frontend Developer',
    period: 'Oct 2024 — Oct 2025',
    location: 'Indonesia',
    summary:
      'Built and refined frontends with consistent UX, collaborating closely with design and product stakeholders.',
    tags: ['Frontend', 'UI', 'Vue'],
  },
  {
    company: 'Nica Store',
    role: 'Back End Developer',
    period: 'Sep 2022 — Dec 2022',
    location: 'Purwokerto',
    summary:
      'Developed a full-stack MERN admin platform and worked with designers to keep experiences thoughtful and consistent.',
    tags: ['MERN', 'Admin', 'Full Stack'],
  },
  {
    company: 'Smart Agriculture Research',
    role: 'Publication',
    period: 'IoT · Hydroponics',
    location: 'Research',
    summary:
      'Temperature and humidity monitoring in hydroponic cultivation based on Internet of Things — dataset development for smart agriculture.',
    tags: ['IoT', 'Dataset', 'Research'],
  },
]

export const experienceExtras: ExperienceExtra[] = [
  {
    title: 'Information Technology Intern',
    org: 'Matana University',
    detail: 'Software updates, network improvements, and campus technology projects.',
  },
  {
    title: 'Multimedia Coach',
    org: 'PT Digikidz Indonesia',
    detail: 'Taught coding (Scratch) and robotics (Arduino, LEGO) at international schools across Jakarta.',
  },
]

export const education = {
  school: 'Matana University',
  degree: 'Bachelor of Computer Science',
  period: '2023 — 2027',
}
