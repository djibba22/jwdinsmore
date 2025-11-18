function ProjectCard({ project, isExpanded, onToggle }) {
  const {
    title,
    description,
    image,
    technologies,
    liveUrl,
    githubUrl,
    featured
  } = project;

  return (
    <div className={`card project-card ${featured ? 'featured' : ''}`}>
      <div className="project-image">
        <img 
          src={image} 
          alt={title}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/400x250/1a237e/ffffff?text=${encodeURIComponent(title)}`;
          }}
        />
        {featured && <span className="featured-badge">Featured</span>}
      </div>
      
      <div className="card-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">
          {isExpanded ? description : `${description.substring(0, 120)}...`}
        </p>
        
        <div className="project-technologies">
          {technologies.map((tech, index) => (
            <span key={index} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
        
        {/* Conditional Rendering - Show/Hide full description */}
        {description.length > 120 && (
          <button 
            className="btn btn-outline btn-sm"
            onClick={() => onToggle(project.id)}
            style={{ marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
          >
            {isExpanded ? 'Show Less' : 'Read More'}
          </button>
        )}
      </div>
      
      <div className="card-footer">
        <div className="project-links">
          {liveUrl && (
            <a 
              href={liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Live Demo
            </a>
          )}
          {githubUrl && (
            <a 
              href={githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              View Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;