import React from 'react';
import { useConversation } from '../../context/ConversationContext';
import './ConversationHistory.css';

const ConversationHistory = () => {
  const { state, dispatch } = useConversation();
  
  const handleNewConversation = () => {
    dispatch({ type: 'ADD_CONVERSATION', payload: {} });
  };

  const handleConversationClick = (id) => {
    dispatch({ type: 'SET_ACTIVE_CONVERSATION', payload: id });
  };

  const handleDeleteConversation = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this conversation?')) {
      dispatch({ type: 'DELETE_CONVERSATION', payload: id });
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(state.conversations);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'conversations.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const conversations = JSON.parse(e.target.result);
          dispatch({ type: 'IMPORT_CONVERSATIONS', payload: conversations });
        } catch (error) {
          alert('Error importing conversations: Invalid file format');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className={`conversation-history ${state.isHistoryOpen ? 'open' : ''}`}>
      <div className="history-header">
        <h2>Conversations</h2>
        <button className="new-chat-btn" onClick={handleNewConversation}>
          <span className="icon">✨</span> New Chat
        </button>
      </div>

      <div className="conversation-list">
        {state.conversations.map((conv) => (
          <div
            key={conv.id}
            className={`conversation-item ${conv.id === state.activeConversationId ? 'active' : ''}`}
            onClick={() => handleConversationClick(conv.id)}
          >
            <div className="conversation-info">
              <span className="conversation-title">{conv.title}</span>
              <span className="conversation-preview">{conv.lastMessage}</span>
              <span className="conversation-date">
                {new Date(conv.timestamp).toLocaleDateString()}
              </span>
            </div>
            <button
              className="delete-btn"
              onClick={(e) => handleDeleteConversation(e, conv.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="history-actions">
        <button className="export-btn" onClick={handleExport}>
          <span className="icon">📤</span> Export
        </button>
        <label className="import-btn">
          <span className="icon">📥</span> Import
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </label>
      </div>
    </div>
  );
};

export default ConversationHistory;
