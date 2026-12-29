import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import './styles/main.scss';
import App from './App.js';

import whatif from './scripts/main.js';
window.whatif = whatif || null;

const root = createRoot(document.querySelector('#app'));
root.render(
    <Router basename="/whatif">
        <App />
    </Router>
);

whatif.init();