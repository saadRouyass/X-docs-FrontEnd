import React from 'react';
import { Route,Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src='/LOGO2.png' className='logoImage'/>
        </div>
        
        <nav className="nav">
          <a  className="nav-link">Features</a>
          <a className="nav-link">Demo</a>
          <a  className="nav-link">Pricing</a>
          <a  className="nav-link">Docs</a>
          <a  className="nav-link">About</a>
        </nav>
        
        <div className="header-actions">
          <button className="theme-toggle" aria-label="Toggle theme">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
          </button>
          <Link to="/Sign-in"><button className="sign-in-btn">Sign In</button></Link>
          <Link to="/Sign-up"><button className="get-started-btn">Get Started</button></Link>
        </div>
      </div>
    </header>
  );
};

export default Header;