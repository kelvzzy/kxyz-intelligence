'use client';

import { useEffect, useRef } from 'react';

const PUBLISHER_ID = 'ca-pub-6747740618786757';

// Ad slot IDs — replace with your actual AdSense slot IDs from your account
const AD_SLOTS: Record<string, string> = {
  header:       '1234567890',
  sidebar:      '2345678901',
  'in-article': '3456789012',
  footer:       '4567890123',
};

interface AdBannerProps {
  slot: 'header' | 'sidebar' | 'in-article' | 'footer';
  format?: 'horizontal' | 'rectangle' | 'responsive';
  className?: string;
}

export function AdBanner({ slot, format = 'responsive', className = '' }: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      if (typeof window !== 'undefined') {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      }
    } catch (e) {
      // AdSense not loaded yet — auto ads will handle it
    }
  }, []);

  const minH = format === 'horizontal' ? 90 : format === 'rectangle' ? 250 : 100;

  return (
    <div
      ref={adRef}
      className={`ad-container overflow-hidden ${className}`}
      style={{ minHeight: minH }}
      aria-label="Advertisement"
    >
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          width: '100%',
          height: format === 'responsive' ? 'auto' : `${minH}px`,
        }}
        data-ad-client={PUBLISHER_ID}
        data-ad-slot={AD_SLOTS[slot]}
        data-ad-format={format === 'responsive' ? 'auto' : undefined}
        data-full-width-responsive={format === 'responsive' ? 'true' : undefined}
      />
    </div>
  );
}
