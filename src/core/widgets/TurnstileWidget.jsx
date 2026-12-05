import { useEffect, useRef } from 'react';

const SITE_KEY = import.meta.env?.VITE_TURNSTILE_SITE_KEY || '';

export function isTurnstileEnabled() {
  return Boolean(SITE_KEY);
}

export function TurnstileWidget({ onVerify, onExpire }) {
  const hostRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    if (!SITE_KEY || !hostRef.current) return undefined;

    const renderWidget = () => {
      if (!window.turnstile || !hostRef.current || widgetIdRef.current !== null) return;
      widgetIdRef.current = window.turnstile.render(hostRef.current, {
        sitekey: SITE_KEY,
        theme: 'dark',
        callback: (token) => onVerify?.(token),
        'expired-callback': () => onExpire?.(),
        'error-callback': () => onExpire?.(),
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existing = document.getElementById('cf-turnstile-script');
      if (existing) {
        existing.addEventListener('load', renderWidget);
      } else {
        const script = document.createElement('script');
        script.id = 'cf-turnstile-script';
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.onload = renderWidget;
        document.head.appendChild(script);
      }
    }

    return () => {
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [onVerify, onExpire]);

  if (!SITE_KEY) return null;
  return <div ref={hostRef} className="flex justify-center py-1" />;
}
