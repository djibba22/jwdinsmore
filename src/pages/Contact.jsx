import { useState } from 'react';
import ContactForm from '../components/Contact/ContactForm';
import Resume from '../components/Contact/Resume';
import { contact } from '../data/portfolio';

function Contact() {
  const [activeTab, setActiveTab] = useState('contact');

  return (
    <div className="contact-page">
      <div className="container">
        {/* Header */}
        <section className="contact-header">
          <h1 className="fade-in">Get In Touch</h1>
          <p className="contact-description fade-in">
            Ready to embark on an intergalactic development journey? Let's connect and build 
            something extraordinary together. I'm always excited to discuss new projects, 
            innovative ideas, and potential collaborations.
          </p>
        </section>

        {/* Tab Navigation - Demonstrates Conditional Rendering */}
        <section className="contact-tabs">
          <div className="tab-buttons">
            <button 
              className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
              onClick={() => setActiveTab('contact')}
            >
              📡 Contact Me
            </button>
            <button 
              className={`tab-btn ${activeTab === 'resume' ? 'active' : ''}`}
              onClick={() => setActiveTab('resume')}
            >
              📄 View Resume
            </button>
          </div>

          {/* Conditional Rendering - Show different content based on active tab */}
          <div className="tab-content">
            {activeTab === 'contact' ? (
              <div className="contact-tab">
                <div className="contact-grid">
                  <div className="contact-info">
                    <h2>Let's Connect Across the Galaxy</h2>
                    <p>
                      Whether you're looking to build the next breakthrough application, 
                      need consultation on quantum computing architecture, or want to 
                      discuss the future of intergalactic software development, I'm here to help.
                    </p>
                    
                    <div className="contact-methods">
                      <div className="contact-method">
                        <h4>📧 Email</h4>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      </div>
                      
                      <div className="contact-method">
                        <h4>📞 Quantum Phone</h4>
                        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                      </div>
                      
                      <div className="contact-method">
                        <h4>📍 Current Location</h4>
                        <span>{contact.location}</span>
                      </div>
                      
                      <div className="contact-method">
                        <h4>🔗 Professional Links</h4>
                        <div className="social-links">
                          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                            LinkedIn
                          </a>
                          <a href={contact.github} target="_blank" rel="noopener noreferrer">
                            GitHub
                          </a>
                          <a href={contact.website} target="_blank" rel="noopener noreferrer">
                            Portfolio
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="availability-status">
                      <h4>🚀 Current Availability</h4>
                      <div className="status-indicator">
                        <span className="status-dot available"></span>
                        <span>Available for new projects</span>
                      </div>
                      <p>
                        I'm currently accepting new freelance projects and full-time opportunities 
                        for positions that involve cutting-edge technology and complex problem-solving.
                      </p>
                    </div>
                  </div>
                  
                  <div className="contact-form-container">
                    <ContactForm />
                  </div>
                </div>
              </div>
            ) : (
              <div className="resume-tab">
                <div className="resume-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => window.print()}
                  >
                    🖨️ Print Resume
                  </button>
                  <a 
                    href="/resume-overlord.pdf" 
                    download
                    className="btn btn-secondary"
                  >
                    📥 Download PDF
                  </a>
                </div>
                <Resume />
              </div>
            )}
          </div>
        </section>

        {/* Fun Facts Section */}
        <section className="fun-facts">
          <h2>Fun Facts About Working With Me</h2>
          <div className="facts-grid">
            <div className="fact-card">
              <div className="fact-icon">☕</div>
              <h4>Quantum Coffee Consumer</h4>
              <p>I run on premium space coffee and can code effectively across multiple time zones simultaneously.</p>
            </div>
            <div className="fact-card">
              <div className="fact-icon">🌌</div>
              <h4>Universal Communicator</h4>
              <p>Fluent in 15+ programming languages and can communicate with any species in the known galaxy.</p>
            </div>
            <div className="fact-card">
              <div className="fact-icon">⚡</div>
              <h4>Lightning Response Time</h4>
              <p>Average response time to messages: 4.7 Earth hours (accounting for light-speed delays).</p>
            </div>
            <div className="fact-card">
              <div className="fact-icon">🎯</div>
              <h4>Mission-Critical Focus</h4>
              <p>99.9% project completion rate with zero galactic incidents caused by my code.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Contact;