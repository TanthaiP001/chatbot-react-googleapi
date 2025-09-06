import React from 'react';

const ChatMessage = ({ message, isBot, isError }) => {
  return (
    <div className={`chat-message ${isBot ? 'bot' : 'user'} ${isError ? 'error' : ''}`}>
      <div className="message-content">
        <div className="avatar">
          {isBot ? '🔮' : '👤'}
        </div>
        <div className="message-text">
          {message}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
