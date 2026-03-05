import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

// ============ DATA ============
const CONTACT = {
  email: 'thejathangavel05@gmail.com',
  phone: '+91 6379223691',
  linkedin: 'https://www.linkedin.com/in/thejaa-s-564b08257/',
  github: 'https://github.com/thejathangavel',
  resume: '/resume.pdf',
};

const NAV_ITEMS = ['About Me', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];

const INTERNSHIPS = [
  {
    id: 1,
    role: 'Machine Learning Developer Intern',
    company: 'Codebind Technologies, Coimbatore',
    duration: 'June – July 2024',
    type: 'ML / AI',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter', 'ML Models'],
    points: [
      'Gathered and analyzed end-to-end project requirements for machine learning-based product solutions, working closely with senior engineers and domain experts.',
      'Designed and built classification and regression pipelines using Python, Scikit-learn, Pandas, and NumPy to solve real-world business problems.',
      'Performed comprehensive data preprocessing — handling missing values, outlier detection, feature scaling, and categorical encoding to improve model reliability.',
      'Conducted feature engineering and selection experiments to identify the most impactful variables, improving prediction accuracy by up to 18%.',
      'Implemented hyperparameter tuning using Grid Search and Randomized Search CV to optimize model performance across cross-validation folds.',
      'Built and maintained Jupyter Notebook-based experimentation workflows for model evaluation, confusion matrices, ROC curves, and performance reports.',
      'Optimized training pipelines to reduce computation time and resource usage, enabling faster iteration cycles.',
      'Presented findings and metrics to the team via clear visualizations using Matplotlib and Seaborn.',
    ],
  },
  {
    id: 2,
    role: 'Software Developer Intern',
    company: 'Caldim Engineering',
    duration: 'Jan – Mar 2024',
    type: 'Full Stack / Backend',
    tags: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Agile', 'Python'],
    points: [
      'Developed and maintained backend modules for an internal steel detailing management system using Java and Spring Boot.',
      'Designed and implemented RESTful APIs for CRUD operations, file handling, and real-time data updates consumed by the frontend.',
      'Engineered MySQL database schemas for storing project data including transmittals, drawings, approvals, and user roles with proper indexing.',
      'Built a PDF extraction module using Python to auto-parse drawing metadata (title, revision, date) from uploaded engineering documents.',
      'Implemented role-based access control (RBAC) with a permission matrix to manage user rights across Admin, Engineer, and Viewer roles.',
      'Assisted in debugging and performance optimization of API response times, reducing average latency by identifying N+1 query issues.',
      'Collaborated with cross-functional teams during weekly Agile sprint planning, daily standups, and sprint review meetings.',
      'Maintained clean, documented code with version control using Git, following feature-branch workflow and PR reviews.',
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    title: 'Smart Inventory Optimization & Tracking System',
    duration: 'Feb – May 2025',
    ongoing: false,
    points: [
      'Designed a smart inventory system for MSMEs to automate stock tracking and cut manual errors.',
      'Built backend using Java, Spring Boot, and REST APIs with clean MVC architecture.',
      'Integrated SQLite for lightweight, zero-config database management.',
      'Implemented predictive analytics to forecast inventory demand and trigger reorder alerts.',
      'Achieved 25–30% improvement in inventory turnover efficiency.',
      'Built a real-time visibility dashboard for management-level business decisions.',
    ],
  },
  {
    id: 2,
    title: 'Intravenous (IV) Bag Monitoring System',
    duration: 'Jan – May 2024',
    ongoing: false,
    points: [
      'Developed an automated monitoring system to track IV fluid levels in hospital settings.',
      'Designed alert logic to notify nurses when fluid levels drop critically low.',
      'Reduced manual monitoring effort and improved nurse response efficiency.',
      'Improved patient safety by providing continuous, automated drip tracking.',
      'Built using embedded system concepts integrated with a software monitoring layer.',
    ],
  },
  {
    id: 3,
    title: 'Email Parser System',
    duration: 'Ongoing',
    ongoing: true,
    points: [
      'Automated email parser to extract, classify, and structure relevant data continuously.',
      'Implemented NLP-based text classification for intelligent email categorization.',
      'Integrated with backend to persist parsed data into structured database tables.',
      'Significantly reduced manual data entry effort and processing time.',
    ],
  },
  {
    id: 4,
    title: 'Steel Detailing Project App (Caldim)',
    duration: 'Ongoing',
    ongoing: true,
    points: [
      'Building a full-stack web application for Caldim Engineering in the steel detailing domain.',
      'Developed transmittal logs, approval dashboards, and revision history modules.',
      'Implemented secure role-based authentication and project-level permission assignments.',
      'Built PDF extraction pipeline to auto-parse drawing metadata from uploaded files.',
    ],
  },
];

const TECH_SKILLS = [
  { emoji: '☕', label: 'Java' },
  { emoji: '🐍', label: 'Python' },
  { emoji: '🌿', label: 'Spring Boot' },
  { emoji: '🔗', label: 'REST APIs' },
  { emoji: '🗄️', label: 'MySQL' },
  { emoji: '💾', label: 'SQLite' },
  { emoji: '🐙', label: 'Git & GitHub' },
  { emoji: '📊', label: 'Pandas' },
  { emoji: '🔢', label: 'NumPy' },
  { emoji: '🤖', label: 'Scikit-learn' },
  { emoji: '📓', label: 'Jupyter Notebook' },
  { emoji: '🛠️', label: 'VS Code' },
];

const CORE_CONCEPTS = [
  { label: 'Object-Oriented Programming', pct: 90 },
  { label: 'Database Management (DBMS)', pct: 85 },
  { label: 'Machine Learning', pct: 80 },
  { label: 'SDLC & Agile Methodology', pct: 88 },
  { label: 'Backend Development', pct: 85 },
  { label: 'RESTful API Design', pct: 83 },
];

const SOFT_SKILLS = [
  { emoji: '🧩', label: 'Problem Solving' },
  { emoji: '🤝', label: 'Team Collaboration' },
  { emoji: '🔄', label: 'Adaptability' },
  { emoji: '💬', label: 'Communication' },
  { emoji: '📅', label: 'Time Management' },
  { emoji: '📐', label: 'Analytical Thinking' },
];

const EDUCATION = [
  { degree: 'B.E. Computer Science & Engineering', institution: 'Dr. Mahalingam College of Engineering and Technology, Pollachi', duration: '2022 – 2026', score: 'CGPA: 9.07/10' },
  { degree: 'HSC (Class XII)', institution: 'State Board', duration: '2022', score: '93%' },
  { degree: 'SSLC (Class X)', institution: 'State Board', duration: '2020', score: '98.2%' },
];

const CERTIFICATIONS = [
  'HackerRank Java (Basic) – Feb 2025',
  'B2 Certification in Cambridge English – Aug 2025',
  'Joy of Computing using Python',
  'Introduction to MS Excel',
];

const ACHIEVEMENTS = ['🥇 First Prize – CommQuest Intra-College Event'];

// ============ SVG ICONS ============
const Icon = {
  menu: () => <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>,
  x: () => <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
  briefcase: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
  code: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
  calendar: () => <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
  download: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
  mail: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
  phone: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.36 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
  linkedin: () => <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>,
  github: () => <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>,
  send: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>,
  award: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>,
  grad: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>,
  trophy: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2z" /></svg>,
  arrow: () => <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
  cpu: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" /></svg>,
  codeblock: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
  user: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
  heart: () => <svg width="12" height="12" fill="#E11D48" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>,
  chevdown: () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg>,
};

// ============ SECTION ANIMATION ============
const Anim = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-70px' });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 26 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

// ============ SKILL BAR (animated on in-view) ============
const SkillBar = ({ label, pct, delay }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <div ref={ref} className="skill-bar-item">
      <div className="skill-bar-label">
        <span>{label}</span>
        <span className="skill-bar-pct">{pct}%</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay: delay || 0.1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

// ============ NAVBAR ============
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <div className="navbar-logo" onClick={() => goto('hero')}>THEJAA<span>.</span></div>
        <ul className="navbar-links">
          {NAV_ITEMS.map(item => (
            <li key={item}><a onClick={() => goto(item.toLowerCase().replace(' ', '-'))}>{item}</a></li>
          ))}
        </ul>
        <a href={CONTACT.resume} target="_blank" rel="noopener noreferrer" className="navbar-cta hidden md:block">Resume ↓</a>
        <button className="navbar-hamburger" onClick={() => setOpen(!open)}>
          {open ? <Icon.x /> : <Icon.menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu"
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            {NAV_ITEMS.map(item => (
              <a key={item} onClick={() => goto(item.toLowerCase().replace(' ', '-'))}>{item}</a>
            ))}
            <a href={CONTACT.resume} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontWeight: 700 }}>⬇ Download Resume</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ============ HERO ============
const Hero = () => (
  <section id="hero" className="hero">
    <div className="hero-blob hero-blob-1" />
    <div className="hero-blob hero-blob-2" />
    <div className="hero-blob hero-blob-3" />
    <div className="hero-content">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="hero-badge">Available for Opportunities</div>
        <motion.h1 className="hero-title" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          Hi, I'm<br /><span>THEJAA SHREE K T</span>
        </motion.h1>
        <motion.div className="hero-tagline" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.18 }}>
          <span>Software Developer</span>
          <span>AI & Data Enthusiast</span>
          <span>Backend Developer</span>
        </motion.div>
        <motion.p className="hero-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.26 }}>
          Final-year Computer Science Engineering student passionate about building scalable backend systems, intelligent applications, and data-driven solutions.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.34 }}>
          <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            View Projects <Icon.arrow />
          </button>
          <a href={CONTACT.resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <Icon.download /> Download Resume
          </a>
          <button className="btn btn-ghost" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            <Icon.mail /> Contact Me
          </button>
        </motion.div>
      </motion.div>
    </div>
    <div className="hero-scroll-hint">
      <span>SCROLL</span>
      <Icon.chevdown />
    </div>
  </section>
);

