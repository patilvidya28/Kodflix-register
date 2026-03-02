import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-overlay"></div>
      
      {/* Navbar */}
      <nav className="landing-nav">
        <div className="landing-logo">KODFLIX</div>
        <button className="signin-btn" onClick={() => navigate('/login')}>
          Sign In
        </button>
      </nav>

      {/* Hero Content */}
      <div className="landing-hero">
        <h1>Unlimited movies, TV shows, and more</h1>
        <h2>Watch anywhere. Cancel anytime.</h2>
        <p>Ready to watch? Enter your email to create or restart your membership.</p>
        
        <div className="landing-cta">
          <button className="get-started-btn" onClick={() => navigate('/signup')}>
            Get Started
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="landing-features">
        <div className="feature">
          <h3>Enjoy on your TV</h3>
          <p>Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.</p>
        </div>
        <div className="feature">
          <h3>Download your shows to watch offline</h3>
          <p>Save your favorites easily and always have something to watch.</p>
        </div>
        <div className="feature">
          <h3>Watch everywhere</h3>
          <p>Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} KODFLIX. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
