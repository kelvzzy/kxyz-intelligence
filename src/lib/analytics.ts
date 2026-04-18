import { AnalyticsEvent } from '@/types';

interface NFCQRAnalytics {
  code?: string;
  audienceType: 'investor' | 'client' | 'partner' | 'general';
  source: 'nfc' | 'qr' | 'direct';
  timestamp: number;
  sessionId: string;
  deviceInfo: {
    userAgent: string;
    platform: string;
    isMobile: boolean;
    screenResolution: string;
  };
  locationInfo?: {
    timezone: string;
    language: string;
    referrer?: string;
  };
}

class AnalyticsService {
  private sessionId: string;
  private events: AnalyticsEvent[] = [];

  constructor() {
    this.sessionId = this.generateSessionId();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private getDeviceInfo() {
    if (typeof window === 'undefined') return null;

    return {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
      screenResolution: `${screen.width}x${screen.height}`,
    };
  }

  private getLocationInfo() {
    if (typeof window === 'undefined') return null;

    return {
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
      referrer: document.referrer || undefined,
    };
  }

  // Track NFC/QR access events
  async trackNFCQRAccess(data: {
    code?: string;
    audienceType: 'investor' | 'client' | 'partner' | 'general';
    source: 'nfc' | 'qr' | 'direct';
    accessResult: 'granted' | 'denied' | 'error';
  }) {
    const deviceInfo = this.getDeviceInfo();
    const locationInfo = this.getLocationInfo();

    const analyticsData: NFCQRAnalytics = {
      code: data.code,
      audienceType: data.audienceType,
      source: data.source,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      deviceInfo: deviceInfo || {
        userAgent: 'unknown',
        platform: 'unknown',
        isMobile: false,
        screenResolution: 'unknown',
      },
      locationInfo: locationInfo || undefined,
    };

    const event: AnalyticsEvent = {
      id: `nfc_qr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      event: 'nfc_qr_access',
      properties: {
        action: data.accessResult,
        source: data.source,
        audienceType: data.audienceType,
        device: deviceInfo?.isMobile ? 'mobile' : 'desktop',
        location: locationInfo?.timezone,
      },
      sessionId: this.sessionId,
    };

    this.events.push(event);

    // Store in localStorage for persistence
    try {
      const existingData = localStorage.getItem('kamaji_nfc_analytics') || '[]';
      const existingEvents = JSON.parse(existingData);
      existingEvents.push(analyticsData);
      
      // Keep only last 100 events to prevent storage bloat
      const recentEvents = existingEvents.slice(-100);
      localStorage.setItem('kamaji_nfc_analytics', JSON.stringify(recentEvents));
    } catch (error) {
      console.warn('Failed to store analytics data:', error);
    }

    // Send to analytics service (Vercel Analytics, Plausible, etc.)
    await this.sendToAnalyticsService(event);

    // Log for development (remove in production)
    if (process.env.NODE_ENV === 'development') {
      console.log('NFC/QR Analytics:', analyticsData);
    }

    return analyticsData;
  }

  // Track general page events
  async trackEvent(eventName: string, properties: Record<string, any> = {}) {
    const event: AnalyticsEvent = {
      id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      event: eventName,
      properties: {
        ...properties,
        device: this.getDeviceInfo()?.isMobile ? 'mobile' : 'desktop',
        location: this.getLocationInfo()?.timezone,
      },
      sessionId: this.sessionId,
    };

    this.events.push(event);
    await this.sendToAnalyticsService(event);

    return event;
  }

  // Track strategic interactions
  async trackStrategicInteraction(interaction: {
    type: 'cta_click' | 'domain_expand' | 'case_study_view' | 'contact_initiate';
    section: string;
    value?: string;
    audienceContext?: 'nfc' | 'qr' | 'direct';
  }) {
    return this.trackEvent('strategic_interaction', {
      action: interaction.type,
      section: interaction.section,
      value: interaction.value,
      source: interaction.audienceContext,
    });
  }

  // Send to external analytics service
  private async sendToAnalyticsService(event: AnalyticsEvent) {
    try {
      // Vercel Analytics
      if (typeof window !== 'undefined' && (window as any).va) {
        (window as any).va('track', event.event, event.properties);
      }

      // Plausible Analytics
      if (typeof window !== 'undefined' && (window as any).plausible) {
        (window as any).plausible(event.event, { props: event.properties });
      }

      // Custom analytics endpoint (if needed)
      if (process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT) {
        await fetch(process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(event),
        });
      }
    } catch (error) {
      console.warn('Failed to send analytics event:', error);
    }
  }

  // Get analytics summary for dashboard
  getAnalyticsSummary() {
    try {
      const storedData = localStorage.getItem('kamaji_nfc_analytics');
      if (!storedData) return null;

      const events: NFCQRAnalytics[] = JSON.parse(storedData);
      const last30Days = events.filter(
        event => Date.now() - event.timestamp < 30 * 24 * 60 * 60 * 1000
      );

      return {
        totalAccess: events.length,
        last30Days: last30Days.length,
        bySource: {
          nfc: events.filter(e => e.source === 'nfc').length,
          qr: events.filter(e => e.source === 'qr').length,
          direct: events.filter(e => e.source === 'direct').length,
        },
        byAudience: {
          investor: events.filter(e => e.audienceType === 'investor').length,
          client: events.filter(e => e.audienceType === 'client').length,
          partner: events.filter(e => e.audienceType === 'partner').length,
          general: events.filter(e => e.audienceType === 'general').length,
        },
        deviceBreakdown: {
          mobile: events.filter(e => e.deviceInfo.isMobile).length,
          desktop: events.filter(e => !e.deviceInfo.isMobile).length,
        },
        topTimezones: this.getTopTimezones(events),
      };
    } catch (error) {
      console.warn('Failed to get analytics summary:', error);
      return null;
    }
  }

  private getTopTimezones(events: NFCQRAnalytics[]) {
    const timezones: Record<string, number> = {};
    events.forEach(event => {
      if (event.locationInfo?.timezone) {
        timezones[event.locationInfo.timezone] = (timezones[event.locationInfo.timezone] || 0) + 1;
      }
    });

    return Object.entries(timezones)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([timezone, count]) => ({ timezone, count }));
  }

  // Privacy-compliant data export
  exportAnalyticsData() {
    try {
      const storedData = localStorage.getItem('kamaji_nfc_analytics');
      if (!storedData) return null;

      const events: NFCQRAnalytics[] = JSON.parse(storedData);
      
      // Remove sensitive information for export
      const sanitizedEvents = events.map(event => ({
        timestamp: event.timestamp,
        source: event.source,
        audienceType: event.audienceType,
        deviceType: event.deviceInfo.isMobile ? 'mobile' : 'desktop',
        timezone: event.locationInfo?.timezone,
        // Remove user agent, specific codes, etc.
      }));

      return sanitizedEvents;
    } catch (error) {
      console.warn('Failed to export analytics data:', error);
      return null;
    }
  }
}

// Singleton instance
export const analytics = new AnalyticsService();

// Convenience functions
export const trackNFCQRAccess = analytics.trackNFCQRAccess.bind(analytics);
export const trackEvent = analytics.trackEvent.bind(analytics);
export const trackStrategicInteraction = analytics.trackStrategicInteraction.bind(analytics);
export const getAnalyticsSummary = analytics.getAnalyticsSummary.bind(analytics);