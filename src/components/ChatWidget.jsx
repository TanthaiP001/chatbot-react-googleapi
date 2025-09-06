import React, { useState } from 'react';
import ChatContainer from './ChatContainer';
import './ChatWidget.css';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-window">
          <ChatContainer onClose={() => setIsOpen(false)} />
        </div>
      )}
      <button 
        className={`chat-toggle-button ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <span className="close-icon">×</span>
        ) : (
          <span className="chat-icon">💬</span>
        )}
      </button>
    </div>
  );
};

export default ChatWidget;
