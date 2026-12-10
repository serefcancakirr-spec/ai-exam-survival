// Stage 28B: counts opened pages on the real site (VisitTracker, mounted once in App.tsx) and shows the site total
// at the bottom of the home page (VisitTotal). Both stay silent when GoatCounter cannot be reached.

import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { useI18n } from '@/i18n/i18n';
import { countUrl, formatTotal, parseTotal, shouldCount, TOTAL_URL } from './visit-counter';

export function VisitTracker() {
  const [location] = useLocation();
  useEffect(() => {
    if (typeof window === 'undefined' || !shouldCount(window.location.hostname, navigator.webdriver === true)) return;
    // Wait a moment so the page title is set; one count per opened page.
    const timer = window.setTimeout(() => {
      const img = new Image();
      img.src = countUrl(
        {
          path: window.location.pathname,
          title: document.title,
          referrer: document.referrer,
          screen: `${window.screen.width},${window.screen.height},${window.devicePixelRatio || 1}`,
        },
        Math.random().toString(36).slice(2),
      );
    }, 300);
    return () => window.clearTimeout(timer);
  }, [location]);
  return null;
}

export function VisitTotal() {
  const { t, locale } = useI18n();
  const [total, setTotal] = useState<number | null>(null);
  useEffect(() => {
    // Same rule as counting: only the real site asks GoatCounter (tests, dev and previews never do).
    if (typeof window === 'undefined' || !shouldCount(window.location.hostname, navigator.webdriver === true)) return;
    let alive = true;
    fetch(TOTAL_URL, { credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then((r) => (r.ok ? r.json() : null))
      .then((body) => {
        if (alive) setTotal(parseTotal(body));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  if (total === null) return null;
  return (
    <p className="pb-6 text-center text-[12px] text-[#596a72]" data-testid="visit-total">
      {t('home.visitTotal', { count: formatTotal(total, locale ?? 'en') })}
    </p>
  );
}
