import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    {
      icon: 'fab fa-github',
      name: 'GitHub',
      url: 'https://github.com/saqlain-076'
    },
    {
      icon: 'fab fa-linkedin',
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/ahsannisar'
    },
    {
      icon: 'fab fa-twitter',
      name: 'Twitter',
      url: 'https://twitter.com/ahsannisar'
    },
    {
      icon: 'fab fa-instagram',
      name: 'Instagram',
      url: 'https://instagram.com/ahsannisar'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="row">
            {/* Brand Section */}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="footer-brand">
                <h4 className="brand-name">
                  <i className="fas fa-code me-2"></i>
                  Portfolio
                </h4>
                <p className="brand-description">
                  Computer Science student at COMSATS University Vehari creating amazing web experiences 
                  with modern technologies and clean code practices.
                </p>
                <div className="footer-social">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      title={social.name}
                    >
                      <i className={social.icon}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 mb-4">
              <div className="footer-links">
                <h5 className="links-title">Quick Links</h5>
                <ul className="links-list">
                  {quickLinks.map((link, index) => (
                    <li key={index}>
                      <a href={link.href} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Services */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="footer-services">
                <h5 className="services-title">Services</h5>
                <ul className="services-list">
                  <li><i className="fas fa-check me-2"></i>Frontend Development</li>
                  <li><i className="fas fa-check me-2"></i>React.js Applications</li>
                  <li><i className="fas fa-check me-2"></i>Responsive Design</li>
                  <li><i className="fas fa-check me-2"></i>UI/UX Implementation</li>
                  <li><i className="fas fa-check me-2"></i>Website Optimization</li>
                </ul>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="footer-contact">
                <h5 className="contact-title">Get in Touch</h5>
                <div className="contact-info">
                  <div className="contact-item">
                    <i className="fas fa-envelope me-2"></i>
                    <a href="mailto:r32376602@gmail.com">r32376602@gmail.com</a>
                  </div>
                  <div className="contact-item">
                    <i className="fas fa-phone me-2"></i>
                    <a href="tel:+923434950275">+92 343 4950275</a>
                  </div>
                  <div className="contact-item">
                    <i className="fas fa-map-marker-alt me-2"></i>
                    <span>Vehari, Pakistan</span>
                  </div>
                </div>
                
                {/* Newsletter */}
                <div className="newsletter mt-3">
                  <p className="newsletter-text">Stay updated with my latest projects</p>
                  <div className="newsletter-form">
                    <input 
                      type="email" 
                      placeholder="Enter your email"
                      className="newsletter-input"
                    />
                    <button className="newsletter-btn">
                      <i className="fas fa-paper-plane"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="copyright">
                <p>&copy; {currentYear} Portfolio. Made with <i className="fas fa-heart text-danger"></i> by <strong>Ahsan Nisar</strong></p>
              </div>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="footer-bottom-links">
                <a href="/privacy" className="footer-bottom-link">Privacy Policy</a>
                <a href="/terms" className="footer-bottom-link">Terms of Service</a>
                <button 
                  className="scroll-top-btn"
                  onClick={scrollToTop}
                  title="Back to Top"
                >
                  <i className="fas fa-arrow-up"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Background */}
      <div className="footer-bg-animation">
        <div className="animation-element"></div>
        <div className="animation-element"></div>
        <div className="animation-element"></div>
      </div>
    </footer>
  );
};

export default Footer;