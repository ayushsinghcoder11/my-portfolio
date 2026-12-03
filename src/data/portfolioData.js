// Single source of truth. Edit here; all pages update. Add `github` / `demo` URLs to a project to show its buttons.
export const profile = {
  name: 'Ayush Singh',
  title: 'Junior Software Engineer | Java Full Stack Developer',
  heroRole: 'Junior Software Engineer & Java Full Stack Developer',
  location: 'Mirzapur, Uttar Pradesh, India',
  email: 'ayushsinghcoder11@gmail.com',
  phone: '+91 9511140928',
  linkedin: 'https://www.linkedin.com/in/ayushsinghcoder',
  github: 'https://github.com/ayushsinghcoder11',
  website: 'https://my-portfolio-one-gilt-ttfd260nsb.vercel.app/',
  company: 'Softpro India Computer Technologies (P) Ltd.',
  companyLocation: 'Lucknow, Uttar Pradesh',
  intro: 'I build practical, responsive, and user-friendly web applications using Java, Spring Boot, REST APIs, MySQL, and modern frontend technologies. Passionate about software development, problem-solving, and continuous learning.',
  highlights: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'REST APIs'],
  about: [
    'I am Ayush Singh, a Junior Software Engineer specializing in Java Full Stack Development. I have practical experience in Java-based software development, backend engineering, REST API development, database management, and frontend integration.',
    'My development experience includes working with Java, Spring Boot, Spring MVC, Spring Security, JDBC, MySQL, HTML, CSS, JavaScript, Bootstrap, and React.js.',
    'Throughout my professional journey at Softpro India Computer Technologies, I have gained experience through internships, technical training, apprenticeship, and software development responsibilities.',
    'I enjoy learning new technologies, solving programming problems, and developing practical applications that address real-world requirements.',
  ],
  goals: ['Java-based software engineering', 'Backend development', 'Full-stack application development', 'REST API architecture', 'Database management', 'Building scalable and maintainable applications', 'Continuous technical improvement'],
  softSkills: ['Communication', 'Leadership', 'Public Speaking', 'Teamwork', 'Time Management'],
};

export const skills = [
  { title: 'Programming Languages', icon: 'code', group: 'Languages & Backend',
    summary: 'Core languages used across backend services, scripting, and web apps.',
    items: ['Java', 'Core Java', 'JavaScript', 'Python', 'C'] },
  { title: 'Backend Development', icon: 'server', group: 'Languages & Backend',
    summary: 'Server-side architecture, security, and RESTful services in Java & Spring.',
    items: ['Collection Framework', 'Spring Framework', 'Spring Boot', 'Spring MVC', 'Spring Security', 'JDBC', 'REST APIs', 'RESTful Web Services'] },
  { title: 'Frontend Development', icon: 'layout', group: 'Frontend',
    summary: 'Responsive user interfaces built with modern web standards and React.',
    items: ['HTML5', 'CSS3', 'Bootstrap', 'React.js'] },
  { title: 'Database', icon: 'database', group: 'Data & Tools',
    summary: 'Relational schema design, queries, and persistent data management.',
    items: ['MySQL', 'SQL'] },
  { title: 'Development Tools', icon: 'wrench', group: 'Data & Tools',
    summary: 'Version control, build automation, and API testing workflow.',
    items: ['Git', 'GitHub', 'Maven', 'Postman'] },
  { title: 'Technical Concepts', icon: 'brain', group: 'Concepts',
    summary: 'Engineering practices for full-stack integration and maintainable code.',
    items: ['Object-Oriented Programming (OOP)', 'API Design', 'Backend Engineering', 'Frontend-Backend Integration', 'Testing', 'Debugging', 'Database Management'] },
];

