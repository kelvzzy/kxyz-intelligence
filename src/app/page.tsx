'use client';

import { useEffect } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { StrategicIdentity } from '@/components/StrategicIdentity';
import { ContactSystem } from '@/components/ContactSystem';
import { StructuredData } from '@/components/StructuredData';
import { AdBanner } from '@/components/ads/AdBanner';
import { Footer } from '@/components/Footer';
import { useNFCAccess } from '@/hooks/useNFCAccess';
import { trackEvent } from '@/lib/analytics';

export default function Home() {
  const { isNFCUser, accessContext } = useNFCAccess();

  useEffect(() => {
    trackEvent('main_page_view', {
      isNFCUser,
      audienceType: accessContext?.audienceType,
    });
  }, [isNFCUser, accessContext]);

  return (
    <>
      <StructuredData />
      <main id="main-content" className="min-h-screen overflow-x-hidden" tabIndex={-1}>
        <HeroSection isNFCUser={isNFCUser} />
        <AboutSection />

        {/* Ad — high viewability after fold */}
        <div className="max-w-3xl mx-auto px-6">
          <AdBanner slot="header" format="responsive" />
        </div>

        {/* Projects + Skills + Identity */}
        <StrategicIdentity />

        {/* Ad — mid-page */}
        <div className="max-w-3xl mx-auto px-6">
          <AdBanner slot="in-article" format="responsive" />
        </div>

        <ContactSystem />

        {/* Footer ad */}
        <div className="max-w-3xl mx-auto px-6">
          <AdBanner slot="footer" format="responsive" />
        </div>

        <Footer />
      </main>
    </>
  );
}
