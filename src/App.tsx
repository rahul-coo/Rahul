/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { Mail, Github, Linkedin, ExternalLink, Moon, Sun } from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDark]);

  useEffect(() => {
    // Add scroll behavior for intersection observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.timeline-item, .fade-in').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav className="main-nav" role="navigation" aria-label="Main navigation">
        <a href="/" className="nav-logo" aria-label="Rahul Kumar — Home">RK.</a>
        <input type="checkbox" id="nav-toggle" className="menu-toggle" />
        <label htmlFor="nav-toggle" className="menu-button" aria-label="Toggle navigation menu">☰</label>
        <ul className="nav-links" role="list">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#journey">Journey</a></li>
          <li><a href="#contact">Contact</a></li>
          <li>
            <button 
              onClick={() => setIsDark(!isDark)}
              className="theme-toggle"
              aria-label="Toggle theme"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink)' }}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </li>
        </ul>
      </nav>

      <div className="hero">
        <div className="hero-left">
          <div className="hero-tag">Developer · Vadodara</div>
          <h1 className="hero-title">
            Heya, I'm <br />
            <span className="name-highlight">Rahul Kumar</span>
          </h1>
          <p className="hero-subtitle">
            Coding ideas into reality. Bridging advanced computing concepts and practical applications — specializing in Java development, Machine Learning, and Oracle APEX.
          </p>
          
          <div className="hero-badges">
            <span className="badge accent">Java SE 17</span>
            <span className="badge green">Machine Learning</span>
            <span className="badge">Oracle APEX</span>
            <span className="badge">Generative AI</span>
            <span className="badge">Cloud Infrastructure</span>
          </div>

          <div className="hero-cta">
            <a href="#contact" className="btn-sketch filled">Let's Talk →</a>
            <a href="#journey" className="btn-sketch">My Journey ↓</a>
          </div>
        </div>
        
        <div className="hero-art">
          <div className="profile-frame">
            <div className="frame-border"></div>
            <img src="/profile_img.jpeg" alt="Rahul Kumar" />
            <div className="tape" style={{ top: '-10px', left: '50%', transform: 'translateX(-50%) rotate(-2deg)', width: '80px', height: '24px' }}></div>
            
            <div className="note-card green-note" style={{ bottom: '-15px', right: '-15px' }}>
              Based in India
            </div>
            
            <div className="annotation" style={{ top: '20px', left: '-80px' }}>
              <svg width="60" height="30" viewBox="0 0 60 30" style={{ right: '-5px', top: '15px' }}>
                <path d="M0 20 Q 30 30 55 5" stroke="#1a1a1a" strokeWidth="1.5" fill="none" className="draw-line" />
                <path d="M50 2 L58 4 L53 12" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
              </svg>
              Me! 👋
            </div>
          </div>
          
          <a href="/Resume_L.pdf" target="_blank" rel="noopener noreferrer" className="btn-sketch" style={{ marginTop: '20px' }}>
            📄 View Resume
          </a>
        </div>
      </div>

      <div className="stats-strip">
        <div className="stat-item">
          <div className="stat-num">300<span className="accent-num">+</span></div>
          <div className="stat-label">Problems Solved</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">4<span className="accent-num">x</span></div>
          <div className="stat-label">Oracle Certified</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">1400<span className="accent-num">+</span></div>
          <div className="stat-label">LeetCode Rating</div>
        </div>
      </div>

      <section id="about" className="section ruled-section">
        <div className="section-label">01. Profile</div>
        <h2 className="section-title">A bit about <span className="scribble-under">me</span></h2>
        
        <div className="about-grid">
          <div className="about-text fade-in">
            <p>
              I'm a Bachelor of Computer Science graduate from Parul University — deeply passionate about software engineering and generative AI. Day-to-day, I mentor juniors as <strong>Programming Lead</strong>, conduct workshops, and build technical solutions.
            </p>
            <p>
              Outside of coursework, I'm obsessed with competitive programming and algorithmic problem solving, having conquered over <span className="highlight-text">300+ problems</span> across platforms like LeetCode and GeeksforGeeks.
            </p>
            <p>
              I hold multiple professional certifications from Oracle, proving my expertise in <strong>Java SE 17</strong>, Cloud Infrastructure, APEX Low-Code development, and Generative AI. I believe the future is built on robust code and intelligent systems.
            </p>
          </div>
          
          <div className="notebook-card fade-in" style={{ transitionDelay: '0.2s' }}>
            <div className="card-lines"></div>
            <div className="tape" style={{ top: '-12px', right: '20px', width: '60px', height: '20px' }}></div>
            <h3>📋 Quick Facts</h3>
            <ul>
              <li>B.Tech Computer Science (7.95/10)</li>
              <li>Programming Lead @ Parul University</li>
              <li>300+ Algorithmic Problems Solved</li>
              <li>4x Oracle Certified Professional</li>
              <li>Java, Python, SQL, Oracle APEX</li>
              <li>Based in Vadodara, India</li>
            </ul>
            <div className="corner-fold"></div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="section-label">02. Toolkit</div>
        <h2 className="section-title">Tech Arsenal</h2>
        
        <div className="skills-grid">
          <div className="skill-cluster fade-in">
            <div className="tape" style={{ top: '-10px', left: '20px', width: '50px', height: '18px', transform: 'rotate(3deg)' }}></div>
            <h3><span className="cluster-icon">⚙️</span> Technical Skills</h3>
            <div className="skill-tags">
              <span className="skill-tag highlighted">Java</span>
              <span className="skill-tag highlighted">Python</span>
              <span className="skill-tag highlighted">SQL</span>
              <span className="skill-tag">PL/SQL</span>
              <span className="skill-tag">Flask</span>
              <span className="skill-tag green-tag">Oracle APEX</span>
            </div>
            
            <div style={{ marginTop: '24px' }}>
              <div className="skill-bar-row">
                <span className="skill-bar-label">Backend</span>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill accent-fill" style={{ width: '90%' }}></div>
                </div>
              </div>
              <div className="skill-bar-row">
                <span className="skill-bar-label">Databases</span>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill green-fill" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="skill-cluster fade-in" style={{ transitionDelay: '0.2s' }}>
            <h3><span className="cluster-icon">🧠</span> Data & ML</h3>
            <div className="skill-tags">
              <span className="skill-tag highlighted">Machine Learning</span>
              <span className="skill-tag">Scikit-learn</span>
              <span className="skill-tag">TensorFlow</span>
              <span className="skill-tag green-tag">Pandas</span>
              <span className="skill-tag">NumPy</span>
              <span className="skill-tag">Matplotlib</span>
              <span className="skill-tag">Seaborn</span>
            </div>
            
            <div style={{ marginTop: '24px' }}>
              <div className="skill-bar-row">
                <span className="skill-bar-label">Data Analysis</span>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill accent-fill" style={{ width: '88%' }}></div>
                </div>
              </div>
              <div className="skill-bar-row">
                <span className="skill-bar-label">ML Models</span>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill green-fill" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="skill-cluster fade-in">
             <h3><span className="cluster-icon">🛠️</span> Developer Tools</h3>
             <div className="skill-tags">
               <span className="skill-tag highlighted">Git</span>
               <span className="skill-tag">Docker</span>
               <span className="skill-tag">VS Code</span>
               <span className="skill-tag">IntelliJ</span>
               <span className="skill-tag">PyCharm</span>
             </div>
          </div>
        </div>
      </section>

      <section id="journey" className="section">
        <div className="section-label">03. Timeline</div>
        <h2 className="section-title">The <span className="scribble-under">Journey</span></h2>
        
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot active-dot"></div>
            <div className="timeline-date">June 2025 – Present</div>
            <div className="timeline-content">
              <div className="tape" style={{ top: '-8px', right: '-8px', width: '40px', height: '15px' }}></div>
              <h3 className="timeline-role">Programming Lead</h3>
              <div className="timeline-org">Parul University</div>
              <span className="timeline-badge work">Leadership</span>
              <p className="timeline-desc">
                Mentoring juniors and conducting workshops to enhance problem-solving abilities and coding contest performance. Organized hackathons, coding events, and university-wide competitive programming sessions. Created and distributed daily CP challenges.
              </p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">Aug 2025 – Oct 2025</div>
            <div className="timeline-content">
              <h3 className="timeline-role">Movie Recommendation System</h3>
              <div className="timeline-org">Academic Project</div>
              <span className="timeline-badge research">Machine Learning</span>
              <span className="timeline-badge learning">Python</span>
              <p className="timeline-desc">
                Designed a content-based movie recommendation system using cosine similarity and TF-IDF vectorization. Processed and analyzed IMDB movie metadata to deliver personalized movie recommendations.
              </p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">July 2025 - Sept 2025</div>
            <div className="timeline-content">
              <h3 className="timeline-role">Multiple Oracle Certifications</h3>
              <div className="timeline-org">Oracle</div>
              <span className="timeline-badge courses">Certifications</span>
              <p className="timeline-desc">
                Achieved Oracle Certified Professional: Java SE 17 Developer and Oracle Certified Generative AI Professional, validating expertise in core Java, OOP, and Generative AI real-world solutions.
              </p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">March 2025 – May 2025</div>
            <div className="timeline-content">
              <h3 className="timeline-role">Diabetes Prediction</h3>
              <div className="timeline-org">Academic Project</div>
              <span className="timeline-badge research">Data Science</span>
              <p className="timeline-desc">
                Developed a machine learning model using Decision Tree Regressor to predict diabetes likelihood based on medical data. Performed feature selection, preprocessing, and model evaluation with MAE and R² metrics.
              </p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">Present</div>
            <div className="timeline-content">
              <h3 className="timeline-role">BSc Computer Science</h3>
              <div className="timeline-org">Parul University</div>
              <span className="timeline-badge edu">Education</span>
              <p className="timeline-desc">
                Bachelor's foundation in Computer Science with a CGPA of 7.95/10. Where it all began.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="contact-grid">
          <div>
            <div className="section-label">04. Contact</div>
            <h2 className="section-title">Let's Connect</h2>
            <p className="contact-intro">
              Whether it's about Java backend development, AI/ML models, solving tricky algorithmic problems, or just a good conversation — I'm always open to connecting with interesting people. Drop me a line!
            </p>
            
            <div className="email-display sketch-box">
              <span className="email-text">rahulkumar01official@gmail.com</span>
              <a href="mailto:rahulkumar01official@gmail.com" className="copy-btn">Send Email</a>
            </div>
            
            <div className="contact-links">
              <a href="https://github.com/rahul-coo" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="contact-link-icon"><Github size={20} /></span>
                <span>GitHub @rahul-coo</span>
              </a>
              <a href="https://www.linkedin.com/in/rahul-kumar-coo/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="contact-link-icon"><Linkedin size={20} /></span>
                <span>LinkedIn Rahul Kumar</span>
              </a>
              <a href="tel:+918127948705" className="contact-link">
                <span className="contact-link-icon">📞</span>
                <span>+91 8127948705</span>
              </a>
            </div>
          </div>
          
          <div className="contact-doodle">
            <div className="note-card" style={{ transform: 'rotate(4deg)', padding: '24px' }}>
              <div className="tape" style={{ top: '-10px', left: '50%', transform: 'translateX(-50%) rotate(-2deg)', width: '60px', height: '20px' }}></div>
              <p style={{ fontSize: '18px', textAlign: 'center', marginBottom: '10px' }}>Looking for a developer?</p>
              <h3 style={{ fontFamily: 'Caveat', fontSize: '32px', color: 'var(--accent)' }}>I'm available!</h3>
            </div>
          </div>
        </div>
      </section>

      <footer>
        ✏️ Designed & coded with a sketchy pen — Rahul Kumar © 2026
      </footer>
    </>
  );
}
