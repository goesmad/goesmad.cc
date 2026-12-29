import React from 'react';
import Icon from './Icon.js';

export default () => {
    return (
        <footer>
            <div className="container footer-content">
                <p>GoesMad.cc &copy; {new Date().getFullYear()}</p>
                <div className="footer-links">
                    <a href="/privacy/">Privacy & Cookie Policy</a>
                    <button className="cn--reset" type="button">Change cookie settings</button>
                </div>
                <div className="icons-group">
                    <a className="brand-link" href="https://github.com/goesmad" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                        <Icon type="github" />
                    </a>
                    <a className="brand-link" href="https://x.com/goesmadcc" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" title="X (Twitter)">
                        <Icon type="twitter" />
                    </a>
                    <a className="brand-link" href="https://www.tiktok.com/@goesmadcc" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok">
                        <Icon type="tiktok" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
