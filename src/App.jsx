// src/App.jsx
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState({});

  // Dark mode toggle
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  };

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Skill bars animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const id = bar.getAttribute('data-id');
            setAnimatedSkills((prev) => ({
              ...prev,
              [id]: true,
            }));
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll('.skill-bar-fill').forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: 'React.js', percentage: 90, id: 'react' },
    { name: 'Node.js', percentage: 85, id: 'node' },
    { name: 'MongoDB', percentage: 80, id: 'mongodb' },
    { name: 'Express.js', percentage: 85, id: 'express' },
  ];

  const projects = [
    {
      id: 1,
      icon: 'fa-tshirt',
      title: 'Ladies Tailor – UAE',
      url: 'uae-tailor-jwv8.vercel.app',
      bullets: [
        'React.js frontend for customer order & tailoring records.',
        'Responsive UI with dynamic forms & efficient state handling.',
      ],
    },
    {
      id: 2,
      icon: 'fa-store',
      title: 'Fragrance Hub – UAE',
      url: 'fragrance-hub-sable.vercel.app',
      bullets: [
        'Full-stack MERN e‑commerce with product catalog, filtering, cart.',
        'RESTful APIs for product management & order processing.',
      ],
    },
    {
      id: 3,
      icon: 'fa-dumbbell',
      title: 'Gym Management (SaaS)',
      url: 'vercel.com/alihusnain5s-projects/frontend',
      bullets: [
        'Full-stack MERN SaaS: membership, trainer scheduling, payments.',
        'Secure auth, role-based access, RESTful APIs.',
      ],
    },
    {
      id: 4,
      icon: 'fa-envelope',
      title: 'Mailflow',
      url: 'mailflw-hubybw4oo-alihusnain5s-projects.vercel.app',
      bullets: [
        'MERN email management: compose, organize, track emails.',
        'RESTful APIs, real‑time state management.',
      ],
    },
    {
      id: 5,
      icon: 'fa-tasks',
      title: 'Taskora',
      url: '',
      bullets: [
        'Task creation, assignment, tracking & status management.',
        'RESTful APIs with seamless backend integration.',
      ],
    },
  ];

  const handleProjectClick = (url) => {
    if (url && url.includes('vercel.app')) {
      window.open('https://' + url, '_blank');
    }
  };

  return (
    <div className="app">
      {/* Navbar */}
      <nav className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="navbar">
          <a href="#" className="nav-logo">
            <i className="fas fa-code"></i>
            <span>Ali Husnain</span>
          </a>
          <ul className="nav-links">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`}>{item}</a>
              </li>
            ))}
            <li>
              <a href="#" className="resume-btn">
                <i className="fas fa-file-alt"></i> View Resume
              </a>
            </li>
            <li>
              <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container">
        {/* Hero Section */}
        <div className="profile-row" id="about">
          <div className="profile-left">
            <h1 className="hero-animate">Ali Husnain</h1>
            <div className="badge hero-animate-delay-1">
              <i className="fas fa-code" style={{ marginRight: '0.4rem' }}></i> Full-stack Developer · MERN
            </div>
            <div className="specialization hero-animate-delay-1">
              <i className="fas fa-layer-group"></i> MERN Stack Developer · MongoDB · Express.js · React.js · Node.js
            </div>
            <div className="contact-links hero-animate-delay-2">
              <a href="mailto:alihusnain7630@gmail.com">
                <i className="fas fa-envelope"></i> alihusnain7630@gmail.com
              </a>
              <a href="https://linkedin.com/in/ali-husnain-32b384355" target="_blank">
                <i className="fab fa-linkedin-in"></i> linkedin
              </a>
              <a href="https://github.com/AliHusnain5" target="_blank">
                <i className="fab fa-github"></i> github
              </a>
              <a href="#">
                <i className="fas fa-phone-alt"></i> 0309-4946763
              </a>
            </div>
          </div>
          <div className="profile-right hero-animate-delay-3">
            <span><i className="fas fa-map-pin" style={{ color: '#2f5aa8' }}></i> Lahore, PK</span>
            <span><i className="fas fa-globe" style={{ color: '#2f5aa8' }}></i> English · Urdu · Punjabi</span>
          </div>
        </div>

        {/* About Section */}
        <section id="about" style={{ marginTop: '0.5rem' }}>
          <div className="section-title reveal">
            <i className="fas fa-user-astronaut"></i> About Me
          </div>
          <div className="card reveal" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-soft)' }}>
            <p style={{ fontSize: '1rem', maxWidth: '800px' }}>
              <i className="fas fa-quote-left" style={{ color: '#2f5aa8', marginRight: '0.4rem', opacity: 0.7 }}></i>
              MERN Stack Developer specializing in building modern, responsive, and scalable web applications 
              using MongoDB, Express.js, React.js, and Node.js. Passionate about clean code, performance, 
              and seamless user experiences.
            </p>
            <div style={{ marginTop: '1.2rem', display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              <a 
                href="https://wa.me/923094946763?text=Hi%20Ali%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!" 
                target="_blank" 
                className="whatsapp-btn-large"
              >
                <i className="fab fa-whatsapp"></i> Let's Talk
              </a>
              <a href="#projects" className="btn-primary">
                <i className="fas fa-eye"></i> View Projects
              </a>
            </div>
          </div>
        </section>

        {/* Skills & Education Grid */}
        <div className="grid-2col" id="skills">
          {/* Skills Column */}
          <div>
            <div className="section-title reveal">
              <i className="fas fa-laptop-code"></i> Technical Skills
            </div>

            {/* Skill Bars */}
            <div className="card reveal">
              <h3><i className="fas fa-code"></i> Core Stack</h3>
              {skills.map((skill) => (
                <div key={skill.id} className="skill-bar-wrapper">
                  <div className="skill-bar-label">
                    <span>{skill.name}</span>
                    <span>{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div 
                      className="skill-bar-fill" 
                      data-id={skill.id}
                      style={{ 
                        width: animatedSkills[skill.id] ? `${skill.percentage}%` : '0%' 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Frontend Skills */}
            <div className="card reveal">
              <h3><i className="fas fa-paint-brush"></i> Frontend</h3>
              <div className="skill-tags">
                {['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Material UI', 'Redux Toolkit', 'React Native'].map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            {/* Backend Skills */}
            <div className="card reveal">
              <h3><i className="fas fa-server"></i> Backend &amp; DB</h3>
              <div className="skill-tags">
                {['Node.js', 'Express.js', 'WebSockets (Socket.io)', 'MongoDB', 'Mongoose'].map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div style={{ marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                <span className="mern-badge"><i className="fas fa-check-circle" style={{ marginRight: '0.2rem' }}></i> MERN Stack</span>
                <span className="mern-badge"><i className="fas fa-check-circle" style={{ marginRight: '0.2rem' }}></i> RESTful APIs</span>
              </div>
            </div>

            {/* Tools */}
            <div className="card reveal">
              <h3><i className="fas fa-tools"></i> Tools &amp; Testing</h3>
              <div className="skill-tags">
                {['Git', 'GitHub', 'Jest'].map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="card reveal">
              <h3><i className="fas fa-users"></i> Soft Skills &amp; Languages</h3>
              <div className="soft-skills" style={{ marginBottom: '0.6rem' }}>
                {['Communication', 'Team Collaboration', 'Time Management', 'Critical Thinking', 'Leadership'].map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 0.8rem' }}>
                {[
                  { label: 'English (Professional)', icon: 'fa-check-circle' },
                  { label: 'Urdu (Native)', icon: 'fa-check-circle' },
                  { label: 'Punjabi (Fluent)', icon: 'fa-check-circle' },
                ].map((lang) => (
                  <span key={lang.label} className="lang-tag">
                    <i className={`fas ${lang.icon}`} style={{ color: '#2f5aa8' }}></i> {lang.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="section-title reveal">
              <i className="fas fa-graduation-cap"></i> Education
            </div>
            <div className="card reveal" id="experience">
              <div className="edu-item">
                <strong>Bachelor (BS)</strong>
                <div className="meta">Allama Iqbal Open University, Islamabad · 2021 – 2025</div>
              </div>
              <div className="edu-item">
                <strong>Master in Software Engineering <span style={{ fontWeight: 400, fontSize: '0.9rem' }}>(Continuing)</span></strong>
                <div className="meta">Virtual University of Pakistan, Islamabad · 2026</div>
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}></div>
            <div className="card reveal" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-soft)' }}>
              <h3><i className="fas fa-map-marker-alt"></i> Location</h3>
              <p style={{ fontSize: '0.95rem' }}>
                <i className="fas fa-city" style={{ marginRight: '0.5rem', color: '#2f5aa8' }}></i> Gulshan Ravi, Lahore, Pakistan
              </p>
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <section id="projects">
          <div className="section-title reveal" style={{ marginTop: '2.2rem' }}>
            <i className="fas fa-briefcase"></i> Key Contributions / Projects
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Left Column */}
            <div>
              {projects.slice(0, 3).map((project) => (
                <div 
                  key={project.id} 
                  className="project-card reveal" 
                  onClick={() => handleProjectClick(project.url)}
                >
                  <div className="project-image-wrapper">
                    <i className={`fas ${project.icon}`}></i>
                    <div className="project-overlay">
                      <span><i className="fas fa-external-link-alt"></i> View Project</span>
                    </div>
                  </div>
                  <strong>
                    <i className={`fas ${project.icon}`} style={{ color: '#2f5aa8', marginRight: '0.4rem' }}></i> {project.title}
                  </strong>
                  <div>
                    <span className="project-link">
                      <i className="fas fa-external-link-alt"></i> {project.url || '(MERN stack)'}
                    </span>
                  </div>
                  <ul>
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right Column */}
            <div>
              {projects.slice(3).map((project) => (
                <div 
                  key={project.id} 
                  className="project-card reveal" 
                  onClick={() => handleProjectClick(project.url)}
                >
                  <div className="project-image-wrapper">
                    <i className={`fas ${project.icon}`}></i>
                    <div className="project-overlay">
                      <span><i className="fas fa-external-link-alt"></i> View Project</span>
                    </div>
                  </div>
                  <strong>
                    <i className={`fas ${project.icon}`} style={{ color: '#2f5aa8', marginRight: '0.4rem' }}></i> {project.title}
                  </strong>
                  <div>
                    <span className="project-link">
                      <i className="fas fa-external-link-alt"></i> {project.url || '(MERN stack)'}
                    </span>
                  </div>
                  <ul>
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="card reveal" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-card)', marginTop: '0.2rem' }}>
                <p style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', fontSize: '0.9rem', alignItems: 'center', color: 'var(--text-card)' }}>
                  <span><i className="fas fa-code-branch" style={{ color: '#2f5aa8' }}></i> Git · GitHub</span>
                  <span><i className="fas fa-check-circle" style={{ color: '#2f5aa8' }}></i> Jest testing</span>
                  <span><i className="fas fa-cloud" style={{ color: '#2f5aa8' }}></i> Vercel deployments</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{ marginTop: '2.2rem' }}>
          <div className="section-title reveal">
            <i className="fas fa-paper-plane"></i> Contact
          </div>
          <div className="card reveal" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-soft)' }}>
            <div className="contact-card">
              <a href="mailto:alihusnain7630@gmail.com"><i className="fas fa-envelope"></i> Email</a>
              <a href="https://linkedin.com/in/ali-husnain-32b384355" target="_blank"><i className="fab fa-linkedin-in"></i> LinkedIn</a>
              <a href="https://github.com/AliHusnain5" target="_blank"><i className="fab fa-github"></i> GitHub</a>
              <a href="#"><i className="fas fa-phone-alt"></i> 0309-4946763</a>
              <a href="#"><i className="fas fa-map-pin"></i> Lahore, PK</a>
            </div>
            <div style={{ marginTop: '1.2rem', display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              <a 
                href="https://wa.me/923094946763?text=Hi%20Ali%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!" 
                target="_blank" 
                className="whatsapp-btn-large"
              >
                <i className="fab fa-whatsapp"></i> Let's Talk on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <hr style={{ margin: '2rem 0 0.5rem 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-light)', paddingTop: '0.2rem', transition: 'color 0.3s ease' }}>
          <span><i className="fas fa-sync-alt" style={{ marginRight: '0.3rem' }}></i> Full‑stack · MERN · React · Next.js</span>
          <span><i className="far fa-calendar-alt" style={{ marginRight: '0.3rem' }}></i> 2026 · portfolio</span>
        </div>
      </div>
    </div>
  );
}

export default App;