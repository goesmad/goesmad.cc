import React from 'react';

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
                            <a href="https://github.com/goesmad" target="_blank" rel="noopener noreferrer">GitHub</a>
                            <span className="footer--steam">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                    <path d="m1 14 6 2m4-1 3-5m-1 9 6-4" strokeLinecap="round" />
                                    <circle cx="10" cy="18" r="3.5" />
                                    <circle cx="10" cy="18" r="1.3" fill="currentColor" stroke="none" />
                                    <circle cx="18" cy="10" r="5" />
                                    <circle cx="18" cy="10" r="2.5" />
                                </svg>
                                Steam
                            </span>
                            <a href="#" aria-disabled="true" onClick={event => event.preventDefault()}>Google Play</a>
                            <a href="https://x.com/goesmadcc" target="_blank">Twitter X</a>
                            <a href="https://www.tiktok.com/@goesmadcc" target="_blank">TikTok</a>
                            {/* <a href="https://www.youtube.com/channel/UCytnnlmbu_YZUeiBiqCW32A" target="_blank">YouTube</a> */}
                            {/* <a href="https://www.instagram.com/goesmadcc/" target="_blank">Instagram</a> */}
                            {/* <a href="https://www.facebook.com/people/goesmadcc/61559042886071/" target="_blank">Facebook</a> */}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
