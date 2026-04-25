import React from 'react';
import ChatInterface from './components/ChatInterface';

/**
 * Main Application Component
 * Wraps the ChatInterface and sets the global background structure.
 * @returns {React.JSX.Element} The rendered root component
 */
function App() {
  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
      <ChatInterface />
    </div>
  );
}

export default App;
