import React, { useState } from 'react';
import './LoginPage.css';
import loginIcon from '../assets/heart.png';

function LoginPage(props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    if (email === '' || password === '') {
      alert('Please fill in all fields');
      return;
    }
    alert('Login attempted with email: ' + email);
    setEmail('');
    setPassword('');
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <img src={loginIcon} alt="Login" className="login-icon-img" />
          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">Login to access your health dashboard</p>
        </div>

        <div className="login-form">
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
              placeholder="Enter your password"
            />
          </div>

          <button onClick={handleLogin} className="form-button">
            Login
          </button>
        </div>

        <p className="form-footer">
          Don't have an account?{' '}
          <button 
            onClick={function() { props.setCurrentPage('register'); }}
            className="form-link"
          >
            Register here
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;