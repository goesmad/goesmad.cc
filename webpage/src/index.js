import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import './styles/main.scss';
import App from './App.js';

import goesmad from './scripts/main.js';
window.goesmad = goesmad || null;

const root = createRoot(document.querySelector('#app'));
root.render(
    <Router>
        <App />
    </Router>
);

goesmad.init();