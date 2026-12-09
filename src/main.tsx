import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './styles/base.css';
import './styles/react.css';
const root = document.getElementById('root');
if (!root) throw new Error('No se encontró el punto de entrada de la aplicación.');
createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
