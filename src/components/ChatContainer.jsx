import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { sendMessage } from '../services/googleai';

const ChatContainer = () => {
  const [messages, setMessages] = useState([
    { text: '✨ Greetings! I am your mystical AI assistant. How may I assist you today? ✨', isBot: true }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message) => {
    try {
      // Add user message
      setMessages(prev => [...prev, { text: message, isBot: false }]);
      setIsLoading(true);

      // Get response from OpenAI
      const response = await sendMessage(message);
      
      // Add bot response
      setMessages(prev => [...prev, { 
        text: response, 
        isBot: true 
      }]);
    } catch (error) {
      // Add error message
      setMessages(prev => [...prev, { 
        text: "Sorry, I encountered an error. Please try again.", 
        isBot: true,
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>✨ V Agent ✨</h2>
      </div>
      
      <div className="messages-container">
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            message={message.text}
            isBot={message.isBot}
            isError={message.isError}
          />
        ))}
        {isLoading && (
          <div className="chat-message bot">
            <div className="message-content">
              <div className="avatar">🤖</div>
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default ChatContainer;
