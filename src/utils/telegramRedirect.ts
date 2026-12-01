export const TELEGRAM_URL = 'https://t.me/adortutors';
export const TELEGRAM_APP_DEEPLINK = 'tg://resolve?domain=adortutors';

export interface TelegramRedirectOptions {
  role?: 'tutor' | 'parent';
  fullName?: string;
  studentName?: string;
  curriculum?: string;
  customText?: string;
}

export const buildTelegramCoordinatorUrl = (options?: TelegramRedirectOptions): string => {
  if (!options) return TELEGRAM_URL;
  let message = options.customText || '';
  const cleanName = (options.fullName || '').trim() || (options.role === 'tutor' ? 'Tutor Applicant' : 'Parent');

  if (!message && options.role === 'tutor') {
    message = `Greeting Ador Tutorial Center Coordinator, I am ${cleanName}. I would like to discuss the Terms and Conditions.`;
  } else if (!message && options.role === 'parent') {
    message = `Greeting Ador Tutorial Center Coordinator, I am ${cleanName}. I have completed parent registration and would like to arrange a tutor.`;
  }

  if (message) {
    return `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
  }
  return TELEGRAM_URL;
};

export const getTutorTelegramTermsUrl = (fullName?: string): string => {
  return buildTelegramCoordinatorUrl({ role: 'tutor', fullName });
};

export const getParentTelegramApprovalUrl = (fullName?: string): string => {
  return buildTelegramCoordinatorUrl({ role: 'parent', fullName });
};

/**
 * Synchronously opens @adortutors on Telegram with the pre-filled greeting message
 * inside the direct user click/submit gesture so desktop and mobile browsers never
 * block the redirect.
 */
export const redirectToAdorTutorsTelegram = (options?: TelegramRedirectOptions): string => {
  const targetUrl = buildTelegramCoordinatorUrl(options) || TELEGRAM_URL;
  if (typeof window === 'undefined' || typeof document === 'undefined') return targetUrl;

  // Mark external handoff timestamp so focus/visibility listeners do not trigger state-tearing re-renders on return
  (window as any).__adorExternalHandoffAt = Date.now();

  try {
    const win = window.open(targetUrl, '_blank');
    if (win) {
      try {
        win.opener = null;
      } catch {}
      return targetUrl;
    }
  } catch {}

  try {
    const a = document.createElement('a');
    a.href = targetUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.position = 'fixed';
    a.style.top = '-9999px';
    a.style.left = '-9999px';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      if (a.parentNode) {
        a.parentNode.removeChild(a);
      }
    }, 150);
    return targetUrl;
  } catch {}

  return targetUrl;
};


