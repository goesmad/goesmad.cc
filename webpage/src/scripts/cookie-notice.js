window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments) };

export default class CookieConsent {
    constructor() {
        this.cookieName = 'app_cookie_consent';
        this.consent = this.getConsent();
        
        this.bannerHtml = `
            <div class="cookie-notice hidden">
                <div class="cookie-notice-inner">
                    <div class="cn--text">
                        <h2 class="cn--heading">Cookie Preferences</h2>
                        <p>We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies. Read our <a href="/privacy/">Privacy & Cookie Policy</a>.</p>
                    </div>

                    <div class="cn--options">
                        <label class="cn--cookie-option">
                            <span class="cn--switch--label">Necessary Cookies</span>
                            <span class="cn--switch">
                                <input type="checkbox" checked disabled>
                                <span class="cn--slider cn--round"></span>
                            </span>
                        </label>
                        <label class="cn--cookie-option">
                            <span class="cn--switch--label">Analytics Cookies</span>
                            <span class="cn--switch">
                                <input type="checkbox" class="cn--analytics-cookies">
                                <span class="cn--slider cn--round"></span>
                            </span>
                        </label>
                        <label class="cn--cookie-option">
                            <span class="cn--switch--label">Marketing Cookies</span>
                            <span class="cn--switch">
                                <input type="checkbox" class="cn--marketing-cookies">
                                <span class="cn--slider cn--round"></span>
                            </span>
                        </label>
                    </div>

                    <div class="buttons-group">
                        <button class="btn cn--deny-all" type="button">Deny optional</button>
                        <button class="btn cn--save-preferences" type="button">Save choices</button>
                        <button class="btn btn--primary cn--accept-all" type="button">Accept All</button>
                    </div>
                </div>
                <div class="cookie-notice-overlay"></div>
            </div>
        `;
    }

    getConsent() {
        const cookieValue = document.cookie.split('; ').find(row => row.startsWith(this.cookieName + '='))?.split('=')[1];
        return cookieValue ? JSON.parse(cookieValue) : null;
    }

    setConsent(consent) {
        this.consent = consent;
        document.cookie = `${this.cookieName}=${JSON.stringify(consent)};path=/;max-age=31536000`;
        this.removeBanner();
    }

    insertBanner() {
        document.body.insertAdjacentHTML('beforeend', this.bannerHtml);
        document.querySelector('.cookie-notice').classList.remove('hidden');
        this.bindEvents();
    }

    removeBanner() {
        const banner = document.querySelector('.cookie-notice');
        if (banner) banner.remove();
    }

    showBanner() {
        if (!this.consent) this.insertBanner();
    }

    bindEvents() {
        document.querySelector('.cn--accept-all').addEventListener('click', () => {
            this.setConsent({ necessary: true, analytics: true, marketing: true });
            gtag('consent', 'update', {
                'analytics_storage':  'granted', // Analytics
                'ad_storage':         'granted', // Marketing
                'ad_user_data':       'granted', // Marketing
                'ad_personalization': 'granted'  // Marketing
            });
        });

        document.querySelector('.cn--save-preferences').addEventListener('click', () => {
            const analytics = document.querySelector('.cn--analytics-cookies').checked;
            const marketing = document.querySelector('.cn--marketing-cookies').checked;
            this.setConsent({ necessary: true, analytics, marketing });
            gtag('consent', 'update', {
                'analytics_storage':  (analytics) ? 'granted' : 'denied', // Analytics
                'ad_storage':         (marketing) ? 'granted' : 'denied', // Marketing
                'ad_user_data':       (marketing) ? 'granted' : 'denied', // Marketing
                'ad_personalization': (marketing) ? 'granted' : 'denied'  // Marketing
            });
        });

        document.querySelector('.cn--deny-all').addEventListener('click', () => {
            this.setConsent({ necessary: true, analytics: false, marketing: false });
            gtag('consent', 'update', {
                'analytics_storage':  'denied', // Analytics
                'ad_storage':         'denied', // Marketing
                'ad_user_data':       'denied', // Marketing
                'ad_personalization': 'denied'  // Marketing
            });
        });
    }

    init() {
        const consent = this.getConsent();

        // Set default consent to 'denied' as a placeholder
        // Determine actual values based on your own requirements
        gtag('consent', 'default', {
            'analytics_storage':  (consent && consent.analytics) ? 'granted' : 'denied', // Analytics
            'ad_storage':         (consent && consent.marketing) ? 'granted' : 'denied', // Marketing
            'ad_user_data':       (consent && consent.marketing) ? 'granted' : 'denied', // Marketing
            'ad_personalization': (consent && consent.marketing) ? 'granted' : 'denied'  // Marketing
        });

        // 
        if (window.location.href.indexOf('privacy') < 0) this.showBanner();
    }
}