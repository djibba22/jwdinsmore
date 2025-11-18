import { Link } from 'react-router-dom';
import { skills } from '../data/portfolio';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content fade-in">
            <img 
              src="/alien_profile.jpg" 
              alt="Overlord - Intergalactic Software Engineer"
              className="profile-image"
            />
            <h1>Welcome! I'm Overlord</h1>
            <p className="hero-subtitle">
              Intergalactic Software Engineer & Quantum Code Architect
            </p>
            <p>
              I'm passionate about building scalable, mission-critical applications that operate 
              across multiple star systems. With expertise in quantum computing, AI, and 
              advanced algorithms, I transform complex galactic challenges into elegant code solutions.
            </p>
            <div className="hero-buttons">
              <Link to="/portfolio" className="btn btn-primary">
                View My Projects 🚀
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Get In Touch 📡
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
            <div className="slide-in">
              <h2>About Me</h2>
              <p>
                As a Senior Intergalactic Software Engineer, I've spent the last 8+ years 
                developing cutting-edge solutions that operate in the most extreme environments 
                across the galaxy. My work spans from quantum-encrypted communication systems 
                to autonomous AI that explores uncharted star systems.
              </p>
              <p>
                I believe in writing code that not only solves today's problems but adapts 
                to challenges we haven't even discovered yet. Whether it's building real-time 
                analytics platforms that process terabytes of cosmic data or designing 
                fault-tolerant systems that maintain 99.999% uptime during solar storms, 
                I approach every project with precision and innovation.
              </p>
              <div className="stats-grid" style={{ marginTop: '2rem' }}>
                <div className="stat-item">
                  <h3 style={{ color: 'var(--primary-navy)', margin: 0 }}>50+</h3>
                  <p style={{ margin: 0, color: 'var(--text-light)' }}>Star Systems Served</p>
                </div>
                <div className="stat-item">
                  <h3 style={{ color: 'var(--primary-navy)', margin: 0 }}>25+</h3>
                  <p style={{ margin: 0, color: 'var(--text-light)' }}>Team Members Led</p>
                </div>
                <div className="stat-item">
                  <h3 style={{ color: 'var(--primary-navy)', margin: 0 }}>99.999%</h3>
                  <p style={{ margin: 0, color: 'var(--text-light)' }}>System Uptime</p>
                </div>
              </div>
            </div>
            <div className="fade-in">
              <div className="about-image">
                <div style={{ 
                  background: 'linear-gradient(135deg, var(--primary-navy), var(--secondary-navy))',
                  borderRadius: 'var(--radius-lg)',
                  padding: '3rem',
                  textAlign: 'center',
                  color: 'var(--white)'
                }}>
                  <h3 style={{ color: 'var(--white)', marginBottom: '1rem' }}>My Mission</h3>
                  <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                    "To bridge the gap between imagination and reality through code, 
                    creating software solutions that push the boundaries of what's 
                    possible across the known universe."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="text-center mb-4">Core Technologies</h2>
          <div className="skills-showcase">
            {skills.slice(0, 4).map((skillCategory, index) => (
              <div key={index} className="skill-showcase-item fade-in">
                <h3>{skillCategory.category}</h3>
                <div className="skill-showcase-tags">
                  {skillCategory.technologies.slice(0, 6).map((tech, techIndex) => (
                    <span key={techIndex} className="tech-highlight">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link to="/contact" className="btn btn-outline">
              See Full Technical Arsenal →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="cta-section text-center">
            <h2>Ready to Build Something Extraordinary?</h2>
            <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Let's collaborate on your next intergalactic project. From quantum algorithms 
              to full-stack applications, I'm here to help bring your vision to life.
            </p>
            <div className="hero-buttons">
              <Link to="/portfolio" className="btn btn-primary">
                Explore My Work
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;