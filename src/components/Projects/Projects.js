import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      title: 'Catalogz Template',
      description: 'A modern e-commerce catalog template with responsive design and interactive features built with HTML, CSS, and JavaScript.',
      image: 'https://via.placeholder.com/400x250/007bff/ffffff?text=Catalogz+Template',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Responsive Design'],
      category: 'frontend',
      github: 'https://github.com/saqlain-076/catalogz-template',
      live: 'https://catalogz-template-pelf.vercel.app/',
      featured: true
    },
    {
      id: 2,
      title: 'Catch Hub',
      description: 'A modern web application hub with clean design and smooth user interface built with modern web technologies.',
      image: 'https://via.placeholder.com/400x250/28a745/ffffff?text=Catch+Hub',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Responsive Design'],
      category: 'frontend',
      github: 'https://github.com/saqlain-076/catch-hub',
      live: 'https://catch-hub-six.vercel.app/',
      featured: true
    },
    {
      id: 3,
      title: 'Winter Gallery',
      description: 'A beautiful image gallery showcasing winter themes with elegant animations and responsive layout.',
      image: 'https://via.placeholder.com/400x250/17a2b8/ffffff?text=Winter+Gallery',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Image Gallery', 'Animations'],
      category: 'frontend',
      github: 'https://github.com/saqlain-076/winter-gallery',
      live: 'https://winter-gallery-omega.vercel.app/',
      featured: false
    },
    {
      id: 4,
      title: 'Whitepace Landing Page',
      description: 'A professional business landing page with modern design principles and smooth scrolling effects.',
      image: 'https://via.placeholder.com/400x250/6f42c1/ffffff?text=Whitepace',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Landing Page', 'Modern Design'],
      category: 'frontend',
      github: 'https://github.com/saqlain-076/whitepace-landing-page',
      live: 'https://whitepace-six.vercel.app/',
      featured: true
    },
    {
      id: 5,
      title: 'Student Registration System',
      description: 'A comprehensive student management system with registration, login, and data management features.',
      image: 'https://via.placeholder.com/400x250/fd7e14/ffffff?text=Student+System',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Form Handling', 'Data Management'],
      category: 'javascript',
      github: 'https://github.com/saqlain-076/student-registration-syestem',
      live: 'https://student-registration-syestem.vercel.app/',
      featured: false
    },
    {
      id: 6,
      title: 'Furniture E-Commerce',
      description: 'A complete e-commerce website for furniture with product catalog, shopping cart, and modern UI design.',
      image: 'https://via.placeholder.com/400x250/e83e8c/ffffff?text=Furniture+Store',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'E-commerce', 'Shopping Cart'],
      category: 'javascript',
      github: 'https://github.com/saqlain-076/furniture-e-commerce-community',
      live: 'https://furniture-e-commerce-community.vercel.app/',
      featured: true
    },
    {
      id: 7,
      title: 'Todo List App',
      description: 'A productivity app for managing daily tasks with features like add, edit, delete, and mark as complete.',
      image: 'https://via.placeholder.com/400x250/20c997/ffffff?text=Todo+App',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage', 'Task Management'],
      category: 'javascript',
      github: 'https://github.com/saqlain-076/todo-list-app',
      live: 'https://todo-list-app-theta-nine.vercel.app/',
      featured: false
    },
    {
      id: 8,
      title: 'Weather App',
      description: 'A responsive weather application that provides real-time weather information for any city using weather API.',
      image: 'https://via.placeholder.com/400x250/007bff/ffffff?text=Weather+App',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'API Integration', 'Weather Data'],
      category: 'javascript',
      github: 'https://github.com/saqlain-076/weather-app',
      live: 'https://weather-app-ten-green-51.vercel.app/',
      featured: true
    },
    {
      id: 9,
      title: 'Instagram Profile',
      description: 'A replica of Instagram profile interface with modern design and interactive elements.',
      image: 'https://via.placeholder.com/400x250/e1306c/ffffff?text=Insta+Profile',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Social Media UI', 'Profile Design'],
      category: 'frontend',
      github: 'https://github.com/saqlain-076/instagram-profiel',
      live: 'https://insta-profile-bot.vercel.app/',
      featured: false
    },
    {
      id: 10,
      title: 'Startup Landing Page',
      description: 'A professional startup landing page with modern animations, call-to-action sections, and responsive design.',
      image: 'https://via.placeholder.com/400x250/6610f2/ffffff?text=Startup',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Startup Theme', 'Business Landing'],
      category: 'frontend',
      github: 'https://github.com/saqlain-076/startup',
      live: 'https://startup123-ashen.vercel.app/',
      featured: true
    }
  ];

  const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'react', label: 'React.js' },
    { key: 'javascript', label: 'JavaScript' },
    { key: 'frontend', label: 'Frontend' }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">
            My <span className="text-primary">Projects</span>
          </h2>
          <p className="lead">
            A showcase of my work and the technologies I've mastered
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="filter-buttons text-center mb-5">
          {categories.map(category => (
            <button
              key={category.key}
              className={`btn ${filter === category.key ? 'btn-primary' : 'btn-outline-primary'} me-2 mb-2`}
              onClick={() => setFilter(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="row">
          {filteredProjects.map(project => (
            <div key={project.id} className="col-lg-4 col-md-6 mb-4">
              <div className={`card project-card h-100 ${project.featured ? 'featured-project' : ''}`}>
                {project.featured && (
                  <div className="featured-badge">
                    <i className="fas fa-star"></i> Featured
                  </div>
                )}
                
                <div className="project-image">
                  <img 
                    src={project.image} 
                    className="card-img-top" 
                    alt={project.title}
                  />
                  <div className="project-overlay">
                    <div className="project-links">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-outline-light btn-sm me-2"
                        title="View Code"
                      >
                        <i className="fab fa-github"></i>
                      </a>
                      <a 
                        href={project.live} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-light btn-sm"
                        title="Live Demo"
                      >
                        <i className="fas fa-external-link-alt"></i>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text flex-grow-1">{project.description}</p>
                  
                  <div className="technologies mb-3">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="badge bg-primary me-1 mb-1">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary btn-sm me-2"
                    >
                      <i className="fab fa-github me-1"></i>Code
                    </a>
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <i className="fas fa-eye me-1"></i>Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Profile Link */}
        <div className="text-center mt-5">
          <p className="mb-3">Want to see more of my work?</p>
          <a 
            href="https://github.com/saqlain-076" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-gradient"
          >
            <i className="fab fa-github me-2"></i>
            Visit My GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;