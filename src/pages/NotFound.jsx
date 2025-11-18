import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <div className="container">
        <div className="not-found-content">
          <div className="error-visual">
            <h1 className="error-code">404</h1>
            <div className="error-icon">🛸</div>
          </div>
          
          <div className="error-message">
            <h2>Oops! This page got lost in space</h2>
            <p>
              It seems like this page has drifted into an unknown sector of the galaxy. 
              Even my advanced navigation systems can't locate it!
            </p>
            <p>
              Don't worry though - let's get you back to civilized space.
            </p>
          </div>
          
          <div className="error-actions">
            <Link to="/" className="btn btn-primary">
              Return to Home Base 🏠
            </Link>
            <Link to="/portfolio" className="btn btn-secondary">
              View My Projects 🚀
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Send a Distress Signal 📡
            </Link>
          </div>
          
          <div className="error-suggestions">
            <h4>Possible destinations:</h4>
            <ul>
              <li><Link to="/">Home - My main command center</Link></li>
              <li><Link to="/portfolio">Portfolio - Showcase of galactic projects</Link></li>
              <li><Link to="/contact">Contact - Get in touch across the universe</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;