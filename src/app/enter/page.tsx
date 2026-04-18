'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Container, Typography } from '@/components/ui';
import { trackNFCQRAccess, trackEvent } from '@/lib/analytics';

function EnterPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [accessGranted, setAccessGranted] = useState(false);

  // Extract parameters from URL
  const code = searchParams.get('code');
  const audienceType = (searchParams.get('audience') as 'investor' | 'client' | 'partner' | 'general') || 'general';
  const source = (searchParams.get('source') as 'nfc' | 'qr' | 'direct') || 'direct';

  useEffect(() => {
    // Validate access and track analytics
    const validateAccess = async () => {
      setIsLoading(true);
      
      // Determine access result
      const isValidAccess = code && code.length > 0;
      const accessResult = isValidAccess ? 'granted' : 'denied';

      try {
        // Track NFC/QR access with comprehensive analytics
        await trackNFCQRAccess({
          code: code || undefined,
          audienceType,
          source,
          accessResult,
        });

        // Track page view with context
        await trackEvent('nfc_qr_page_view', {
          page: '/enter',
          source,
          audienceType,
          hasCode: !!code,
          accessResult,
        });
      } catch (error) {
        console.warn('Analytics tracking failed:', error);
        
        // Track error for debugging
        await trackEvent('analytics_error', {
          page: '/enter',
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }

      // Simulate validation delay for premium experience
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setAccessGranted(!!isValidAccess);
      setIsLoading(false);

      if (isValidAccess) {
        // Track successful access
        await trackEvent('nfc_qr_access_success', {
          audienceType,
          source,
          redirectDelay: 2500,
        });

        // Redirect to main page after showing access granted animation
        setTimeout(async () => {
          // Store access context in sessionStorage for enhanced experience
          const accessContext = {
            audienceType,
            source,
            timestamp: Date.now(),
            code,
            sessionId: `nfc_${Date.now()}`,
          };
          
          sessionStorage.setItem('nfc_access', JSON.stringify(accessContext));
          
          // Track redirect
          await trackEvent('nfc_qr_redirect', {
            from: '/enter',
            to: '/',
            audienceType,
            source,
          });
          
          router.push('/');
        }, 2500);
      } else {
        // Track access denial
        await trackEvent('nfc_qr_access_denied', {
          source,
          providedCode: !!code,
          redirectDelay: 3000,
        });

        // Redirect to main page after showing error
        setTimeout(async () => {
          await trackEvent('nfc_qr_error_redirect', {
            from: '/enter',
            to: '/',
            reason: 'invalid_code',
          });
          
          router.push('/');
        }, 3000);
      }
    };

    validateAccess();
  }, [code, audienceType, source, router]);

  const getAudienceMessage = (type: string) => {
    switch (type) {
      case 'investor':
        return 'Welcome, Strategic Investor';
      case 'client':
        return 'Welcome, Valued Client';
      case 'partner':
        return 'Welcome, Strategic Partner';
      default:
        return 'Welcome';
    }
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'nfc':
        return '📱';
      case 'qr':
        return '📷';
      default:
        return '🔗';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Container size="md" className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Loading Animation */}
            <div className="relative">
              <motion.div
                className="w-24 h-24 mx-auto border-4 border-yellow-500/30 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-0 w-24 h-24 mx-auto border-4 border-transparent border-t-yellow-500 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl">{getSourceIcon(source)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <Typography
                variant="h2"
                className="text-2xl sm:text-3xl font-bold text-white"
              >
                Validating Access
              </Typography>
              <Typography
                variant="body"
                className="text-gray-400"
              >
                Authenticating your exclusive access credentials...
              </Typography>
            </div>

            {/* Loading Dots */}
            <div className="flex justify-center space-x-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-yellow-500 rounded-full"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
              ))}
            </div>
          </motion.div>
        </Container>
      </div>
    );
  }

  if (accessGranted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-blue-500/10" />
          {/* Static background - no animated particles to prevent hydration issues */}
        </div>

        <Container size="md" className="text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5, type: "spring", stiffness: 200 }}
              className="relative"
            >
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-yellow-500/20 to-green-500/20 rounded-full border-4 border-yellow-500/50 flex items-center justify-center">
                <motion.svg
                  className="w-16 h-16 text-yellow-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </motion.svg>
              </div>
              
              {/* Ripple Effect */}
              <motion.div
                className="absolute inset-0 border-4 border-yellow-500/30 rounded-full"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ delay: 0.8, duration: 1, repeat: Infinity }}
              />
            </motion.div>

            {/* Access Granted Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="space-y-4"
            >
              <Typography
                variant="h1"
                className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-yellow-500 via-white to-yellow-500 bg-clip-text text-transparent"
              >
                Access Granted
              </Typography>
              
              <Typography
                variant="h3"
                className="text-xl sm:text-2xl text-gray-300 font-light"
              >
                {getAudienceMessage(audienceType)}
              </Typography>

              <div className="flex items-center justify-center space-x-2 text-gray-400">
                <span className="text-lg">{getSourceIcon(source)}</span>
                <Typography variant="small" className="capitalize">
                  {source} Access
                </Typography>
              </div>
            </motion.div>

            {/* Redirecting Message */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="space-y-4"
            >
              <Typography
                variant="body"
                className="text-gray-400"
              >
                Redirecting to your exclusive experience...
              </Typography>
              
              {/* Progress Bar */}
              <div className="w-64 h-1 bg-gray-800 rounded-full mx-auto overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-yellow-500 to-blue-500"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1.5, duration: 2.5, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    );
  }

  // Access Denied
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Container size="md" className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Error Icon */}
          <div className="w-24 h-24 mx-auto bg-red-500/20 rounded-full border-4 border-red-500/50 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>

          <div className="space-y-4">
            <Typography
              variant="h2"
              className="text-2xl sm:text-3xl font-bold text-red-500"
            >
              Access Denied
            </Typography>
            <Typography
              variant="body"
              className="text-gray-400"
            >
              Invalid or expired access code. Redirecting to main site...
            </Typography>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}

// Loading component for Suspense fallback
function LoadingFallback() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-yellow-500/30 border-t-yellow-500 rounded-full animate-spin mx-auto mb-4" />
        <Typography variant="body" className="text-gray-400">
          Loading...
        </Typography>
      </div>
    </div>
  );
}

// Main export with Suspense boundary
export default function EnterPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <EnterPageContent />
    </Suspense>
  );
}