// ============ ABOUT ============
const About = () => (
  <section id="about-me" className="section-white">
    <div className="container">
      <Anim>
        <div className="section-header">
          <h2>About Me</h2>
          <div className="section-divider" />
        </div>
      </Anim>
      <Anim delay={0.1}>
        <div className="about-wrapper">
          <div className="about-grid">
            <p className="about-text">
              Detail-oriented Computer Science student with strong foundations in software development, backend engineering, and machine learning.
              Experienced in building scalable web applications using <strong>Java</strong>, <strong>Spring Boot</strong>, <strong>REST APIs</strong>, and data analytics tools.
              Passionate about solving real-world problems through technology and continuous learning.
              <br /><br />
              Currently in my final year at Dr. Mahalingam College of Engineering and Technology, Pollachi, maintaining a CGPA of <strong>9.07/10</strong>.
              I have completed two internships and built several projects spanning healthcare, inventory management, and enterprise tools.
            </p>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-icon blue"><Icon.codeblock /></div>
                <div>
                  <div className="stat-label">Backend Dev</div>
                  <div className="stat-val">Java · Spring Boot</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon purple"><Icon.cpu /></div>
                <div>
                  <div className="stat-label">AI & ML</div>
                  <div className="stat-val">Python · Scikit-learn</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green"><Icon.user /></div>
                <div>
                  <div className="stat-label">CGPA 9.07/10</div>
                  <div className="stat-val">CSE, Batch 2026</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Anim>
    </div>
  </section>
);

