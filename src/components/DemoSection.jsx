import React, { useState } from 'react';
import './DemoSection.css';

const DemoSection = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hello, I’m your personal assistant. Ask me anything about the Harry Potter book.what would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Sample responses based on Game of Thrones content
  const sampleResponses = [
    "The author of Harry Potter is J.K. Rowling. Her full name is Joanne Rowling, and she originally published under the pen name J.K. Rowling."
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    // Clear chat and add user message
    setMessages([userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const randomResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: randomResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <section className="demo-section">
      <div className="demo-container">
        <div className="demo-header">
          <h2 className="demo-title">
            Try Our <span className="title-highlight">Live Demo</span>
          </h2>
          <p className="demo-subtitle">
            Interact with this chatbot, created using Chapter 1 of Harry Potter. Ask any question and see 
            intelligent responses in action.
          </p>
        </div>

        <div className="chatbot-demo">
          <div className="chat-header">
            <div className="bot-info">
              <div className="bot-avatar">
 
              </div>
              <div className="bot-details">
                <h3 className="bot-name">Harry Potter chapter1.pdf</h3>
                <span className="bot-status">
                  <span className="status-dot"></span>
                  Online
                </span>
              </div>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.type}-message`}>
                <div className="message-avatar">
                  {message.type === 'bot' ? (
                    <img src='/bookCover.png' className='bot-avatar'/>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  )}
                </div>
                <div className="message-content">
                  <div className="message-bubble">
                    {message.text}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="message bot-message">
                <div className="message-avatar">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14,2 14,8 20,8"/>
                  </svg>
                </div>
                <div className="message-content">
                  <div className="message-bubble typing-indicator">
                    <div className="typing-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <form className="chat-input-form" onSubmit={handleSubmit}>
            <div className="input-wrapper">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a question about your documents..."
                className="chat-input"
                disabled={isTyping}
              />
              <button type="submit" className="send-button" disabled={!inputValue.trim() || isTyping}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22,2 15,22 11,13 2,9 22,2"/>
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;