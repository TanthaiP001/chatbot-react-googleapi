import React from "react";
import "./App.css";
import ChatWidget from "./components/common/ChatWidget";
import Navbar from "./components/layout/Navbar";
import AnimatedTitle from "./components/common/AnimatedTitle";
import ConversationHistory from "./components/chat/ConversationHistory";
import { ConversationProvider } from "./context/ConversationContext";
import "./styles/components.css";

function App() {
  return (
    <ConversationProvider>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <AnimatedTitle />
          <ConversationHistory />
          <ChatWidget />
        </main>
      </div>
    </ConversationProvider>
  );
}

export default App;