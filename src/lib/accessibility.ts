// Accessibility utilities for Strategic Digital Identity Platform

// Focus management utilities
export const trapFocus = (element: HTMLElement) => {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstFocusable = focusableElements[0] as HTMLElement;
  const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

  const handleTabKey = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        lastFocusable.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        firstFocusable.focus();
        e.preventDefault();
      }
    }
  };

  element.addEventListener('keydown', handleTabKey);
  
  return () => {
    element.removeEventListener('keydown', handleTabKey);
  };
};

// Skip link functionality
export const createSkipLink = (targetId: string, text: string = 'Skip to main content') => {
  const skipLink = document.createElement('a');
  skipLink.href = `#${targetId}`;
  skipLink.textContent = text;
  skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-yellow-500 text-black px-4 py-2 rounded z-50';
  
  skipLink.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.focus();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });

  return skipLink;
};

// Announce to screen readers
export const announceToScreenReader = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

// Keyboard navigation helpers
export const handleArrowKeyNavigation = (
  items: HTMLElement[],
  currentIndex: number,
  key: string,
  orientation: 'horizontal' | 'vertical' = 'horizontal'
): number => {
  let newIndex = currentIndex;
  
  if (orientation === 'horizontal') {
    if (key === 'ArrowLeft') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
    } else if (key === 'ArrowRight') {
      newIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
    }
  } else {
    if (key === 'ArrowUp') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
    } else if (key === 'ArrowDown') {
      newIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
    }
  }
  
  if (newIndex !== currentIndex) {
    items[newIndex].focus();
  }
  
  return newIndex;
};

// Color contrast checker
export const checkColorContrast = (foreground: string, background: string): number => {
  const getLuminance = (color: string): number => {
    const rgb = color.match(/\d+/g);
    if (!rgb) return 0;
    
    const [r, g, b] = rgb.map(c => {
      const sRGB = parseInt(c) / 255;
      return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
    });
    
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  
  const l1 = getLuminance(foreground);
  const l2 = getLuminance(background);
  
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  
  return (lighter + 0.05) / (darker + 0.05);
};

// Reduced motion detection
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// High contrast mode detection
export const prefersHighContrast = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-contrast: high)').matches;
};

// Focus visible utility
export const addFocusVisiblePolyfill = () => {
  if (typeof window === 'undefined') return;
  
  let hadKeyboardEvent = true;
  const keyboardThrottleTimeout = 100;
  
  const pointerEvents = ['mousedown', 'pointerdown', 'touchstart'];
  const keyboardEvents = ['keydown'];
  
  const onPointerDown = () => {
    hadKeyboardEvent = false;
  };
  
  const onKeyDown = (e: Event) => {
    const keyboardEvent = e as KeyboardEvent;
    if (keyboardEvent.metaKey || keyboardEvent.altKey || keyboardEvent.ctrlKey) return;
    hadKeyboardEvent = true;
  };
  
  const onFocus = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    if (hadKeyboardEvent || target.matches(':focus-visible')) {
      target.classList.add('focus-visible');
    }
  };
  
  const onBlur = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    target.classList.remove('focus-visible');
  };
  
  pointerEvents.forEach(event => {
    document.addEventListener(event, onPointerDown, true);
  });
  
  keyboardEvents.forEach(event => {
    document.addEventListener(event, onKeyDown, true);
  });
  
  document.addEventListener('focus', onFocus, true);
  document.addEventListener('blur', onBlur, true);
};

// ARIA label generators
export const generateAriaLabel = (context: string, action: string, target?: string): string => {
  if (target) {
    return `${action} ${target} in ${context}`;
  }
  return `${action} in ${context}`;
};

// Screen reader only text utility
export const createScreenReaderText = (text: string): HTMLSpanElement => {
  const span = document.createElement('span');
  span.className = 'sr-only';
  span.textContent = text;
  return span;
};

// Accessible modal/dialog utilities
export const createAccessibleModal = (modalElement: HTMLElement, triggerId?: string) => {
  modalElement.setAttribute('role', 'dialog');
  modalElement.setAttribute('aria-modal', 'true');
  
  if (triggerId) {
    modalElement.setAttribute('aria-labelledby', triggerId);
  }
  
  const closeModal = () => {
    modalElement.style.display = 'none';
    modalElement.setAttribute('aria-hidden', 'true');
    
    if (triggerId) {
      const trigger = document.getElementById(triggerId);
      trigger?.focus();
    }
  };
  
  const openModal = () => {
    modalElement.style.display = 'block';
    modalElement.setAttribute('aria-hidden', 'false');
    
    const firstFocusable = modalElement.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as HTMLElement;
    
    firstFocusable?.focus();
  };
  
  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  };
  
  modalElement.addEventListener('keydown', handleEscape);
  
  return { openModal, closeModal };
};

// Accessible form validation
export const createAccessibleFormValidation = (formElement: HTMLFormElement) => {
  const validateField = (field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
    const errorId = `${field.id}-error`;
    let errorElement = document.getElementById(errorId);
    
    if (!field.validity.valid) {
      if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.id = errorId;
        errorElement.className = 'text-red-500 text-sm mt-1';
        errorElement.setAttribute('role', 'alert');
        field.parentNode?.appendChild(errorElement);
      }
      
      errorElement.textContent = field.validationMessage;
      field.setAttribute('aria-describedby', errorId);
      field.setAttribute('aria-invalid', 'true');
    } else {
      if (errorElement) {
        errorElement.remove();
      }
      field.removeAttribute('aria-describedby');
      field.removeAttribute('aria-invalid');
    }
  };
  
  const inputs = formElement.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input as any));
    input.addEventListener('invalid', () => validateField(input as any));
  });
  
  return { validateField };
};

// Responsive breakpoint utilities
export const getBreakpoint = (): string => {
  if (typeof window === 'undefined') return 'sm';
  
  const width = window.innerWidth;
  
  if (width >= 1536) return '2xl';
  if (width >= 1280) return 'xl';
  if (width >= 1024) return 'lg';
  if (width >= 768) return 'md';
  if (width >= 640) return 'sm';
  return 'xs';
};

// Touch device detection
export const isTouchDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};