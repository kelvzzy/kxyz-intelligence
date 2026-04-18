'use client';

import { useEffect } from 'react';
import { 
  addFocusVisiblePolyfill,
  prefersReducedMotion,
  prefersHighContrast 
} from '@/lib/accessibility';

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Add focus visible polyfill
    addFocusVisiblePolyfill();
    
    // Add accessibility classes to body based on user preferences
    const updateAccessibilityClasses = () => {
      const body = document.body;
      
      if (prefersReducedMotion()) {
        body.classList.add('reduce-motion');
      } else {
        body.classList.remove('reduce-motion');
      }
      
      if (prefersHighContrast()) {
        body.classList.add('high-contrast');
      } else {
        body.classList.remove('high-contrast');
      }
    };
    
    // Initial check
    updateAccessibilityClasses();
    
    // Listen for changes in user preferences
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const highContrastQuery = window.matchMedia('(prefers-contrast: high)');
    
    reducedMotionQuery.addEventListener('change', updateAccessibilityClasses);
    highContrastQuery.addEventListener('change', updateAccessibilityClasses);
    
    // Cleanup
    return () => {
      reducedMotionQuery.removeEventListener('change', updateAccessibilityClasses);
      highContrastQuery.removeEventListener('change', updateAccessibilityClasses);
    };
  }, []);

  return <>{children}</>;
}