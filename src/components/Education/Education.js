import React from 'react';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      id: 1,
      type: 'education',
      title: 'Bachelor of Computer Science',
      institution: 'COMSATS University Vehari',
      location: 'Vehari, Pakistan',
      duration: '2022 - 2026',
      description: 'Currently studying Computer Science fundamentals including programming, data structures, algorithms, software engineering, and web development.',
      icon: 'fas fa-graduation-cap',
      status: 'ongoing'
    },
    {
      id: 2,
      type: 'experience',
      title: 'Web Development Learning',
      institution: 'Self-Study & Projects',
      location: 'Remote',
      duration: 'Jan 2024 - Present',
      description: 'Gained hands-on experience with HTML, CSS, JavaScript, React.js, and modern web development practices. Built multiple projects including e-commerce sites, weather apps, and portfolio websites.',
      icon: 'fas fa-briefcase',
      status: 'completed'
    },
    {
      id: 3,
      type: 'certification',
      title: 'Web Development Fundamentals',
      institution: 'Online Learning',
      location: 'Online',
      duration: 'March 2024',
      description: 'Completed comprehensive web development courses covering HTML, CSS, JavaScript, and modern development practices.',
      icon: 'fas fa-certificate',
      status: 'completed'
    },
    {
      id: 4,
      type: 'education',
      title: 'Intermediate (FSc)',
      institution: 'Local College',
      location: 'Pakistan',
      duration: '2020 - 2022',
      description: 'Completed intermediate education with focus on Pre-Engineering subjects including Mathematics, Physics, and Chemistry.',
      icon: 'fas fa-school',
      status: 'completed'
    }
  ];

  const certifications = [
    {
      name: 'JavaScript Fundamentals',
      issuer: 'FreeCodeCamp',
      date: '2024',
      credentialId: 'JS-2024-001'
    },
    {
      name: 'Responsive Web Design',
      issuer: 'FreeCodeCamp',
      date: '2024',
      credentialId: 'RWD-2024-002'
    },
    {
      name: 'Git & GitHub',
      issuer: 'Coursera',
      date: '2024',
      credentialId: 'GIT-2024-003'
    },
    {
      name: 'Bootstrap Framework',
      issuer: 'Udemy',
      date: '2024',
      credentialId: 'BS-2024-004'
    }
  ];

  const achievements = [
    {
      title: 'Best Internship Project',
      description: 'Awarded for outstanding performance during internship program',
      year: '2024'
    },
    {
      title: 'Clean Code Award',
      description: 'Recognition for writing maintainable and well-structured code',
      year: '2024'
    },
    {
      title: 'Team Collaboration',
      description: 'Excellent teamwork and communication skills during group projects',
      year: '2024'
    }
  ];

  return (
    <section id="education" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">
            Education & <span className="text-primary">Experience</span>
          </h2>
          <p className="lead">
            My academic journey and professional experience in web development
          </p>
        </div>

        <div className="row">
          {/* Timeline */}
          <div className="col-lg-8 mb-5">
            <div className="timeline">
              {educationData.map((item, index) => (
                <div key={item.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                  <div className="timeline-content">
                    <div className="timeline-icon">
                      <i className={item.icon}></i>
                    </div>
                    <div className="timeline-card">
                      <div className="timeline-header">
                        <span className={`timeline-badge ${item.type}`}>
                          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        </span>
                        <span className="timeline-duration">{item.duration}</span>
                      </div>
                      <h4 className="timeline-title">{item.title}</h4>
                      <h6 className="timeline-subtitle">
                        {item.institution} • {item.location}
                      </h6>
                      <p className="timeline-description">{item.description}</p>
                      <div className="timeline-status">
                        <i className="fas fa-check-circle text-success me-1"></i>
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            {/* Certifications */}
            <div className="sidebar-section mb-4">
              <h3 className="sidebar-title">
                <i className="fas fa-certificate text-primary me-2"></i>
                Certifications
              </h3>
              <div className="certifications-list">
                {certifications.map((cert, index) => (
                  <div key={index} className="certification-item">
                    <div className="cert-header">
                      <h6 className="cert-name">{cert.name}</h6>
                      <span className="cert-date">{cert.date}</span>
                    </div>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <small className="cert-id">ID: {cert.credentialId}</small>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="sidebar-section">
              <h3 className="sidebar-title">
                <i className="fas fa-trophy text-primary me-2"></i>
                Achievements
              </h3>
              <div className="achievements-list">
                {achievements.map((achievement, index) => (
                  <div key={index} className="achievement-item">
                    <div className="achievement-icon">
                      <i className="fas fa-award"></i>
                    </div>
                    <div className="achievement-content">
                      <h6 className="achievement-title">{achievement.title}</h6>
                      <p className="achievement-desc">{achievement.description}</p>
                      <span className="achievement-year">{achievement.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Summary */}
            <div className="sidebar-section mt-4">
              <h3 className="sidebar-title">
                <i className="fas fa-chart-line text-primary me-2"></i>
                Learning Path
              </h3>
              <div className="learning-progress">
                <div className="progress-item">
                  <span>Frontend Development</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div className="progress-item">
                  <span>React.js</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '80%'}}></div>
                  </div>
                </div>
                <div className="progress-item">
                  <span>JavaScript</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '75%'}}></div>
                  </div>
                </div>
                <div className="progress-item">
                  <span>Backend Development</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '60%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;