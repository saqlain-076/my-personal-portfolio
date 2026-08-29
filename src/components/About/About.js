import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="about-image animate-fade-in">
              <img 
                src="https://via.placeholder.com/500x400/007bff/ffffff?text=About+Me" 
                alt="About Me" 
                className="img-fluid rounded shadow-lg"
              />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-content animate-fade-in-up">
              <h2 className="section-title mb-4">
                About <span className="text-primary">Me</span>
              </h2>
              <p className="lead mb-4">
                My name is Ahsan Nisar and I'm a BS Computer Science student who is passionate about web development. 
                I love creating efficient, scalable, and user-friendly applications that solve real-world problems.
              </p>
              <p className="mb-4">
                My journey in web development started during my studies where I learned React.js, JavaScript, 
                and various other technologies. I'm constantly learning and adapting to new technologies to stay 
                current with industry trends and build amazing web experiences.
              </p>
              
              <div className="about-stats row text-center mb-4">
                <div className="col-6 col-md-3 mb-3">
                  <div className="stat-item">
                    <h3 className="stat-number text-primary">15+</h3>
                    <p className="stat-label">Projects</p>
                  </div>
                </div>
                <div className="col-6 col-md-3 mb-3">
                  <div className="stat-item">
                    <h3 className="stat-number text-primary">2+</h3>
                    <p className="stat-label">Years Learning</p>
                  </div>
                </div>
                <div className="col-6 col-md-3 mb-3">
                  <div className="stat-item">
                    <h3 className="stat-number text-primary">10+</h3>
                    <p className="stat-label">Technologies</p>
                  </div>
                </div>
                <div className="col-6 col-md-3 mb-3">
                  <div className="stat-item">
                    <h3 className="stat-number text-primary">100%</h3>
                    <p className="stat-label">Dedication</p>
                  </div>
                </div>
              </div>

              <div className="about-interests">
                <h4 className="mb-3">What I Love:</h4>
                <div className="interests-grid">
                  <div className="interest-item">
                    <i className="fas fa-code text-primary me-2"></i>
                    <span>Frontend Development</span>
                  </div>
                  <div className="interest-item">
                    <i className="fas fa-mobile-alt text-primary me-2"></i>
                    <span>Responsive Design</span>
                  </div>
                  <div className="interest-item">
                    <i className="fas fa-users text-primary me-2"></i>
                    <span>User Experience</span>
                  </div>
                  <div className="interest-item">
                    <i className="fas fa-lightbulb text-primary me-2"></i>
                    <span>Problem Solving</span>
                  </div>
                  <div className="interest-item">
                    <i className="fas fa-rocket text-primary me-2"></i>
                    <span>Learning New Tech</span>
                  </div>
                  <div className="interest-item">
                    <i className="fas fa-palette text-primary me-2"></i>
                    <span>UI/UX Design</span>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <a 
                  href="/path-to-your-resume.pdf" 
                  className="btn btn-gradient me-3" 
                  download
                >
                  <i className="fas fa-download me-2"></i>Download CV
                </a>
                <a href="#contact" className="btn btn-outline-primary">
                  <i className="fas fa-envelope me-2"></i>Get In Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;