// ============ EXPERIENCE ============
const Experience = () => (
  <section id="experience" className="section">
    <div className="container">
      <Anim>
        <div className="section-header">
          <h2>Internships & Experience</h2>
          <div className="section-divider" />
          <p style={{ marginTop: 10 }}>Hands-on industry experience applying CS fundamentals to real products</p>
        </div>
      </Anim>
      <div className="exp-list">
        {INTERNSHIPS.map((intern, i) => (
          <Anim key={intern.id} delay={i * 0.1}>
            <div className="exp-card">
              <div className="exp-card-accent" />
              <div className="exp-body">
                <div className="exp-header">
                  <div className="exp-header-left">
                    <div className="exp-icon"><Icon.briefcase /></div>
                    <div>
                      <div className="exp-role">{intern.role}</div>
                      <div className="exp-company">{intern.company}</div>
                    </div>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-badge"><Icon.calendar /> {intern.duration}</span>
                    <span className="exp-badge">{intern.type}</span>
                  </div>
                </div>
                <ul className="exp-points">
                  {intern.points.map((pt, j) => (
                    <li key={j}><span className="exp-bullet" />{pt}</li>
                  ))}
                </ul>
                <div className="exp-tags">
                  {intern.tags.map(t => <span key={t} className="exp-tag">{t}</span>)}
                </div>
              </div>
            </div>
          </Anim>
        ))}
      </div>
    </div>
  </section>
);

