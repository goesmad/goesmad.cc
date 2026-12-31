(() => {
    // A playable iframe is part of the top-level page view.
    if (window.self !== window.top) return;

    const cookieName = 'app_cookie_consent';
    const oneYear = 31536000;

    function readConsent() {
        const cookie = document.cookie.split(';').map(value => value.trim())
            .find(value => value.startsWith(`${cookieName}=`));
        if (!cookie) return null;

        try {
            const consent = JSON.parse(cookie.slice(cookieName.length + 1));
            if (typeof consent?.analytics === 'boolean' && typeof consent?.marketing === 'boolean') {
                return consent;
            }
        } catch {
            // An invalid cookie needs a fresh choice.
        }
        return null;
    }

    let consent = readConsent();
    window.dataLayer = window.dataLayer || [];

    function setTagConsent(command) {
        const analytics = consent?.analytics ? 'granted' : 'denied';
        const marketing = consent?.marketing ? 'granted' : 'denied';

        function gtag() {
            window.dataLayer.push(arguments);
        }

        gtag('consent', command, {
            analytics_storage: analytics,
            ad_storage: marketing,
            ad_user_data: marketing,
            ad_personalization: marketing
        });
    }

    setTagConsent('default');
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const container = document.createElement('script');
    container.async = true;
    container.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NB5HQ796';
    document.head.append(container);

    function showNotice() {
        if (document.querySelector('.cookie-notice[open]')) return;

        const notice = document.createElement('dialog');
        notice.className = 'cookie-notice';
        notice.setAttribute('aria-labelledby', 'cookie-notice-title');
        notice.innerHTML = `
            <form>
                <h2 id="cookie-notice-title">Cookie preferences</h2>
                <p>Choose which optional cookies to allow. Analytics helps us see which pages and games people use.
                    <a href="/privacy/">Privacy &amp; Cookie Policy</a>.
                </p>
                <div class="cookie-options">
                    <label><input type="checkbox" checked disabled> Necessary</label>
                    <label><input type="checkbox" name="analytics"> Analytics</label>
                    <label><input type="checkbox" name="marketing"> Marketing</label>
                </div>
                <div class="cookie-actions">
                    <button type="submit" value="deny" autofocus>Deny optional</button>
                    <button type="submit" value="save">Save choices</button>
                    <button type="submit" value="accept">Accept all</button>
                </div>
            </form>`;

        const form = notice.querySelector('form');
        const analytics = form.elements.namedItem('analytics');
        const marketing = form.elements.namedItem('marketing');
        analytics.checked = consent?.analytics ?? false;
        marketing.checked = consent?.marketing ?? false;

        form.addEventListener('submit', event => {
            event.preventDefault();
            const choice = event.submitter?.value;
            consent = {
                necessary: true,
                analytics: choice === 'accept' || (choice === 'save' && analytics.checked),
                marketing: choice === 'accept' || (choice === 'save' && marketing.checked)
            };
            const secure = location.protocol === 'https:' ? ';Secure' : '';
            document.cookie = `${cookieName}=${JSON.stringify(consent)};Path=/;Max-Age=${oneYear};SameSite=Lax${secure}`;
            setTagConsent('update');
            notice.close();
        });

        notice.addEventListener('close', () => notice.remove(), { once: true });
        document.body.append(notice);

        // Keep the policy readable while visitors decide.
        if (['/privacy', '/privacy/'].includes(location.pathname)) {
            notice.show();
        } else {
            notice.showModal();
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        if (!consent) showNotice();
        document.addEventListener('click', event => {
            if (event.target.closest('button.cookie-settings')) showNotice();
        });
    }, { once: true });
})();
