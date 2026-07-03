import NProgress from 'nprogress';
import { useEffect } from 'react';

/**
 * Configure NProgress globally.
 * Import and render this once in App.tsx.
 */
export function NProgressConfig() {
  useEffect(() => {
    NProgress.configure({
      minimum: 0.15,
      easing: 'ease',
      speed: 400,
      trickle: true,
      trickleSpeed: 180,
      showSpinner: false,
    });
  }, []);

  return null;
}
