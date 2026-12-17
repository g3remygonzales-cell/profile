// All site content lives here. Edit this file (and projects.json) to update the site.
import projectsJson from './projects.json';

export const profile = {
  name: 'Geremy Gonzales',
  fullName: 'Geremy Garlito Gonzales',
  title: 'Senior Front-end Web Developer',
  roles: ['Senior Front-end Web Developer', 'UI/UX Implementer', 'WordPress & Webflow Specialist', 'React & TypeScript Developer'],
  location: 'Iloilo City, Philippines',
  email: 'g3remy.gonzales@gmail.com',
  linkedin: 'https://www.linkedin.com/in/geremy-gonzales-b52984114/',
  summary:
    'Experienced Senior Front-end Web Developer with 13+ years of experience in designing, developing, testing, and maintaining software applications. Strong expertise in front-end technologies, UI/UX implementation, API integration, and collaborating with cross-functional teams to deliver scalable, user-focused solutions. Adept at building clean, maintainable code and optimizing application performance to meet business and user needs.',
};

export const stats = [
  { value: 13, suffix: '+', label: 'Years of experience' },
  { value: 80, suffix: '+', label: 'Websites delivered' },
  { value: 3, suffix: '', label: 'Companies' },
  { value: 40, suffix: '+', label: 'Tools & technologies' },
];

export const skillGroups = [
  {
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3 / Sass', 'PHP', 'Python', 'Ruby'],
  },
  {
    title: 'Frameworks & Platforms',
    items: ['React JS', 'Angular JS', 'Node.js', 'Laravel', 'Bootstrap', 'WordPress', 'Webflow', 'Joomla', 'Mailchimp', 'n8n'],
  },
  {
    title: 'Tooling & Workflow',
    items: ['Git', 'GitHub', 'Bitbucket', 'npm', 'Yarn', 'Docker', 'Vite', 'Webpack', 'VS Code', 'Claude AI', 'Jira', 'Trello', 'Confluence', 'Asana'],
  },
  {
    title: 'Databases',
    items: ['MySQL', 'SQL Server', 'MariaDB', 'MongoDB'],
  },
  {
    title: 'Practices',
    items: ['API Integration', 'Debugging', 'System Design', 'Agile (Scrum / Kanban)', 'SDLC', 'QA & Testing', 'Performance Optimization'],
  },
];

export const experience = [
  {
    role: 'Senior Front-end Web Developer',
    company: 'Allnex Construction and Development Corporation',
    place: 'Mandurriao, Iloilo City',
    period: 'Feb 2026 — Present',
    type: 'Full-time',
    points: [
      'Develop and maintain software applications',
      'Perform debugging and system optimization',
      'Manage databases and ensure data integrity',
      'Collaborate with cross-functional teams',
    ],
  },
  {
    role: 'Senior Front-end Web Developer',
    company: 'Project Assistant — Huey Digital, OPC',
    place: 'Iloilo Business Park, Iloilo City',
    period: 'Mar 2015 — Jan 2026',
    type: 'Full-time',
    points: [
      'Developed software solutions and client websites across many industries',
      'Maintained and enhanced existing applications',
      'Performed system testing and debugging',
      'Integrated APIs and managed databases',
      'Prepared technical documentation',
    ],
  },
  {
    role: 'Junior Front-end Web Developer',
    company: 'I-River Integrated Solutions, Inc.',
    place: 'Molo, Iloilo City',
    period: 'May 2013 — Feb 2015',
    type: 'Full-time',
    points: [
      'Communicated with clients and translated requirements into specifications',
      'Wrote, maintained and updated code to meet system requirements and design',
      'Built and managed sites on WordPress and Joomla',
      'Researched and evaluated technologies best suited for each system',
      'Wrote documentation and operational procedures',
    ],
  },
  {
    role: 'On-the-job Training',
    company: 'I-River Integrated Solutions, Inc.',
    place: 'Molo, Iloilo City',
    period: 'Apr 2012 — May 2012',
    type: '162 hours',
    points: [
      'Assisted in software and website development projects',
      'Debugged and tested applications',
      'Maintained computer systems, networks and databases',
      'Provided technical support to employees',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Science in Computer Science',
  school: 'University of San Agustin',
  period: '2009 — 2013',
};

export type Project = (typeof projectsJson)[number];
export const projects: Project[] = projectsJson;
export const projectCategories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
