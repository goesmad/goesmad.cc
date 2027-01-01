import React from 'react';
import Icon from './Icon.js';

export default () => {
    return (
        <footer className="gray">
            <div className="container narrow">
                <div className="row align-h-space align-v-center  lh1-6">
                    <div className="col">
                        <p>GoesMad.cc &copy; {new Date().getFullYear()}</p>
                    </div>
                </div>
                <div className="row align-h-space align-v-center  margin-top-1 lh1-6">
                    <div className="col">
                        <a href="/privacy/">Privacy & Cookie Policy</a>
                        <button className="cookie-settings" type="button">Change cookie settings</button>
                    </div>
                </div>
                <div className="row align-h-space align-v-center  margin-top-1 lh1-6">
                    <div className="col">
                        <div className="icons-group">
                            <a className="brand-link" href="https://github.com/goesmadcc" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                                <Icon type="github" />
                            </a>
                            <a className="brand-link" href="https://x.com/goesmadcc" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" title="X (Twitter)">
                                <Icon type="twitter" />
                            </a>
                            <a className="brand-link" href="https://www.threads.com/@goesmadcc" target="_blank" rel="noopener noreferrer" aria-label="Threads" title="Threads">
                                <Icon type="threads" />
                            </a>
                            <a className="brand-link" href="https://www.instagram.com/goesmadcc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
                                <Icon type="instagram" />
                            </a>
                            <a className="brand-link" href="https://www.tiktok.com/@goesmadcc" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok">
                                <Icon type="tiktok" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
