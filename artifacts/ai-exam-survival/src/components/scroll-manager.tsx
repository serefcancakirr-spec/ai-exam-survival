import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';

/**
 * Scrolls to a section of the current page by its id (for example "all-tools").
 * Returns true when the section was found.
 */
export function scrollToSection(id: string) {
  const section = document.getElementById(id);
  if (!section) return false;
  section.scrollIntoView({ block: 'start' });
  return true;
}

/**
 * Use as the onClick of a link such as "/#all-tools".
 * Waits one frame so the new page (if any) is on screen, then scrolls.
 * This also works when the visitor is already on that page.
 */
export function scrollToSectionSoon(id: string) {
  scrollWhenReady(id);
}

/**
 * Stage 36B: a page is downloaded the first time it is opened ("Yükleniyor…"), so its section may appear a moment later.
 * Tries once per frame for up to 5 seconds; calls onMissing when the section never appears. Returns a cancel function.
 */
export function scrollWhenReady(id: string, onMissing?: () => void) {
  const until = Date.now() + 5000;
  let frame = 0;
  const attempt = () => {
    if (scrollToSection(id)) return;
    if (Date.now() > until) {
      onMissing?.();
      return;
    }
    frame = window.requestAnimationFrame(attempt);
  };
  frame = window.requestAnimationFrame(attempt);
  return () => window.cancelAnimationFrame(frame);
}

/**
 * Page-change scrolling.
 *
 * Wouter swaps pages without a full reload, so the browser keeps the old
 * scroll position. This component runs whenever the page (path) changes:
 * - if the address has a #section, it scrolls to that section;
 * - otherwise it jumps to the top of the new page.
 *
 * It does nothing on the very first load, so a page refresh keeps the
 * browser's normal behaviour. It draws nothing on screen.
 */
export default function ScrollManager() {
  const [location] = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const sectionId = decodeURIComponent(window.location.hash.slice(1));
    if (sectionId) return scrollWhenReady(sectionId, toTop);
    const frame = window.requestAnimationFrame(toTop);
    return () => window.cancelAnimationFrame(frame);
  }, [location]);

  return null;
}
