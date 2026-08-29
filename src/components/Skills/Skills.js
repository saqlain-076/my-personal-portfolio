import React, { useEffect, useState } from 'react';
import './Skills.css';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);

  const skillsData = [
    { name: 'HTML5', level: 50, icon: 'fab fa-html5', color: '#e34c26' },
    { name: 'CSS3', level: 50, icon: 'fab fa-css3-alt', color: '#1572b6' },
    { name: 'JavaScript', level: 50, icon: 'fab fa-js-square', color: '#f7df1e' },
    { name: 'React.js', level: 50, icon: 'fab fa-react', color: '#61dafb' },
    { name: 'Bootstrap', level: 50, icon: 'fab fa-bootstrap', color: '#7952b3' },
    { name: 'Git & GitHub', level: 50, icon: 'fab fa-git-alt', color: '#f05032' },
    { name: 'Node.js', level: 50, icon: 'fab fa-node-js', color: '#68a063' },
    { name: 'MongoDB', level: 50, icon: 'fas fa-database', color: '#47a248' }
  ];

  const toolsAndFrameworks = [
    'Visual Studio Code',
    'Git & GitHub',
    'Bootstrap',
    'Tailwind CSS',
    'Netlify',
    'Vercel',
    'Chrome DevTools',
    'Postman',
    'Figma',
    'npm/yarn'
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => {
      if (skillsSection) {
        observer.unobserve(skillsSection);
      }
    };
  }, []);

  return (
    <section id="skills" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">
            My <span className="text-primary">Skills</span>
          </h2>
          <p className="lead">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="row">
          {/* Technical Skills */}
          <div className="col-lg-8 mb-5">
            <h3 className="mb-4">
              <i className="fas fa-code text-primary me-2"></i>
              Technical Skills
            </h3>
            <div className="row">
              {skillsData.map((skill, index) => (
                <div key={index} className="col-md-6 mb-4">
                  <div className="skill-item">
                    <div className="skill-header d-flex align-items-center mb-2">
                      <i 
                        className={`${skill.icon} skill-icon me-3`}
                        style={{ color: skill.color }}
                      ></i>
                      <div className="flex-grow-1">
                        <h5 className="skill-name mb-1">{skill.name}</h5>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                    </div>
                    <div className="skill-progress">
                      <div 
                        className="skill-progress-bar"
                        style={{ 
                          width: isVisible ? `${skill.level}%` : '0%',
                          backgroundColor: skill.color
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Frameworks */}
          <div className="col-lg-4">
            <h3 className="mb-4">
              <i className="fas fa-tools text-primary me-2"></i>
              Tools & Frameworks
            </h3>
            <div className="tools-grid">
              {toolsAndFrameworks.map((tool, index) => (
                <div key={index} className="tool-item">
                  <i className="fas fa-check text-primary me-2"></i>
                  {tool}
                </div>
              ))}
            </div>

            {/* Learning Path */}
            <div className="learning-path mt-5">
              <h4 className="mb-3">
                <i className="fas fa-graduation-cap text-primary me-2"></i>
                Currently Learning
              </h4>
              <div className="learning-items">
                <div className="learning-item">
                  <i className="fas fa-arrow-right text-primary me-2"></i>
                  Next.js
                </div>
                <div className="learning-item">
                  <i className="fas fa-arrow-right text-primary me-2"></i>
                  TypeScript
                </div>
                <div className="learning-item">
                  <i className="fas fa-arrow-right text-primary me-2"></i>
                  Redux
                </div>
                <div className="learning-item">
                  <i className="fas fa-arrow-right text-primary me-2"></i>
                  Express.js
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skill Categories */}
        <div className="row mt-5">
          <div className="col-12">
            <h3 className="text-center mb-4">Skill Categories</h3>
            <div className="skill-categories row">
              <div className="col-md-3 col-6 mb-4">
                <div className="category-card text-center">
                  <div className="category-icon">
                    <i className="fas fa-laptop-code"></i>
                  </div>
                  <h5>Frontend</h5>
                  <p>React, HTML, CSS, JavaScript</p>
                </div>
              </div>
              <div className="col-md-3 col-6 mb-4">
                <div className="category-card text-center">
                  <div className="category-icon">
                    <i className="fas fa-server"></i>
                  </div>
                  <h5>Backend</h5>
                  <p>Node.js, Express, APIs</p>
                </div>
              </div>
              <div className="col-md-3 col-6 mb-4">
                <div className="category-card text-center">
                  <div className="category-icon">
                    <i className="fas fa-database"></i>
                  </div>
                  <h5>Database</h5>
                  <p>MongoDB, MySQL</p>
                </div>
              </div>
              <div className="col-md-3 col-6 mb-4">
                <div className="category-card text-center">
                  <div className="category-icon">
                    <i className="fas fa-palette"></i>
                  </div>
                  <h5>Design</h5>
                  <p>UI/UX, Responsive Design</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;