export const projects = [
  { id: 'tech-bazaar', title: 'Tech Bazaar', category: 'E-commerce Web Application', icon: 'cart',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Java', 'Spring Boot'],
    demo: 'https://techbazaar-d3dn.onrender.com',
    desc: 'Tech Bazaar is a responsive e-commerce web application developed as part of my apprenticeship project.',
    contributions: ['Contributed to the development of a responsive e-commerce application.', 'Worked on product listing modules.', 'Contributed to user management functionality.', 'Implemented assigned backend API modules.', 'Participated in application integration.'] },
  { id: 'online-test-platform', title: 'Online Test & Free Internship Platform', category: 'Full Stack Web Application', icon: 'exam',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Java', 'Spring Boot', 'JWT Authentication'],
    desc: 'Designed and developed a responsive full-stack web application for online testing and internship management.',
    contributions: ['Designed and developed a responsive interface.', 'Implemented JWT-based user authentication.', 'Integrated Spring Boot REST APIs.', 'Established frontend-backend communication.', 'Contributed to application functionality and integration.'] },
  { id: 'face-attendance', title: 'Attendance System via Face Recognition', category: 'Face Recognition Application', icon: 'face',
    tech: ['Python', 'Django', 'OpenCV', 'NumPy', 'MySQL'],
    desc: 'Built a webcam-based attendance management application using OpenCV for real-time face detection and recognition.',
    contributions: ['Developed webcam-based face detection and recognition functionality.', 'Integrated MySQL for student record management.', 'Used NumPy for numerical processing.'] },
  { id: 'developer-portfolio', title: 'Developer Portfolio', category: 'Frontend Web Application', icon: 'globe',
    tech: ['React.js', 'React Router', 'Vite', 'CSS3', 'Responsive Design'],
    demo: 'https://my-portfolio-one-gilt-ttfd260nsb.vercel.app/',
    desc: 'Personal developer portfolio built with React and Vite to showcase my projects, technical skills, experience, and resume.',
    contributions: ['Built a multi-page SPA using React Router with dark and light theme support.', 'Designed responsive equal-height grid layouts, category skill filters, and project detail modals.', 'Configured production deployment on Vercel with downloadable resume support.'] },
];

export const experience = [
  { role: 'Junior Software Engineer', period: 'June 2026 – Present', current: true,
    points: ['Work across backend and frontend development.', 'Contribute to API design and application integration.', 'Work with Java and Spring technologies for backend engineering.', 'Contribute to database management.', 'Perform testing and debugging.', 'Use version control in software development workflows.'] },
  { role: 'Junior Software Developer', period: 'January 2026 – June 2026',
    points: ['Worked on software development activities involving Spring MVC and Spring Security.', 'Contributed to application development and integration.', 'Worked across backend, database, and frontend components.'] },
  { role: 'Representative', period: 'November 2025 – December 2025',
    points: ['Supported team coordination.', 'Assisted with communication.', 'Applied leadership and public-speaking skills.'] },
  { role: 'Trainee – Java Development', period: 'July 2025 – November 2025',
    points: ['Gained practical experience with JDBC and MySQL.', 'Developed foundational Java development and database connectivity skills.'] },
  { role: 'Summer Intern', period: 'July 2024 – September 2024',
    points: ['Gained practical exposure to the Spring Framework.', 'Worked with MySQL.', 'Participated in software development internship activities.'] },
];

export const education = [
  { role: 'B.Tech – Computer Science and Engineering', org: 'Jahangirabad Institute of Technology', period: 'July 2025 – July 2028', current: true, points: ['Status: Currently Pursuing'] },
  { role: 'Diploma – Information Technology', org: 'Government Polytechnic, Mirzapur, Uttar Pradesh', period: 'September 2022 – July 2025', points: ['Result: 80%', 'Achievement: First Division with Honours'] },
  { role: 'High School', org: 'Satyam Children Academy', period: 'July 2021 – July 2022', points: ['Result: 72.6%'] },
];

export const awards = [
  { title: 'Best Performance Award', org: 'Softpro India Computer Technologies (P) Ltd.', year: '2024' },
  { title: 'Bureau of Indian Standards Recognition', org: 'Government Polytechnic, Mirzapur', year: '2024' },
];
