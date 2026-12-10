// Stage 28B: visitor counter with GoatCounter (teacher approved; account "aiexamsurvival").
//
// - Counting: a 1×1 image request to GoatCounter's /count endpoint for every page that is opened, only on the real site
//   (aiexamsurvival.com.tr), never in development, tests or automated browsers. No cookies, no GoatCounter script,
//   nothing from the student's saved data is sent: only the page path, its title, the referrer site and the screen size.
// - Showing: the site total from /counter/TOTAL.json (needs "Allow adding visitor counts" in the GoatCounter settings).
//   GoatCounter keeps the answer for up to four hours, so the number does not change right away.
// Nothing here reads or writes browser storage.

export const GOATCOUNTER_SITE = 'https://aiexamsurvival.goatcounter.com';
export const COUNTED_HOSTS: readonly string[] = ['aiexamsurvival.com.tr', 'www.aiexamsurvival.com.tr'];
export const TOTAL_URL = `${GOATCOUNTER_SITE}/counter/TOTAL.json`;

/** Counts only on the real site, in a normal browser (not an automated one). */
export function shouldCount(hostname: string, automated: boolean) {
  return !automated && COUNTED_HOSTS.includes(hostname.toLowerCase());
}

/** The address of the counting image for one opened page. */
export function countUrl(page: { path: string; title: string; referrer: string; screen: string }, rnd: string) {
  const q = new URLSearchParams();
  q.set('p', page.path || '/');
  if (page.title) q.set('t', page.title);
  // Only the referring site, never a full address from another site.
  const ref = referrerSite(page.referrer);
  if (ref) q.set('r', ref);
  if (page.screen) q.set('s', page.screen);
  q.set('rnd', rnd);
  return `${GOATCOUNTER_SITE}/count?${q.toString()}`;
}

/** "https://www.google.com/search?q=…" → "https://www.google.com"; our own site and unreadable values → ''. */
export function referrerSite(referrer: string) {
  try {
    const url = new URL(referrer);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    if (COUNTED_HOSTS.includes(url.hostname.toLowerCase())) return '';
    return url.origin;
  } catch {
    return '';
  }
}

/** Reads GoatCounter's answer {"count": "1,234", ...}; the count is formatted with the account's number format. */
export function parseTotal(body: unknown): number | null {
  if (typeof body !== 'object' || body === null) return null;
  const raw = (body as Record<string, unknown>).count;
  if (typeof raw !== 'string' && typeof raw !== 'number') return null;
  const digits = String(raw).replace(/[^0-9]/g, '');
  if (digits === '' || digits.length > 12) return null;
  const n = Number(digits);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

export function formatTotal(n: number, locale: string) {
  return new Intl.NumberFormat(locale).format(n);
}
