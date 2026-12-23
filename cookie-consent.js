/**
 * Cookie Consent Modal Script - SUKAR GREEN ENERGY
 *
 * Displays a modern, non-intrusive cookie consent dialog matching the
 * brand's dark/green theme. Stores user choice in localStorage so it
 * does not reappear on subsequent visits.
 */
document.addEventListener('DOMContentLoaded', () => {
    const COOKIE_CONSENT_KEY = 'sukar_green_energy_cookie_consent';

    // Exit early if consent choice has already been saved
    if (localStorage.getItem(COOKIE_CONSENT_KEY)) {
        return;
    }

    // --- 1. CREATE OVERLAY & MODAL HTML ---
    const overlay = document.createElement('div');
    overlay.id = 'cookie-consent-overlay';

    const modal = document.createElement('div');
    modal.id = 'cookie-consent-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'cookie-consent-title');

    modal.innerHTML = `
        <div class="cookie-consent-content">
            <div class="cookie-consent-header">
                <img src="sukar_new_icon.png" alt="SK" class="cookie-consent-icon"
                     onerror="this.style.display='none'">
                <div>
                    <h3 id="cookie-consent-title" class="cookie-consent-title">Cookie Preferences</h3>
                    <p class="cookie-consent-subtitle">SUKAR Green Energy</p>
                </div>
            </div>
            <p class="cookie-consent-text">
                By clicking <strong>Accept</strong>, you agree to the use of cookies to enhance your browsing experience and remember your preferences. Clicking <strong>Reject All</strong> disables non-essential cookies; essential cookies remain active for core site functionality. Read our
                <a href="cookie-policy.html">Cookie Policy</a> and
                <a href="privacy-policy.html">Privacy Policy</a> for details.
            </p>
            <div class="cookie-consent-actions">
                <button type="button" id="cookie-reject-btn">Reject All</button>
                <button type="button" id="cookie-accept-btn">Accept All</button>
            </div>
        </div>
    `;

    overlay.appendChild(modal);

    // --- 2. CREATE MODERN BRAND STYLES ---
    const styles = document.createElement('style');
    styles.textContent = `
        #cookie-consent-overlay {
            position: fixed;
            inset: 0;
            background-color: rgba(7, 11, 9, 0.72);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
            opacity: 0;
            animation: sgeFadeIn 0.25s ease-out forwards;
        }

        #cookie-consent-modal {
            background-color: #0E1512;
            color: #F4F7F5;
            border: 1px solid rgba(34, 197, 94, 0.3);
            padding: 28px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
            font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
            border-radius: 20px;
            width: 100%;
            max-width: 500px;
            opacity: 0;
            transform: translateY(14px) scale(0.97);
            animation: sgeScaleIn 0.3s 0.05s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes sgeFadeIn {
            to { opacity: 1; }
        }

        @keyframes sgeScaleIn {
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        .cookie-consent-content {
            display: flex;
            flex-direction: column;
            gap: 18px;
        }

        .cookie-consent-header {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .cookie-consent-icon {
            width: 38px;
            height: 38px;
            object-fit: contain;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.05);
            padding: 4px;
            flex-shrink: 0;
        }

        .cookie-consent-title {
            margin: 0;
            font-family: 'Space Grotesk', sans-serif;
            font-size: 18px;
            font-weight: 700;
            color: #FFFFFF;
            line-height: 1.2;
        }

        .cookie-consent-subtitle {
            margin: 2px 0 0;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #22C55E;
        }

        .cookie-consent-text {
            margin: 0;
            font-size: 13.5px;
            line-height: 1.65;
            color: #CBD5E1;
        }

        .cookie-consent-text strong {
            color: #FFFFFF;
        }

        .cookie-consent-text a {
            color: #22C55E;
            font-weight: 600;
            text-decoration: underline;
            text-underline-offset: 3px;
            transition: color 0.2s ease;
        }

        .cookie-consent-text a:hover {
            color: #4ADE80;
        }

        .cookie-consent-actions {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 10px;
            flex-wrap: wrap;
            padding-top: 4px;
        }

        .cookie-consent-actions button {
            padding: 10px 22px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.25s ease;
            font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }

        #cookie-accept-btn {
            background-color: #22C55E;
            color: #070B09;
            border: 1px solid #22C55E;
            box-shadow: 0 0 18px rgba(34, 197, 94, 0.3);
        }

        #cookie-accept-btn:hover {
            background-color: #16A34A;
            border-color: #16A34A;
            box-shadow: 0 0 24px rgba(34, 197, 94, 0.5);
            transform: translateY(-1px);
        }

        #cookie-reject-btn {
            background-color: rgba(255, 255, 255, 0.05);
            color: #E2E8F0;
            border: 1px solid rgba(255, 255, 255, 0.16);
        }

        #cookie-reject-btn:hover {
            background-color: rgba(255, 255, 255, 0.12);
            color: #FFFFFF;
        }

        @media (max-width: 480px) {
            #cookie-consent-modal {
                padding: 22px;
            }
            .cookie-consent-actions {
                flex-direction: column-reverse;
                width: 100%;
            }
            .cookie-consent-actions button {
                width: 100%;
            }
        }
    `;

    // --- 3. APPEND & HANDLE CONSENT ---
    document.head.appendChild(styles);
    document.body.appendChild(overlay);

    const handleConsent = (choice) => {
        localStorage.setItem(COOKIE_CONSENT_KEY, choice);
        overlay.style.transition = 'opacity 0.25s ease';
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.remove();
            styles.remove();
        }, 250);
    };

    document.getElementById('cookie-accept-btn').addEventListener('click', () => handleConsent('accepted'));
    document.getElementById('cookie-reject-btn').addEventListener('click', () => handleConsent('rejected'));
});
