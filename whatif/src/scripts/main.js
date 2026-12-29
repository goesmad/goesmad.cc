import species  from './species.js';
import timeline from './timeline.js';
import bg from './bg.js';
import utils from './utils.js';

const whatif = {
    debug: true,
    wrap: null,
    initialized: false,

    meta: {
        title: 'WhatIf'
    },

    settings: {
        fps: 60
    },
    
    species: species,
    timeline: timeline,
    bg: bg,
    utils: utils,

    init: function () {
        this.wrap = document.querySelector('#app');

        // Init modules!
        this.species.init();
        this.timeline.init();
        this.bg.init();
        this.initialized = true;

        // Clickies!
        window.addEventListener('click', e => {
            const target = e.target;
            const action = target.getAttribute('action') || false;
            // if (whatif.debug) console.log(target, action);

            // 
            switch (action) {
                case 'timeline_speed_x1':      whatif.timeline.changeSpeed(1);      break;
                case 'timeline_speed_x10':     whatif.timeline.changeSpeed(10);     break;
                case 'timeline_speed_x100':    whatif.timeline.changeSpeed(100);    break;
                case 'timeline_speed_x1000':   whatif.timeline.changeSpeed(1000);   break;
                case 'timeline_speed_x10000':  whatif.timeline.changeSpeed(10000);  break;
                case 'timeline_speed_x100000': whatif.timeline.changeSpeed(100000); break;
            }
            

        }, false);

        // Have fun!
        setInterval(() => {
            requestAnimationFrame(whatif.loop);
        }, 1000 / this.settings.fps);
    },

    loop: function () {
        if (!whatif.initialized) return;

        whatif.bg.update();
        whatif.timeline.update();
    }
};

export default whatif;