import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Footer  from './components/Footer.js';
import Home    from './routes/Home.js';
import Privacy from './routes/Privacy.js';
import Game    from './routes/Game.js';

export default () => {
    const location = useLocation();
    const show_footer = !['/artdashpuzzles/'].includes(location.pathname);

    return (
        <>
            <main>
                <div className="page">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/privacy/" element={<Privacy />} />
                        <Route path="/artdashpuzzles/" element={<Game src="../../public/media/games/artdashpuzzles/artdashpuzzles.html" title="ArtDashPuzzles" />} />
                    </Routes>
                </div>
            </main>
            {show_footer && <Footer />}
        </>
    );
}