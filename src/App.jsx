import React, { useState } from 'react';
import ChatInput from './components/ChatInput';
import ChatMessages from './components/ChatMessages';

function App() {
  const [messages, setMessages] = useState([]);

  // Persist the input position across page reloads
  const [inputPosition, setInputPosition] = useState(
    () => localStorage.getItem('inputPosition') || 'top'
  );

  function toggleInputPosition() {
    const next = inputPosition === 'top' ? 'bottom' : 'top';
    setInputPosition(next);
    localStorage.setItem('inputPosition', next);
  }

  return (
    <div
      className={`chatbot-container ${inputPosition === 'top'
          ? 'chatbot-container-top'
          : 'chatbot-container-bottom'
        }`}
    >
      {/* Fixed link at the very bottom of the viewport */}
      <div className="position-switcher-container">
        <a className="position-switcher" onClick={toggleInputPosition}>
          Move textbox to {inputPosition === 'top' ? 'bottom' : 'top'}
        </a>
      </div>

      {/* Swap order of input / messages based on position */}
      {inputPosition === 'top' ? (
        <>
          <ChatInput setMessages={setMessages} />
          <ChatMessages messages={messages} inputPosition={inputPosition} />
        </>
      ) : (
        <>
          <ChatMessages messages={messages} inputPosition={inputPosition} />
          <ChatInput setMessages={setMessages} />
        </>
      )}
    </div>
  );
}

export default App;
