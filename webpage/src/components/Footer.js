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
                            <a href="https://play.google.com/store/apps/developer?id=GamesGoesMad" target="_blank">Google Play</a>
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