// ============ PROJECTS ============
const Projects = () => (
  <section id="projects" className="section-white">
    <div className="container">
      <Anim>
        <div className="section-header">
          <h2>Featured Projects</h2>
          <div className="section-divider" />
          <p style={{ marginTop: 10 }}>Building solutions that solve real-world problems</p>
        </div>
      </Anim>
      <div className="projects-grid">
        {PROJECTS.map((proj, i) => (
          <Anim key={proj.id} delay={i * 0.08}>
            <div className="project-card">
              <div className="project-top">
                <div className="project-icon"><Icon.code /></div>
                <span className={`project-badge ${proj.ongoing ? 'ongoing' : ''}`}>
                  {proj.ongoing && '● '}{proj.duration}
                </span>
              </div>
              <h3 className="project-title">{proj.title}</h3>
              <ul className="project-points">
                {proj.points.map((pt, j) => (
                  <li key={j}><span className="project-bullet" />{pt}</li>
                ))}
              </ul>
              <div className="project-footer">
                <span className="project-link">View Details <Icon.arrow /></span>
              </div>
            </div>
          </Anim>
        ))}
      </div>
    </div>
  </section>
);

// ============ SKILLS ============
const Skills = () => (
  <section id="skills" className="section">
    <div className="container">
      <Anim>
        <div className="section-header">
          <h2>Skills & Technologies</h2>
          <div className="section-divider" />
          <p style={{ marginTop: 10 }}>Technologies I've worked with and concepts I've mastered</p>
        </div>
      </Anim>

      <div className="skills-categories">
        {/* Tech Stack Pills */}
        <Anim delay={0.08}>
          <div className="skill-category-title">Tech Stack</div>
          <div className="skill-pills-grid">
            {TECH_SKILLS.map((s, i) => (
              <motion.div
                key={s.label} className="skill-pill"
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.045 }}
              >
                <span className="skill-pill-emoji">{s.emoji}</span>
                {s.label}
              </motion.div>
            ))}
          </div>
        </Anim>

        {/* Core Concepts Progress Bars */}
        <Anim delay={0.1}>
          <div className="skill-category-title">Core Competencies</div>
          <div className="skill-bars">
            {CORE_CONCEPTS.map((s, i) => (
              <SkillBar key={s.label} label={s.label} pct={s.pct} delay={i * 0.1} />
            ))}
          </div>
        </Anim>

        {/* Soft Skills */}
        <Anim delay={0.12}>
          <div className="skill-category-title">Soft Skills</div>
          <div className="soft-skills-grid">
            {SOFT_SKILLS.map((s, i) => (
              <motion.div
                key={s.label} className="soft-skill-chip"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
              >
                <span className="soft-skill-icon">{s.emoji}</span>
                {s.label}
              </motion.div>
            ))}
          </div>
        </Anim>
      </div>
    </div>
  </section>
);

