import { experience, education, skills, contact } from '../../data/portfolio';

function Resume() {
  return (
    <div className="resume">
      <div className="resume-header">
        <h2>OVERLORD</h2>
        <p className="resume-title">Senior Intergalactic Software Engineer</p>
        <div className="resume-contact">
          <span>{contact.email}</span>
          <span>•</span>
          <span>{contact.phone}</span>
          <span>•</span>
          <span>{contact.location}</span>
        </div>
      </div>

      <section className="resume-section">
        <h3>Professional Summary</h3>
        <p>
          Highly experienced software engineer with 8+ years of expertise in developing 
          scalable, mission-critical applications across multiple star systems. Specialized 
          in full-stack development, quantum computing, and AI-driven solutions. Proven track 
          record of leading cross-planetary development teams and delivering innovative 
          solutions that operate in extreme environments.
        </p>
      </section>

      <section className="resume-section">
        <h3>Technical Skills</h3>
        <div className="skills-grid">
          {skills.map((skillCategory, index) => (
            <div key={index} className="skill-category">
              <h4>{skillCategory.category}</h4>
              <div className="skill-tags">
                {skillCategory.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="skill-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section">
        <h3>Professional Experience</h3>
        {experience.map((job, index) => (
          <div key={index} className="experience-item">
            <div className="experience-header">
              <h4>{job.title}</h4>
              <span className="experience-period">{job.period}</span>
            </div>
            <div className="experience-company">
              <strong>{job.company}</strong> - {job.location}
            </div>
            <p className="experience-description">{job.description}</p>
            <ul className="experience-achievements">
              {job.achievements.map((achievement, achIndex) => (
                <li key={achIndex}>{achievement}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <h3>Education</h3>
        {education.map((edu, index) => (
          <div key={index} className="education-item">
            <div className="education-header">
              <h4>{edu.degree}</h4>
              <span className="education-period">{edu.period}</span>
            </div>
            <div className="education-institution">
              <strong>{edu.institution}</strong> - {edu.location}
            </div>
            <div className="education-details">
              <span>GPA: {edu.gpa}</span>
              {edu.honors && <span> • {edu.honors}</span>}
            </div>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <h3>Notable Achievements</h3>
        <ul>
          <li>Designed the first quantum-encrypted communication protocol used across 50+ star systems</li>
          <li>Led the development of autonomous space exploration AI that discovered 15 habitable planets</li>
          <li>Invented the Universal Programming Language (UPL) now used by 90% of galactic civilizations</li>
          <li>Authored "Intergalactic Software Architecture" - the standard textbook in 200+ universities</li>
          <li>Recipient of the Andromeda Award for Excellence in Software Engineering (2020)</li>
        </ul>
      </section>
    </div>
  );
}

export default Resume;