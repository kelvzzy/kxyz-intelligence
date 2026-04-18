'use client';

import { useEffect } from 'react';
import { trackWebVitals, addResourceHints, registerServiceWorker } from '@/lib/performance';

export function PerformanceMonitor() {
  useEffect(() => {
    // Add resource hints for better loading
    addResourceHints();
    
    // Register service worker for caching (if available)
    registerServiceWorker();
    
    // Track Web Vitals
    if (typeof window !== 'undefined') {
      import('web-vitals').then((webVitals) => {
        if (webVitals.onCLS) webVitals.onCLS(trackWebVitals);
        if (webVitals.onINP) webVitals.onINP(trackWebVitals); // INP replaced FID
        if (webVitals.onFCP) webVitals.onFCP(trackWebVitals);
        if (webVitals.onLCP) webVitals.onLCP(trackWebVitals);
        if (webVitals.onTTFB) webVitals.onTTFB(trackWebVitals);
      }).catch(() => {
        // web-vitals not available, skip tracking
      });
    }
  }, []);

  // This component doesn't render anything
  return null;
}