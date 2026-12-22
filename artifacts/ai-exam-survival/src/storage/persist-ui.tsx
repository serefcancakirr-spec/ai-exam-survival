// Stage 36A: asks the browser to keep the saved data (mounted once in App.tsx). Once per visit, on the first page opened
// after the student has saved something.
import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { askToKeep } from './persist';

export function StorageKeeper() {
  const [location] = useLocation();
  const asked = useRef(false);
  useEffect(() => {
    if (asked.current || typeof navigator === 'undefined') return;
    let storage: Storage;
    try {
      storage = window.localStorage;
    } catch {
      return;
    }
    void askToKeep(navigator.storage, storage).then((didAsk) => {
      if (didAsk) asked.current = true;
    });
  }, [location]);
  return null;
}
