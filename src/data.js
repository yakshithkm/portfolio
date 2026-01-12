export const projects = [
  {
    title: 'College Placement Tracker',
    description:
      'Real-time dashboard that reduced coordinator workload by 40%, tracking 300+ student records with automated email reminders, skill-gap analysis, and one-click reports.',
    problem: 'Placement coordinators lost 10+ hours/week managing spreadsheets manually.',
    impact: 'Reduced workload by 40%, increased training completion from 60% → 85%, now used by 3 departments.',
    role: 'Solo developer — full system design, React frontend, Node.js/MongoDB backend, deployed on Render.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Chart.js', 'JWT'],
    github: 'https://github.com/yakshithkm/college-placement-tracker',
    demo: null,
    image: '/projects/placement-tracker.jpg'
  },
  {
    title: 'AI Resume Reviewer',
    description:
      'Automated resume analysis tool that helped 200+ students land interviews by scoring skills against job descriptions and providing tailored improvement suggestions.',
    problem: 'Students struggled to optimize resumes for ATS systems and job requirements.',
    impact: '200+ users, 85% reported improved interview callback rates, average review time reduced from 30min → 2min.',
    role: 'Full-stack developer — React UI, FastAPI backend, OpenAI integration, PostgreSQL database.',
    tech: ['React', 'FastAPI', 'Python', 'OpenAI API', 'PostgreSQL', 'TailwindCSS'],
    github: 'https://github.com/yakshithkm/ai-resume-reviewer',
    demo: null,
    image: '/projects/resume-reviewer.jpg'
  },
  {
    title: 'Event Management System',
    description:
      'Campus event platform managing 50+ events/semester with QR-based attendance tracking, real-time capacity monitoring, and automated certificate generation.',
    problem: 'Manual event registration led to overcrowding and 2-hour certificate processing delays.',
    impact: '1,200+ registrations processed, 95% attendance accuracy, certificate generation automated saving 20 hours/event.',
    role: 'Lead developer in 3-person team — architected backend, implemented QR system, integrated email notifications.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'QR Code API', 'SendGrid'],
    github: 'https://github.com/yakshithkm/event-management',
    demo: null,
    image: '/projects/event-management.jpg'
  },
  {
    title: 'Study Group Finder',
    description:
      'Peer-matching platform connecting 300+ students for collaborative learning based on subjects, schedules, and learning styles.',
    problem: 'Students struggled to find compatible study partners leading to isolated learning.',
    impact: '300+ active users, 150+ study groups formed, 78% reported improved grades and understanding.',
    role: 'Solo developer — designed matching algorithm, built real-time chat, implemented user profiles and scheduling.',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Redis', 'Material-UI'],
    github: 'https://github.com/yakshithkm/study-group-finder',
    demo: null,
    image: '/projects/study-groups.jpg'
  }
]

export const skills = {
  'Frontend': {
    items: ['React', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'TailwindCSS', 'Responsive Design', 'Vite'],
    proficiency: 85
  },
  'Backend': {
    items: ['Node.js', 'Express', 'FastAPI', 'RESTful APIs', 'JWT Authentication', 'WebSockets'],
    proficiency: 80
  },
  'Database': {
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Database Design'],
    proficiency: 75
  },
  'Tools & DevOps': {
    items: ['Git & GitHub', 'VS Code', 'Postman', 'Figma', 'Render', 'CI/CD Pipelines'],
    proficiency: 70
  },
  'AI & Integration': {
    items: ['OpenAI API', 'Python', 'Data Processing', 'Third-party APIs', 'Automation'],
    proficiency: 75
  }
}
