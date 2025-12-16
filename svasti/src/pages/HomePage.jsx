import React from 'react';
import './HomePage.css';
import videoIcon from '../assets/video.png';
import doctorsIcon from '../assets/doctors.png';
import securityIcon from '../assets/secure.png';

function HomePage(props) {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1 className="hero-title">
          Svasti Telemedicine and Health Management System
        </h1>
        <p className="hero-description">
          Your comprehensive online healthcare solution. Connect with healthcare
          professionals from the comfort of your home and manage your health
          records seamlessly.
        </p>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <img src={videoIcon} alt="Video" className="feature-icon" />
          <h3 className="feature-title">Video Consultations</h3>
          <p className="feature-description">
            Connect with doctors through secure video calls anytime, anywhere
          </p>
        </div>
        <div className="feature-card">
          <img src={doctorsIcon} alt="Doctors" className="feature-icon" />
          <h3 className="feature-title">Expert Doctors</h3>
          <p className="feature-description">
            Access a network of qualified healthcare professionals
          </p>
        </div>
        <div className="feature-card">
          <img src={securityIcon} alt="Security" className="feature-icon" />
          <h3 className="feature-title">Secure & Private</h3>
          <p className="feature-description">
            Your health data is encrypted and kept confidential
          </p>
        </div>
      </div>

      <div className="cta-section">
        <h2 className="cta-title">Get Started Today</h2>
        <p className="cta-description">
          Join thousands of patients who trust Svasti for their healthcare needs
        </p>
        <div className="cta-buttons">
          <button
            onClick={function() { props.setCurrentPage('register'); }}
            className="btn btn-primary"
          >
            Create Account
          </button>
          <button
            onClick={function() { props.setCurrentPage('login'); }}
            className="btn btn-secondary"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;