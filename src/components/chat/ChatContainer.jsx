import React, { useRef, useEffect, useState } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import MagicPortal from '../common/MagicPortal';
import { sendMessage } from '../../services/api/googleai';
import { useConversation } from '../../context/ConversationContext';

const ChatContainer = () => {
  const { state, dispatch, activeConversation } = useConversation();
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages]);

  useEffect(() => {
    if (!activeConversation) {
      dispatch({ 
        type: 'ADD_CONVERSATION',
        payload: { 
          title: 'New Chat',
          messages: [{ 
            text: '✨ Welcome to V AGENT. Your virtual intelligence assistant is ready to serve. ✨',
            isBot: true 
          }]
        }
      });
    }
  }, []);

  const handleSendMessage = async (message) => {
    try {
      dispatch({
        type: 'ADD_MESSAGE',
        payload: { text: message, isBot: false }
      });
      
      setIsLoading(true);

      const response = await sendMessage(message);
      
      dispatch({
        type: 'ADD_MESSAGE',
        payload: { text: response, isBot: true }
      });
    } catch (error) {
      dispatch({
        type: 'ADD_MESSAGE',
        payload: { 
          text: "Sorry, I encountered an error. Please try again.",
          isBot: true,
          isError: true
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button 
          className="history-toggle"
          onClick={() => dispatch({ type: 'TOGGLE_HISTORY' })}
        >
          📚
        </button>
        <h2>✨ V Agent ✨</h2>
      </div>
      
      <div className="messages-container">
        {activeConversation?.messages.map((message, index) => (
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
              <div className="avatar">🔮</div>
              <MagicPortal />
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
