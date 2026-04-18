'use client';

import { useState } from 'react';
import { Container, Button } from '@/components/ui';
import { AdBanner } from '@/components/ads/AdBanner';
import { trackEvent } from '@/lib/analytics';

export default function CVPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Track CV download request
      await trackEvent('cv_download_request', {
        email,
        source: 'insights_subdomain',
      });

      // Simulate API call (replace with actual endpoint)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Trigger download
      const link = document.createElement('a');
      link.href = '/cv/kamaji-cv.pdf'; // Update with actual CV path
      link.download = 'Kamaji-CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSubmitted(true);
      
      await trackEvent('cv_downloaded', {
        email,
      });
    } catch (error) {
      console.error('CV download error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Container size="sm" className="text-center py-20">
          <div className="bg-gray-900 rounded-lg p-12">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold text-white mb-4">
              Download Started!
            </h1>
            
            <p className="text-gray-400 mb-8">
              Your CV download should begin automatically. If it doesn't,{' '}
              <button
                onClick={() => window.location.reload()}
                className="text-yellow-500 hover:text-yellow-400 underline"
              >
                click here
              </button>
              .
            </p>

            <div className="space-y-4">
              <Button
                variant="primary"
                onClick={() => (window.location.href = '/')}
              >
                Return to Home
              </Button>
              
              <Button
                variant="outline"
                onClick={() => (window.location.href = '/articles')}
              >
                Read Articles
              </Button>
            </div>
          </div>

          <div className="mt-12">
            <AdBanner slot="sidebar" format="rectangle" />
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black">
      <AdBanner slot="header" format="horizontal" />

      <Container size="sm" className="py-20">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-900 rounded-lg p-8">
            <h1 className="text-3xl font-bold text-white mb-4">
              Download CV
            </h1>
            
            <p className="text-gray-400 mb-8">
              Get access to my professional CV. Enter your email to download.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                loading={loading}
                className="w-full"
              >
                {loading ? 'Processing...' : 'Download CV'}
              </Button>

              <p className="text-xs text-gray-500 text-center">
                By downloading, you agree to receive occasional updates. You can
                unsubscribe anytime.
              </p>
            </form>
          </div>

          <div className="mt-8 bg-gray-900 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-white mb-3">
              What's Included
            </h2>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">✓</span>
                <span>Professional experience and achievements</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">✓</span>
                <span>Technical skills and certifications</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">✓</span>
                <span>Education and training background</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">✓</span>
                <span>Contact information and references</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <AdBanner slot="sidebar" format="rectangle" />
          </div>
        </div>
      </Container>

      <AdBanner slot="footer" format="horizontal" />
    </main>
  );
}
