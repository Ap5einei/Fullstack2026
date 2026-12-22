import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router';
import StateManager from './context/StateManager';
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <BrowserRouter>
  <StateManager>
    <App />
  </StateManager>
  </BrowserRouter>
  </StrictMode>,
)
