import React from 'react';
import './Navbar.css';
import logoIcon from '../assets/heart.png';

function Navbar(props) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <img src={logoIcon} alt="Logo" className="navbar-icon-img" />
          <span className="navbar-title">Svasti Health</span>
        </div>
        <div className="navbar-links">
          <button
            onClick={function() { props.setCurrentPage('home'); }}
            className={props.currentPage === 'home' ? 'nav-link active' : 'nav-link'}
          >
            Home
          </button>
          <button
            onClick={function() { props.setCurrentPage('login'); }}
            className={props.currentPage === 'login' ? 'nav-link active' : 'nav-link'}
          >
            Login
          </button>
          <button
            onClick={function() { props.setCurrentPage('register'); }}
            className={props.currentPage === 'register' ? 'nav-link active' : 'nav-link'}
          >
            Register
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;