import React, { useState } from 'react';
import './RegisterPage.css';
import registerIcon from '../assets/heart.png';

function RegisterPage(props) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleRegister() {
    if (fullName === '' || email === '' || password === '') {
      alert('Please fill in all fields');
      return;
    }
    alert('Account created for: ' + fullName);
    setFullName('');
    setEmail('');
    setPassword('');
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <img src={registerIcon} alt="Register" className="register-icon-img" />
          <h2 className="register-title">Create Account</h2>
          <p className="register-subtitle">Join Svasti Health today</p>
        </div>

        <div className="register-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={function(event) { setFullName(event.target.value); }}
              className="form-input"
              placeholder="Enter Your Full Name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={function(event) { setEmail(event.target.value); }}
              className="form-input"
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={function(event) { setPassword(event.target.value); }}
              className="form-input"
              placeholder="Set Strong Password"
            />
          </div>

          <button onClick={handleRegister} className="form-button">
            Create Account
          </button>
        </div>

        <p className="form-footer">
          Already have an account?{' '}
          <button 
            onClick={function() { props.setCurrentPage('login'); }}
            className="form-link"
          >
            Login here
          </button>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;