import React, { useEffect, useState, useMemo } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = useMemo(() => ['Full Stack Developer', 'React.js Developer', 'Frontend Specialist', 'Web Developer'], []);

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % words.length;
      const fullText = words[current];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, words]);

  const scrollToProjects = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <div className="hero-particles"></div>
      </div>
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 order-2 order-lg-1">
            <div className="hero-content animate-fade-in-up">
              <h1 className="hero-title mb-3">
                Hi, I'm <span className="text-primary">Ahsan Nisar</span>
              </h1>
              <h2 className="hero-subtitle mb-4">
                I'm a <span className="typed-text text-primary">{text}</span>
                <span className="cursor">|</span>
              </h2>
              <p className="hero-description lead mb-5">
                Passionate Computer Science student creating amazing web experiences with modern technologies. 
                I specialize in React.js, JavaScript, and building responsive, user-friendly applications.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-gradient me-3 mb-2" onClick={scrollToProjects}>
                  <i className="fas fa-eye me-2"></i>View Projects
                </button>
                <button className="btn btn-outline-primary mb-2" onClick={scrollToContact}>
                  <i className="fas fa-envelope me-2"></i>Contact Me
                </button>
              </div>
              <div className="social-links mt-4">
                <a href="https://github.com/saqlain-076" target="_blank" rel="noopener noreferrer" title="GitHub">
                  <i className="fab fa-github"></i>
                </a>
                <a href="https://linkedin.com/in/ahsannisar" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="https://twitter.com/ahsannisar" target="_blank" rel="noopener noreferrer" title="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="mailto:r32376602@gmail.com" title="Email">
                  <i className="fas fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6 order-1 order-lg-2 text-center mb-5 mb-lg-0">
            <div className="hero-image animate-fade-in">
              <div className="profile-container">
                <div className="profile-image">
                  <img 
                    src="https://via.placeholder.com/400x400/007bff/ffffff?text=Your+Photo" 
                    alt="Profile" 
                    className="img-fluid rounded-circle"
                  />
                </div>
                <div className="profile-decoration"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <a href="#about">
          <div className="scroll-arrow">
            <i className="fas fa-chevron-down"></i>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;