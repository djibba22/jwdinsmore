import { useState } from 'react';
import { projects } from '../data/portfolio';
import ProjectCard from '../components/Portfolio/ProjectCard';

function Portfolio() {
  const [expandedProject, setExpandedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const handleToggleProject = (projectId) => {
    setExpandedProject(prev => prev === projectId ? null : projectId);
  };

  // Get unique technologies for filtering
  const allTechnologies = [...new Set(projects.flatMap(project => project.technologies))];
  
  // Filter projects based on selected technology
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.technologies.includes(filter));

  // Separate featured and regular projects
  const featuredProjects = filteredProjects.filter(project => project.featured);
  const regularProjects = filteredProjects.filter(project => !project.featured);

  return (
    <div className="portfolio-page">
      <div className="container">
        {/* Header */}
        <section className="portfolio-header">
          <h1 className="fade-in">My Galactic Projects</h1>
          <p className="portfolio-description fade-in">
            A collection of software solutions spanning multiple galaxies. Each project represents 
            innovative solutions to complex challenges in space exploration, AI, and quantum computing.
          </p>
        </section>

        {/* Filter Section - Demonstrates Props and Conditional Rendering */}
        <section className="portfolio-filters">
          <h3>Filter by Technology:</h3>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Projects ({projects.length})
            </button>
            {allTechnologies.slice(0, 8).map(tech => {
              const count = projects.filter(p => p.technologies.includes(tech)).length;
              return (
                <button
                  key={tech}
                  className={`filter-btn ${filter === tech ? 'active' : ''}`}
                  onClick={() => setFilter(tech)}
                >
                  {tech} ({count})
                </button>
              );
            })}
          </div>
        </section>

        {/* Conditional Rendering - Show different content based on filter */}
        {filteredProjects.length === 0 ? (
          <div className="no-projects">
            <h3>No projects found for "{filter}"</h3>
            <p>Try selecting a different technology filter.</p>
            <button 
              className="btn btn-primary"
              onClick={() => setFilter('all')}
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <>
            {/* Featured Projects */}
            {featuredProjects.length > 0 && (
              <section className="featured-projects">
                <h2>⭐ Featured Projects</h2>
                <div className="projects-grid">
                  {featuredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      isExpanded={expandedProject === project.id}
                      onToggle={handleToggleProject}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Regular Projects */}
            {regularProjects.length > 0 && (
              <section className="regular-projects">
                <h2>All Projects</h2>
                <div className="projects-grid">
                  {regularProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      isExpanded={expandedProject === project.id}
                      onToggle={handleToggleProject}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* Stats Section */}
        <section className="portfolio-stats">
          <div className="stats-container">
            <div className="stat-box">
              <h3>{projects.length}</h3>
              <p>Total Projects</p>
            </div>
            <div className="stat-box">
              <h3>{allTechnologies.length}</h3>
              <p>Technologies Used</p>
            </div>
            <div className="stat-box">
              <h3>{featuredProjects.length}</h3>
              <p>Featured Projects</p>
            </div>
            <div className="stat-box">
              <h3>50+</h3>
              <p>Star Systems Served</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="portfolio-cta">
          <div className="cta-content">
            <h2>Interested in Working Together?</h2>
            <p>
              I'm always excited to collaborate on innovative projects that push the boundaries 
              of technology. Let's build something extraordinary together!
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary">
                Start a Project
              </a>
              <a 
                href="https://github.com/overlord" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                View All Code
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Portfolio;