import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container-fluid px-4">
        <a className="navbar-brand" href="#home" onClick={() => handleNavClick('home')}>
          <div className="brand-container">
            <div className="brand-icon">
              <i className="fas fa-code"></i>
            </div>
            <div className="brand-text">
              <span className="brand-name">Ahsan Nisar</span>
              <span className="brand-tagline">Developer</span>
            </div>
          </div>
        </a>
        
        <button 
          className="navbar-toggler custom-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {[
              { id: 'home', label: 'Home', icon: 'fas fa-home' },
              { id: 'about', label: 'About', icon: 'fas fa-user' },
              { id: 'skills', label: 'Skills', icon: 'fas fa-cogs' },
              { id: 'projects', label: 'Projects', icon: 'fas fa-laptop-code' },
              { id: 'education', label: 'Education', icon: 'fas fa-graduation-cap' },
              { id: 'contact', label: 'Contact', icon: 'fas fa-envelope' }
            ].map((item) => (
              <li key={item.id} className="nav-item">
                <a 
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  <i className={`${item.icon} nav-icon`}></i>
                  <span className="nav-text">{item.label}</span>
                </a>
              </li>
            ))}
            
            <li className="nav-item ms-3">
              <button 
                className="theme-toggle-btn"
                onClick={toggleDarkMode}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                <div className="theme-toggle-track">
                  <div className={`theme-toggle-thumb ${darkMode ? 'dark' : 'light'}`}>
                    <i className={`fas ${darkMode ? 'fa-moon' : 'fa-sun'}`}></i>
                  </div>
                </div>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;