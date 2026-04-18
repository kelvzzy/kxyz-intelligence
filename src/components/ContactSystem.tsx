'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Container, Button, Card } from '@/components/ui';
import { trackEvent } from '@/lib/analytics';
import { useNFCAccess } from '@/hooks/useNFCAccess';

export function ContactSystem() {
  const { accessContext, isNFCUser, trackNFCInteraction } = useNFCAccess();
  const [isGeneratingVCard, setIsGeneratingVCard] = useState(false);

  const handleCalendlyClick = useCallback(async () => {
    await trackEvent('contact_calendly_click', {
      isNFCUser,
      audienceType: accessContext?.audienceType,
    });

    if (isNFCUser) {
      await trackNFCInteraction({
        type: 'contact_initiate',
        section: 'contact_system',
        value: 'calendly',
      });
    }

    window.open('https://calendly.com/kelvzzy/consultation', '_blank');
  }, [isNFCUser, accessContext, trackNFCInteraction]);

  const handleWhatsAppClick = useCallback(async () => {
    await trackEvent('contact_whatsapp_click', {
      isNFCUser,
      audienceType: accessContext?.audienceType,
    });

    if (isNFCUser) {
      await trackNFCInteraction({
        type: 'contact_initiate',
        section: 'contact_system',
        value: 'whatsapp',
      });
    }

    const message = encodeURIComponent(
      `Hi Kelvin, I'm interested in discussing strategic opportunities.`
    );
    window.open(`https://wa.me/message/kelvzzy?text=${message}`, '_blank');
  }, [isNFCUser, accessContext, trackNFCInteraction]);

  const handleEmailClick = useCallback(async () => {
    await trackEvent('contact_email_click', {
      isNFCUser,
      audienceType: accessContext?.audienceType,
    });

    if (isNFCUser) {
      await trackNFCInteraction({
        type: 'contact_initiate',
        section: 'contact_system',
        value: 'email',
      });
    }

    const subject = encodeURIComponent('Strategic Consultation Inquiry');
    window.location.href = `mailto:hello@kiyke.click?subject=${subject}`;
  }, [isNFCUser, accessContext, trackNFCInteraction]);

  const handleLinkedInClick = useCallback(async () => {
    await trackEvent('contact_linkedin_click', {
      isNFCUser,
      audienceType: accessContext?.audienceType,
    });

    if (isNFCUser) {
      await trackNFCInteraction({
        type: 'contact_initiate',
        section: 'contact_system',
        value: 'linkedin',
      });
    }

    window.open('https://linkedin.com/in/kelvzzy', '_blank');
  }, [isNFCUser, accessContext, trackNFCInteraction]);

  const handleVCardDownload = useCallback(async () => {
    setIsGeneratingVCard(true);

    await trackEvent('contact_vcard_download', {
      isNFCUser,
      audienceType: accessContext?.audienceType,
    });

    if (isNFCUser) {
      await trackNFCInteraction({
        type: 'contact_initiate',
        section: 'contact_system',
        value: 'vcard',
      });
    }

    try {
      const vCardContent = `BEGIN:VCARD
VERSION:3.0
FN:KxyZ-Intelligence
N:Walker;Kelvin;;;
ORG:kiyke.click
TITLE:Strategist | Infrastructure Architect | Builder
EMAIL:hello@kiyke.click
URL:https://kiyke.click
END:VCARD`;

      const blob = new Blob([vCardContent], { type: 'text/vcard' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Kelvin-Walker.vcf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to generate vCard:', error);
    } finally {
      setIsGeneratingVCard(false);
    }
  }, [isNFCUser, accessContext, trackNFCInteraction]);

  return (
    <section id="contact" className="py-32 bg-gray-900/30">
      <Container size="xl" className="px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-6 mb-16"
        >
          <p className="text-yellow-500 text-xs font-semibold tracking-[0.2em] uppercase">
            Strategic Consultation
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Ready to Build Something Significant?
          </h2>
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            If you have a challenge worth solving, let's talk. Choose the channel that works best for you.
          </p>

          {isNFCUser && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-4 py-2 text-sm text-yellow-500"
            >
              <span>✓</span>
              <span>Priority Response Guaranteed</span>
            </motion.div>
          )}
        </motion.div>

        {/* Primary Contact Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto"
        >
          <Card className="bg-gray-800 border-gray-700 hover:border-yellow-500/30 transition-all duration-300 p-8">
            <div className="text-center space-y-4">
              <div className="text-4xl">📅</div>
              <h3 className="text-lg font-semibold text-white">
                Book Consultation
              </h3>
              <p className="text-sm text-gray-400">
                Schedule a 30-minute strategic consultation
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={handleCalendlyClick}
                className="w-full"
              >
                Schedule Now
              </Button>
            </div>
          </Card>

          <Card className="bg-gray-800 border-gray-700 hover:border-yellow-500/30 transition-all duration-300 p-8">
            <div className="text-center space-y-4">
              <div className="text-4xl">💬</div>
              <h3 className="text-lg font-semibold text-white">
                WhatsApp Direct
              </h3>
              <p className="text-sm text-gray-400">
                Immediate communication for urgent matters
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={handleWhatsAppClick}
                className="w-full"
              >
                Message Now
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Secondary Contact Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <Card className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-all duration-300 p-6">
            <div className="text-center space-y-3">
              <div className="text-3xl">✉️</div>
              <h4 className="text-base font-medium text-white">
                Email
              </h4>
              <Button
                variant="outline"
                size="sm"
                onClick={handleEmailClick}
                className="w-full"
              >
                Send Email
              </Button>
            </div>
          </Card>

          <Card className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-all duration-300 p-6">
            <div className="text-center space-y-3">
              <div className="text-3xl">🔗</div>
              <h4 className="text-base font-medium text-white">
                LinkedIn
              </h4>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLinkedInClick}
                className="w-full"
              >
                Connect
              </Button>
            </div>
          </Card>

          <Card className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-all duration-300 p-6">
            <div className="text-center space-y-3">
              <div className="text-3xl">📇</div>
              <h4 className="text-base font-medium text-white">
                vCard
              </h4>
              <Button
                variant="outline"
                size="sm"
                onClick={handleVCardDownload}
                disabled={isGeneratingVCard}
                className="w-full"
              >
                {isGeneratingVCard ? 'Generating...' : 'Download'}
              </Button>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
