import React, { createContext, useContext, useReducer } from 'react';

const ConversationContext = createContext();

const initialState = {
  conversations: [],
  activeConversationId: null,
  isHistoryOpen: false
};

const conversationReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_CONVERSATION':
      const newConversation = {
        id: Date.now().toString(),
        title: action.payload.title || `Conversation ${state.conversations.length + 1}`,
        messages: [],
        timestamp: new Date().toISOString(),
        lastMessage: ''
      };
      return {
        ...state,
        conversations: [...state.conversations, newConversation],
        activeConversationId: newConversation.id
      };

    case 'SET_ACTIVE_CONVERSATION':
      return {
        ...state,
        activeConversationId: action.payload
      };

    case 'ADD_MESSAGE':
      return {
        ...state,
        conversations: state.conversations.map(conv =>
          conv.id === state.activeConversationId
            ? {
                ...conv,
                messages: [...conv.messages, action.payload],
                lastMessage: action.payload.text
              }
            : conv
        )
      };

    case 'DELETE_CONVERSATION':
      return {
        ...state,
        conversations: state.conversations.filter(conv => conv.id !== action.payload),
        activeConversationId: state.activeConversationId === action.payload
          ? state.conversations[0]?.id || null
          : state.activeConversationId
      };

    case 'TOGGLE_HISTORY':
      return {
        ...state,
        isHistoryOpen: !state.isHistoryOpen
      };

    case 'IMPORT_CONVERSATIONS':
      return {
        ...state,
        conversations: action.payload,
        activeConversationId: action.payload[0]?.id || null
      };

    default:
      return state;
  }
};

export const ConversationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(conversationReducer, initialState);

  const value = {
    state,
    dispatch,
    activeConversation: state.conversations.find(
      conv => conv.id === state.activeConversationId
    )
  };

  return (
    <ConversationContext.Provider value={value}>
      {children}
    </ConversationContext.Provider>
  );
};

export const useConversation = () => {
  const context = useContext(ConversationContext);
  if (!context) {
    throw new Error('useConversation must be used within a ConversationProvider');
  }
  return context;
};
