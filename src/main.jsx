import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import './styles/fonts.css';
import './styles/main.css';

const root = document.getElementById('root');
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>;

// Prerendered pages hydrate. A query string (catalogue filters) or the SPA fallback shell renders fresh.
if (root.hasChildNodes() && !location.search) hydrateRoot(root, app);
else { root.textContent = ''; createRoot(root).render(app); }
