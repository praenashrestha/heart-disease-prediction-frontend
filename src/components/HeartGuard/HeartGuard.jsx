import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HeartGuard.css';
import pic1 from '../../assets/pic1.jpg';

const HeartGuard = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <div className="heartguard-container">
      {/* Header */}
      <header className="header">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">❤️</span>
            <span className="logo-text">HEARTCARE</span>
          </div>
          <nav className="navigation">
            <a href="#home" className="nav-link">HOME</a>
            <a href="#about" className="nav-link">ABOUT</a>
            <a href="#contact" className="nav-link">CONTACT US</a>
            <button className="login-btn" onClick={handleLoginClick}>LOGIN / REGISTER</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">HeartCare</h1>
            <p className="hero-description">
              Our advanced AI-powered system helps predict potential 
              heart conditions early and connects you with qualified 
              cardiologists for personalized care. Take control of your 
              heart health with intelligent monitoring today.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">Get Started</button>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>
          <div className="hero-image">
            <img src={pic1} alt="Heart Analysis Visualization" className="hero-img" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">
              <span>🫀</span>
            </div>
            <h3 className="feature-title">Heart Risk Prediction</h3>
            <p className="feature-description">
              Advanced machine learning algorithms analyze your cardiovascular 
              data to provide accurate heart disease risk assessments 
              and early warning detection.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <span>👨‍⚕️</span>
            </div>
            <h3 className="feature-title">Doctor Recommendations</h3>
            <p className="feature-description">
              Connect with qualified cardiologists and heart specialists 
              based on your specific condition, location, and insurance 
              for personalized medical care.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <span>📊</span>
            </div>
            <h3 className="feature-title">Health Monitoring</h3>
            <p className="feature-description">
              Monitor your cardiovascular health metrics over time and 
              track improvements in your heart wellness journey 
              and treatment progress.
            </p>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2025 HeartGuard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HeartGuard;
