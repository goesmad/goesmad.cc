import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './routes/Home.js';

export default () => {
    return (
        <>
            <main>
                <div className="page">
                    <Routes>
                        <Route path="/" element={<Home />} />
                    </Routes>
                </div>
            </main>
        </>
    );
}