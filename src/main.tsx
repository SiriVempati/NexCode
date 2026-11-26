import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Preserve existing learner data when upgrading from the previous brand to NexCode.
if (typeof window !== 'undefined') {
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const oldKey = localStorage.key(i);
      if (oldKey?.startsWith('skillverse_')) {
        const newKey = oldKey.replace(/^skillverse_/, 'nexcode_');
        if (localStorage.getItem(newKey) === null) {
          const value = localStorage.getItem(oldKey);
          if (value !== null) localStorage.setItem(newKey, value);
        }
      }
    }
  } catch (error) {
    console.warn('NexCode could not migrate legacy local data:', error);
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
