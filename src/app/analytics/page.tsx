import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';

export const metadata = {
  title: 'Analytics Dashboard - Kamaji Strategic Digital Identity',
  description: 'NFC/QR Analytics Dashboard for Strategic Digital Identity Platform',
  robots: 'noindex, nofollow', // Keep analytics private
};

export default function AnalyticsPage() {
  return <AnalyticsDashboard />;
}