import api from './api.js';
import cookieNotice from './cookie-notice.js';

const goesmad = {
    meta: {
        title: 'GamesGoesMad'
    },
    
    api: api,
    cookieNotice: cookieNotice,

    init() {
        const cookieNotice = new this.cookieNotice();
        cookieNotice.init();

        // 
        window.addEventListener('click', e => {
            const target = e.target;
            
            // 
            if (target.classList.contains('cn--reset')) {
                cookieNotice.setConsent({ necessary: true, analytics: false, marketing: false });
                cookieNotice.insertBanner();
            }

        }, false);
    }
};

export default goesmad;