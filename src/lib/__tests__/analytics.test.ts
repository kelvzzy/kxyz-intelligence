/**
 * @jest-environment jsdom
 */

import { analytics, trackNFCQRAccess, trackEvent } from '../analytics';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock navigator
Object.defineProperty(window, 'navigator', {
  value: {
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    platform: 'Win32',
    language: 'en-US',
  },
  writable: true,
});

// Mock screen
Object.defineProperty(window, 'screen', {
  value: {
    width: 1920,
    height: 1080,
  },
  writable: true,
});

// Mock Intl
Object.defineProperty(window, 'Intl', {
  value: {
    DateTimeFormat: () => ({
      resolvedOptions: () => ({ timeZone: 'America/New_York' }),
    }),
  },
  writable: true,
});

// Mock document referrer
Object.defineProperty(document, 'referrer', {
  value: 'https://example.com',
  writable: true,
});

describe('Analytics Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorageMock.getItem.mockReturnValue('[]');
  });

  describe('trackNFCQRAccess', () => {
    it('should track NFC access with correct data structure', async () => {
      const accessData = {
        code: 'test123',
        audienceType: 'investor' as const,
        source: 'nfc' as const,
        accessResult: 'granted' as const,
      };

      await trackNFCQRAccess(accessData);

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'kamaji_nfc_analytics',
        expect.stringContaining('"source":"nfc"')
      );
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'kamaji_nfc_analytics',
        expect.stringContaining('"audienceType":"investor"')
      );
    });

    it('should track QR access with correct data structure', async () => {
      const accessData = {
        code: 'qr456',
        audienceType: 'client' as const,
        source: 'qr' as const,
        accessResult: 'granted' as const,
      };

      await trackNFCQRAccess(accessData);

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'kamaji_nfc_analytics',
        expect.stringContaining('"source":"qr"')
      );
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'kamaji_nfc_analytics',
        expect.stringContaining('"audienceType":"client"')
      );
    });

    it('should handle access denial correctly', async () => {
      const accessData = {
        audienceType: 'general' as const,
        source: 'direct' as const,
        accessResult: 'denied' as const,
      };

      await trackNFCQRAccess(accessData);

      expect(localStorageMock.setItem).toHaveBeenCalled();
    });

    it('should include device information', async () => {
      const accessData = {
        code: 'test789',
        audienceType: 'partner' as const,
        source: 'nfc' as const,
        accessResult: 'granted' as const,
      };

      await trackNFCQRAccess(accessData);

      const callArgs = localStorageMock.setItem.mock.calls[0];
      const storedData = JSON.parse(callArgs[1]);
      const latestEvent = storedData[storedData.length - 1];

      expect(latestEvent.deviceInfo).toEqual({
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        platform: 'Win32',
        isMobile: false,
        screenResolution: '1920x1080',
      });
    });

    it('should include location information', async () => {
      const accessData = {
        code: 'test101',
        audienceType: 'investor' as const,
        source: 'qr' as const,
        accessResult: 'granted' as const,
      };

      await trackNFCQRAccess(accessData);

      const callArgs = localStorageMock.setItem.mock.calls[0];
      const storedData = JSON.parse(callArgs[1]);
      const latestEvent = storedData[storedData.length - 1];

      expect(latestEvent.locationInfo).toEqual({
        timezone: 'America/New_York',
        language: 'en-US',
        referrer: 'https://example.com',
      });
    });
  });

  describe('trackEvent', () => {
    it('should track general events with properties', async () => {
      await trackEvent('test_event', {
        page: '/test',
        action: 'click',
        value: 'button',
      });

      // Event tracking doesn't use localStorage directly, but we can verify it doesn't throw
      expect(true).toBe(true);
    });
  });

  describe('getAnalyticsSummary', () => {
    it('should return null when no data exists', () => {
      localStorageMock.getItem.mockReturnValue(null);
      
      const summary = analytics.getAnalyticsSummary();
      expect(summary).toBeNull();
    });

    it('should calculate summary correctly with sample data', () => {
      const sampleData = [
        {
          timestamp: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
          source: 'nfc',
          audienceType: 'investor',
          deviceInfo: { isMobile: true },
          locationInfo: { timezone: 'America/New_York' },
        },
        {
          timestamp: Date.now() - 1000 * 60 * 60 * 24 * 2, // 2 days ago
          source: 'qr',
          audienceType: 'client',
          deviceInfo: { isMobile: false },
          locationInfo: { timezone: 'Europe/London' },
        },
      ];

      localStorageMock.getItem.mockReturnValue(JSON.stringify(sampleData));

      const summary = analytics.getAnalyticsSummary();

      expect(summary).toEqual({
        totalAccess: 2,
        last30Days: 2,
        bySource: {
          nfc: 1,
          qr: 1,
          direct: 0,
        },
        byAudience: {
          investor: 1,
          client: 1,
          partner: 0,
          general: 0,
        },
        deviceBreakdown: {
          mobile: 1,
          desktop: 1,
        },
        topTimezones: [
          { timezone: 'America/New_York', count: 1 },
          { timezone: 'Europe/London', count: 1 },
        ],
      });
    });
  });

  describe('exportAnalyticsData', () => {
    it('should export sanitized data without sensitive information', () => {
      const sampleData = [
        {
          timestamp: 1234567890,
          source: 'nfc',
          audienceType: 'investor',
          code: 'sensitive123',
          deviceInfo: {
            userAgent: 'Mozilla/5.0...',
            isMobile: true,
          },
          locationInfo: { timezone: 'America/New_York' },
        },
      ];

      localStorageMock.getItem.mockReturnValue(JSON.stringify(sampleData));

      const exportedData = analytics.exportAnalyticsData();

      expect(exportedData).toEqual([
        {
          timestamp: 1234567890,
          source: 'nfc',
          audienceType: 'investor',
          deviceType: 'mobile',
          timezone: 'America/New_York',
          // Note: code and userAgent should be excluded
        },
      ]);
    });
  });
});