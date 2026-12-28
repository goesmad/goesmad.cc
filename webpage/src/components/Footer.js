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
                        <p className="cn--reset pointer">Change cookie settings</p>
                    </div>
                </div>
                <div className="row align-h-space align-v-center  margin-top-1 lh1-6">
                    <div className="col">
                        <div className="icons-group">
                            <a className="brand-link" href="https://github.com/goesmad" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                                <Icon type="github" />
                            </a>
                            <span className="brand-link" role="img" aria-label="Steam" title="Steam">
                                <Icon type="steam" />
                            </span>
                            <a className="brand-link" href="#" aria-label="Google Play" title="Google Play" aria-disabled="true" onClick={event => event.preventDefault()}>
                                <Icon type="googlePlay" />
                            </a>
                            <a className="brand-link" href="https://x.com/goesmadcc" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" title="X (Twitter)">
                                <Icon type="twitter" />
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
