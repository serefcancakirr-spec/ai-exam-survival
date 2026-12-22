// Stage 36A: sets the tab title for the open page (mounted once in App.tsx, before VisitTracker so the count gets the right title).
import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useI18n } from '@/i18n/i18n';
import { pageTitle } from './page-title';

export function PageTitle() {
  const [location] = useLocation();
  const { t } = useI18n();
  useEffect(() => {
    document.title = pageTitle(location, t);
  }, [location, t]);
  return null;
}
