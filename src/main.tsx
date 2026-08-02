import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { peekStore, script } from './mockApi.ts';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).peekStore = peekStore;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).script = script;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
