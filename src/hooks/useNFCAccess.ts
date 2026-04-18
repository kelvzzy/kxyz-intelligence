import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

interface NFCAccessContext {
  audienceType: 'investor' | 'client' | 'partner' | 'general';
  source: 'nfc' | 'qr' | 'direct';
  timestamp: number;
  code?: string;
  sessionId: string;
}

export function useNFCAccess() {
  const [accessContext, setAccessContext] = useState<NFCAccessContext | null>(null);
  const [isNFCUser, setIsNFCUser] = useState(false);

  useEffect(() => {
    // Check for NFC/QR access context
    const checkNFCAccess = async () => {
      try {
        const storedContext = sessionStorage.getItem('nfc_access');
        if (storedContext) {
          const context: NFCAccessContext = JSON.parse(storedContext);
          
          // Verify the access is recent (within last 10 minutes)
          const isRecent = Date.now() - context.timestamp < 10 * 60 * 1000;
          
          if (isRecent) {
            setAccessContext(context);
            setIsNFCUser(true);

            // Track main page arrival from NFC/QR
            await trackEvent('nfc_main_page_arrival', {
              audienceType: context.audienceType,
              source: context.source,
              sessionId: context.sessionId,
              timeFromAccess: Date.now() - context.timestamp,
            });

            // Track enhanced experience activation
            await trackEvent('enhanced_experience_activated', {
              audienceType: context.audienceType,
              source: context.source,
            });
          } else {
            // Clean up expired access
            sessionStorage.removeItem('nfc_access');
          }
        }
      } catch (error) {
        console.warn('Failed to check NFC access context:', error);
        sessionStorage.removeItem('nfc_access');
      }
    };

    checkNFCAccess();
  }, []);

  // Track strategic interactions with NFC context
  const trackNFCInteraction = async (interaction: {
    type: 'cta_click' | 'domain_expand' | 'case_study_view' | 'contact_initiate';
    section: string;
    value?: string;
  }) => {
    await trackEvent('nfc_strategic_interaction', {
      ...interaction,
      audienceType: accessContext?.audienceType,
      source: accessContext?.source,
      sessionId: accessContext?.sessionId,
    });
  };

  // Get personalized content based on audience type
  const getPersonalizedContent = () => {
    if (!accessContext) return null;

    switch (accessContext.audienceType) {
      case 'investor':
        return {
          heroSubtext: 'Strategic Infrastructure Investment Opportunities',
          primaryCTA: 'Explore Investment Portfolio',
          highlightedDomains: ['cloud', 'realestate'],
          showROIMetrics: true,
        };
      case 'client':
        return {
          heroSubtext: 'Exclusive Strategic Consultation Access',
          primaryCTA: 'Schedule Strategic Session',
          highlightedDomains: ['cloud', 'security'],
          showCaseStudies: true,
        };
      case 'partner':
        return {
          heroSubtext: 'Strategic Partnership Opportunities',
          primaryCTA: 'Explore Collaboration',
          highlightedDomains: ['cloud', 'security', 'realestate'],
          showPartnerProgram: true,
        };
      default:
        return {
          heroSubtext: 'Welcome to Strategic Digital Identity',
          primaryCTA: 'Explore Capabilities',
          highlightedDomains: ['cloud', 'security'],
          showGeneralContent: true,
        };
    }
  };

  // Clean up access context (for logout/reset)
  const clearNFCAccess = async () => {
    if (accessContext) {
      await trackEvent('nfc_session_ended', {
        audienceType: accessContext.audienceType,
        source: accessContext.source,
        sessionDuration: Date.now() - accessContext.timestamp,
      });
    }
    
    sessionStorage.removeItem('nfc_access');
    setAccessContext(null);
    setIsNFCUser(false);
  };

  return {
    accessContext,
    isNFCUser,
    trackNFCInteraction,
    getPersonalizedContent,
    clearNFCAccess,
  };
}