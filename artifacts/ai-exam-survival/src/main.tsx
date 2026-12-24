import { createRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';
import { startPwa } from '@/pwa/pwa';

import './index.css';
// Stage 29C: dark mode colours (generated; used only while <html> has the class theme-dark)
import './theme/dark-colors.css';
import './season/season-colors.css';

startPwa();

createRoot(document.getElementById('root')!, {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error, errorInfo) => {
    console.error(error, errorInfo.componentStack);
  },
}).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);
