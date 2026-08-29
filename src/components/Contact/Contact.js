import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission (replace with actual form handling)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      setSubmitStatus('success');
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      value: 'r32376602@gmail.com',
      link: 'mailto:r32376602@gmail.com'
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      value: '+92 343 4950275',
      link: 'tel:+923434950275'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Location',
      value: 'Vehari, Pakistan',
      link: null
    },
    {
      icon: 'fab fa-linkedin',
      title: 'LinkedIn',
      value: 'linkedin.com/in/ahsannisar',
      link: 'https://linkedin.com/in/ahsannisar'
    }
  ];

  const socialLinks = [
    {
      icon: 'fab fa-github',
      name: 'GitHub',
      url: 'https://github.com/saqlain-076',
      color: '#333'
    },
    {
      icon: 'fab fa-linkedin',
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/ahsannisar',
      color: '#0077b5'
    },
    {
      icon: 'fab fa-twitter',
      name: 'Twitter',
      url: 'https://twitter.com/ahsannisar',
      color: '#1da1f2'
    },
    {
      icon: 'fab fa-instagram',
      name: 'Instagram',
      url: 'https://instagram.com/ahsannisar',
      color: '#e4405f'
    }
  ];

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="lead">
            Let's discuss your project or just say hello!
          </p>
        </div>

        <div className="row">
          {/* Contact Information */}
          <div className="col-lg-5 mb-5">
            <div className="contact-info">
              <h3 className="mb-4">Let's Connect</h3>
              <p className="mb-4">
                I'm always interested in new opportunities, whether it's internships, freelance projects, 
                or collaborations. As a Computer Science student passionate about web development, 
                don't hesitate to reach out!
              </p>

              <div className="contact-items">
                {contactInfo.map((item, index) => (
                  <div key={index} className="contact-item">
                    <div className="contact-icon">
                      <i className={item.icon}></i>
                    </div>
                    <div className="contact-details">
                      <h6>{item.title}</h6>
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noopener noreferrer">
                          {item.value}
                        </a>
                      ) : (
                        <p>{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="social-section mt-5">
                <h4 className="mb-3">Follow Me</h4>
                <div className="social-links-grid">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      style={{ '--social-color': social.color }}
                      title={social.name}
                    >
                      <i className={social.icon}></i>
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability Status */}
              <div className="availability-status mt-4">
                <div className="status-indicator">
                  <div className="status-dot available"></div>
                  <span>Available for new projects</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="contact-form-container">
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">
                      <i className="fas fa-user me-2"></i>Full Name *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">
                      <i className="fas fa-envelope me-2"></i>Email Address *
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">
                    <i className="fas fa-tag me-2"></i>Subject *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What's this about?"
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="message" className="form-label">
                    <i className="fas fa-comment me-2"></i>Message *
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project or just say hi!"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-gradient w-100"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin me-2"></i>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane me-2"></i>
                      Send Message
                    </>
                  )}
                </button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="alert alert-success mt-3" role="alert">
                    <i className="fas fa-check-circle me-2"></i>
                    Message sent successfully! I'll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="alert alert-danger mt-3" role="alert">
                    <i className="fas fa-exclamation-circle me-2"></i>
                    Something went wrong. Please try again.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="quick-actions text-center">
              <h4 className="mb-4">Quick Actions</h4>
              <div className="action-buttons">
                <a 
                  href="mailto:r32376602@gmail.com" 
                  className="btn btn-outline-primary me-3 mb-2"
                >
                  <i className="fas fa-envelope me-2"></i>
                  Email Me Directly
                </a>
                <a 
                  href="https://linkedin.com/in/ahsannisar" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary me-3 mb-2"
                >
                  <i className="fab fa-linkedin me-2"></i>
                  Connect on LinkedIn
                </a>
                <a 
                  href="/path-to-your-resume.pdf" 
                  download
                  className="btn btn-outline-primary mb-2"
                >
                  <i className="fas fa-download me-2"></i>
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;