'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Container, Typography, Card } from '@/components/ui';
import { getAnalyticsSummary } from '@/lib/analytics';

interface AnalyticsSummary {
  totalAccess: number;
  last30Days: number;
  bySource: {
    nfc: number;
    qr: number;
    direct: number;
  };
  byAudience: {
    investor: number;
    client: number;
    partner: number;
    general: number;
  };
  deviceBreakdown: {
    mobile: number;
    desktop: number;
  };
  topTimezones: Array<{
    timezone: string;
    count: number;
  }>;
}

export function AnalyticsDashboard() {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = () => {
      try {
        const data = getAnalyticsSummary();
        setSummary(data);
      } catch (error) {
        console.warn('Failed to load analytics:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAnalytics();
    
    // Refresh every 30 seconds
    const interval = setInterval(loadAnalytics, 30000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <Typography variant="body" className="text-gray-400">
            Loading analytics...
          </Typography>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Container size="md" className="text-center">
          <Typography variant="h2" className="text-2xl font-bold text-white mb-4">
            No Analytics Data
          </Typography>
          <Typography variant="body" className="text-gray-400">
            No NFC/QR access data available yet. Share your physical card to start collecting analytics.
          </Typography>
        </Container>
      </div>
    );
  }

  const getPercentage = (value: number, total: number) => {
    return total > 0 ? Math.round((value / total) * 100) : 0;
  };

  return (
    <div className="min-h-screen bg-black py-12">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <Typography variant="h1" className="text-4xl font-bold text-white">
              NFC/QR Analytics Dashboard
            </Typography>
            <Typography variant="body" className="text-gray-400">
              Physical-Digital Bridge Performance Metrics
            </Typography>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="text-center">
                <Typography variant="h2" className="text-3xl font-bold text-yellow-500">
                  {summary.totalAccess}
                </Typography>
                <Typography variant="small" className="text-gray-400 mt-1">
                  Total Access Events
                </Typography>
              </div>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="text-center">
                <Typography variant="h2" className="text-3xl font-bold text-blue-500">
                  {summary.last30Days}
                </Typography>
                <Typography variant="small" className="text-gray-400 mt-1">
                  Last 30 Days
                </Typography>
              </div>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="text-center">
                <Typography variant="h2" className="text-3xl font-bold text-green-500">
                  {getPercentage(summary.deviceBreakdown.mobile, summary.totalAccess)}%
                </Typography>
                <Typography variant="small" className="text-gray-400 mt-1">
                  Mobile Access
                </Typography>
              </div>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="text-center">
                <Typography variant="h2" className="text-3xl font-bold text-purple-500">
                  {summary.byAudience.investor + summary.byAudience.client}
                </Typography>
                <Typography variant="small" className="text-gray-400 mt-1">
                  High-Value Contacts
                </Typography>
              </div>
            </Card>
          </div>

          {/* Detailed Breakdowns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Access Source Breakdown */}
            <Card className="bg-gray-900 border-gray-800 p-6">
              <Typography variant="h3" className="text-xl font-semibold text-white mb-4">
                Access Source Distribution
              </Typography>
              <div className="space-y-3">
                {Object.entries(summary.bySource).map(([source, count]) => (
                  <div key={source} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">
                        {source === 'nfc' ? '📱' : source === 'qr' ? '📷' : '🔗'}
                      </span>
                      <Typography variant="body" className="text-gray-300 capitalize">
                        {source.toUpperCase()}
                      </Typography>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Typography variant="body" className="text-white font-medium">
                        {count}
                      </Typography>
                      <Typography variant="small" className="text-gray-400">
                        ({getPercentage(count, summary.totalAccess)}%)
                      </Typography>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Audience Type Breakdown */}
            <Card className="bg-gray-900 border-gray-800 p-6">
              <Typography variant="h3" className="text-xl font-semibold text-white mb-4">
                Audience Type Distribution
              </Typography>
              <div className="space-y-3">
                {Object.entries(summary.byAudience).map(([audience, count]) => (
                  <div key={audience} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">
                        {audience === 'investor' ? '💼' : 
                         audience === 'client' ? '🤝' : 
                         audience === 'partner' ? '🔗' : '👤'}
                      </span>
                      <Typography variant="body" className="text-gray-300 capitalize">
                        {audience}
                      </Typography>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Typography variant="body" className="text-white font-medium">
                        {count}
                      </Typography>
                      <Typography variant="small" className="text-gray-400">
                        ({getPercentage(count, summary.totalAccess)}%)
                      </Typography>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Geographic Distribution */}
          {summary.topTimezones.length > 0 && (
            <Card className="bg-gray-900 border-gray-800 p-6">
              <Typography variant="h3" className="text-xl font-semibold text-white mb-4">
                Top Geographic Regions (by Timezone)
              </Typography>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {summary.topTimezones.map(({ timezone, count }) => (
                  <div key={timezone} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                    <Typography variant="body" className="text-gray-300 text-sm">
                      {timezone.replace('_', ' ')}
                    </Typography>
                    <Typography variant="body" className="text-white font-medium">
                      {count}
                    </Typography>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Device Breakdown */}
          <Card className="bg-gray-900 border-gray-800 p-6">
            <Typography variant="h3" className="text-xl font-semibold text-white mb-4">
              Device Type Distribution
            </Typography>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-2">📱</div>
                <Typography variant="h3" className="text-2xl font-bold text-blue-500">
                  {summary.deviceBreakdown.mobile}
                </Typography>
                <Typography variant="small" className="text-gray-400">
                  Mobile ({getPercentage(summary.deviceBreakdown.mobile, summary.totalAccess)}%)
                </Typography>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">💻</div>
                <Typography variant="h3" className="text-2xl font-bold text-green-500">
                  {summary.deviceBreakdown.desktop}
                </Typography>
                <Typography variant="small" className="text-gray-400">
                  Desktop ({getPercentage(summary.deviceBreakdown.desktop, summary.totalAccess)}%)
                </Typography>
              </div>
            </div>
          </Card>

          {/* Privacy Notice */}
          <Card className="bg-gray-900 border-gray-800 p-4">
            <Typography variant="small" className="text-gray-400 text-center">
              🔒 All analytics data is stored locally and privacy-compliant. No personal information is collected.
            </Typography>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
}