// ============ EDUCATION ============
const Education = () => (
  <section id="education" className="section-white">
    <div className="container">
      <Anim>
        <div className="section-header">
          <h2>Education & Achievements</h2>
          <div className="section-divider" />
        </div>
      </Anim>
      <div className="edu-grid">
        <Anim delay={0.08}>
          <div className="edu-col-title">
            <div className="edu-col-title-icon"><Icon.grad /></div>
            Academic Journey
          </div>
          <div className="edu-timeline">
            {EDUCATION.map((edu, i) => (
              <div key={i} className="edu-item">
                <div className="edu-dot"><div className="edu-dot-inner" /></div>
                <div>
                  <div className="edu-degree">{edu.degree}</div>
                  {!edu.institution.includes('State Board') && (
                    <div className="edu-inst">{edu.institution}</div>
                  )}
                  <div className="edu-tags">
                    <span className="edu-tag year">{edu.duration}</span>
                    <span className="edu-tag score">{edu.score}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Anim>

        <Anim delay={0.15}>
          <div>
            <div className="edu-col-title">
              <div className="edu-col-title-icon"><Icon.award /></div>
              Certifications
            </div>
            <ul className="cert-list">
              {CERTIFICATIONS.map((cert, i) => (
                <li key={i} className="cert-item">
                  <div className="cert-icon"><Icon.award /></div>
                  {cert}
                </li>
              ))}
            </ul>

            <div className="edu-section-divider">
              <div className="edu-col-title">
                <div className="edu-col-title-icon" style={{ background: '#FEF9C3', color: '#D97706' }}><Icon.trophy /></div>
                Achievements
              </div>
              <ul className="ach-list">
                {ACHIEVEMENTS.map((ach, i) => (
                  <li key={i} className="ach-item">
                    <div className="ach-icon"><Icon.trophy /></div>
                    {ach}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Anim>
      </div>
    </div>
  </section>
);

// ============ CONTACT ============
const Contact = () => (
  <section id="contact" className="section">
    <div className="container">
      <Anim>
        <div className="section-header">
          <h2>Get In Touch</h2>
          <div className="section-divider" />
          <p style={{ marginTop: 10 }}>Open to full-time roles, internships, and collaborations</p>
        </div>
      </Anim>
      <div className="contact-grid">
        <Anim delay={0.08}>
          <div className="contact-info-card">
            <h3 className="contact-info-title">Let's Connect</h3>
            <p className="contact-info-sub">
              I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi — I'll get back to you!
            </p>
            <div className="contact-links">
              <a href={`mailto:${CONTACT.email}`} className="contact-link">
                <div className="contact-link-icon email"><Icon.mail /></div>
                {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="contact-link">
                <div className="contact-link-icon phone"><Icon.phone /></div>
                {CONTACT.phone}
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
                <div className="contact-link-icon linkedin"><Icon.linkedin /></div>
                linkedin.com/in/thejaa-s-564b08257
              </a>
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="contact-link">
                <div className="contact-link-icon github"><Icon.github /></div>
                github.com/thejathangavel
              </a>
            </div>
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--grey-200)' }}>
              <a href={CONTACT.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Icon.download /> Download My Resume
              </a>
            </div>
          </div>
        </Anim>

        <Anim delay={0.16}>
          <div className="contact-form-card">
            <h3 className="form-title">Send Me a Message</h3>
            <form onSubmit={e => { e.preventDefault(); alert('Thanks for your message! I will get back to you soon.'); }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Name</label>
                  <input className="form-input" type="text" placeholder="Your name" required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="your@email.com" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input className="form-input" type="text" placeholder="What's this about?" />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-textarea" placeholder="Tell me more..." required />
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                <Icon.send /> Send Message
              </button>
            </form>
          </div>
        </Anim>
      </div>
    </div>
  </section>
);

// ============ FOOTER ============
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-inner">
        <div className="footer-name">THEJAA SHREE K T</div>
        <div className="footer-links">
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`mailto:${CONTACT.email}`}>Email</a>
          <a href={CONTACT.resume} target="_blank" rel="noopener noreferrer">Resume</a>
        </div>
        <div className="footer-divider" />
        <p className="footer-copy">
          Designed &amp; Built with <Icon.heart /> by Thejaa Shree K T &nbsp;·&nbsp; © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  </footer>
);

// ============ APP ============
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}
