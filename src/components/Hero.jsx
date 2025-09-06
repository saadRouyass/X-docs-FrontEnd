import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <main className="hero">
      <div className="hero-container">
        <div className="announcement">
          <span className="announcement-text">
            Announcing our new AI-powered features. 
          </span>
          <a href="#" className="announcement-link">
            Read more →
          </a>
        </div>
        
        <h1 className="hero-title">
          Transform Your <span className="highlight">Documents</span>
          <br />
          Into Intelligent <span className="highlight">Chatbots</span>
        </h1>
        
        <p className="hero-description">
          Upload your documents, PDFs, and data files to create powerful AI chatbots
          that can answer questions, provide insights, and engage with your users in
          natural conversations.
        </p>
        
        <div className="hero-actions">
          <button className="start-building-btn">
            Start Building
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <button className="watch-demo-btn">Watch Demo</button>
        </div>
      </div>
    </main>
  );
};

export default Hero;