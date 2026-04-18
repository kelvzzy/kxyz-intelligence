'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Container, Typography, Button, Card } from '@/components/ui';
import { trackEvent } from '@/lib/analytics';
import { useNFCAccess } from '@/hooks/useNFCAccess';

interface InvestorFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  investmentFocus: string[];
  ticketSize: string;
  timeline: string;
  message: string;
}

const investmentFocusOptions = [
  'Cloud Infrastructure',
  'Cybersecurity Solutions',
  'Real Estate Development',
  'Lifestyle & Hospitality',
  'Digital Transformation',
  'Strategic Consulting',
  'Movement Architecture',
  'Other'
];

const ticketSizeOptions = [
  'Under $100K',
  '$100K - $500K',
  '$500K - $1M',
  '$1M - $5M',
  '$5M - $10M',
  'Over $10M',
  'Strategic Partnership'
];

const timelineOptions = [
  'Immediate (0-3 months)',
  'Short-term (3-6 months)',
  'Medium-term (6-12 months)',
  'Long-term (12+ months)',
  'Exploratory'
];

export function InvestorInquiry() {
  const { accessContext, isNFCUser, trackNFCInteraction } = useNFCAccess();
  const [formData, setFormData] = useState<InvestorFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    investmentFocus: [],
    ticketSize: '',
    timeline: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = useCallback((field: keyof InvestorFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleFocusChange = useCallback((focus: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      investmentFocus: checked
        ? [...prev.investmentFocus, focus]
        : prev.investmentFocus.filter(f => f !== focus)
    }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Track form submission
      await trackEvent('investor_inquiry_submit', {
        isNFCUser,
        audienceType: accessContext?.audienceType,
        source: accessContext?.source,
        investmentFocus: formData.investmentFocus,
        ticketSize: formData.ticketSize,
        timeline: formData.timeline,
      });

      if (isNFCUser) {
        await trackNFCInteraction({
          type: 'contact_initiate',
          section: 'investor_inquiry',
          value: 'form_submit',
        });
      }

      // In a real implementation, this would send to a backend API
      // For now, we'll simulate the submission
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create email content for manual processing
      const emailSubject = encodeURIComponent('Strategic Investment Inquiry - Priority');
      const emailBody = encodeURIComponent(`
Investment Inquiry Details:

Name: ${formData.name}
Company: ${formData.company}
Email: ${formData.email}
Phone: ${formData.phone}

Investment Focus: ${formData.investmentFocus.join(', ')}
Ticket Size: ${formData.ticketSize}
Timeline: ${formData.timeline}

Message:
${formData.message}

---
Source: ${accessContext?.source || 'Direct'}
Audience Type: ${accessContext?.audienceType || 'General'}
NFC Access: ${isNFCUser ? 'Yes' : 'No'}
Timestamp: ${new Date().toISOString()}
      `);

      // Open email client with pre-filled content
      window.location.href = `mailto:investments@kamaji.io?subject=${emailSubject}&body=${emailBody}`;

      setIsSubmitted(true);
    } catch (error) {
      console.error('Failed to submit investor inquiry:', error);
      await trackEvent('investor_inquiry_error', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, isNFCUser, accessContext, trackNFCInteraction]);

  if (isSubmitted) {
    return (
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8"
          >
            <div className="w-24 h-24 mx-auto bg-green-500/20 rounded-full border-4 border-green-500/50 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-green-500"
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

            <div className="space-y-4">
              <Typography variant="h1" className="text-3xl font-bold text-white">
                Investment Inquiry Submitted
              </Typography>
              <Typography variant="body" className="text-gray-400 max-w-2xl mx-auto">
                Thank you for your strategic investment inquiry. Your submission has been received and 
                will be reviewed by our investment team within 24 hours.
              </Typography>
              {isNFCUser && (
                <Typography variant="small" className="text-yellow-500">
                  ⚡ Priority processing activated - You'll receive a response within 4 hours
                </Typography>
              )}
            </div>

            <div className="space-y-4">
              <Typography variant="h4" className="text-lg font-medium text-white">
                Next Steps
              </Typography>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <Card className="bg-gray-800 border-gray-700 p-4">
                  <Typography variant="small" className="text-yellow-500 font-medium">
                    1. Review
                  </Typography>
                  <Typography variant="small" className="text-gray-400">
                    Investment team reviews your inquiry
                  </Typography>
                </Card>
                <Card className="bg-gray-800 border-gray-700 p-4">
                  <Typography variant="small" className="text-yellow-500 font-medium">
                    2. Qualification
                  </Typography>
                  <Typography variant="small" className="text-gray-400">
                    Initial qualification call scheduled
                  </Typography>
                </Card>
                <Card className="bg-gray-800 border-gray-700 p-4">
                  <Typography variant="small" className="text-yellow-500 font-medium">
                    3. Presentation
                  </Typography>
                  <Typography variant="small" className="text-gray-400">
                    Strategic opportunity presentation
                  </Typography>
                </Card>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-6 mb-12"
        >
          <Typography
            variant="h1"
            className="text-4xl sm:text-5xl font-bold text-white"
          >
            Strategic Investment Inquiry
          </Typography>
          
          <Typography
            variant="h3"
            color="secondary"
            className="text-xl max-w-3xl mx-auto"
          >
            Exclusive access to strategic investment opportunities across cloud infrastructure, 
            cybersecurity, real estate, and lifestyle domains
          </Typography>

          {isNFCUser && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-yellow-500/20 border border-yellow-500/50 rounded-full px-4 py-2 text-sm text-yellow-500"
            >
              <span>🚀</span>
              <span>Priority Investment Track - Fast Response Guaranteed</span>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gray-800 border-gray-700 p-8 max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Information */}
              <div className="space-y-6">
                <Typography variant="h3" className="text-xl font-semibold text-white">
                  Contact Information
                </Typography>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Company/Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
                      placeholder="Your company or organization"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
                      placeholder="your.email@company.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Investment Details */}
              <div className="space-y-6">
                <Typography variant="h3" className="text-xl font-semibold text-white">
                  Investment Parameters
                </Typography>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Investment Focus Areas *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {investmentFocusOptions.map((focus) => (
                      <label key={focus} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.investmentFocus.includes(focus)}
                          onChange={(e) => handleFocusChange(focus, e.target.checked)}
                          className="w-4 h-4 text-yellow-500 bg-gray-900 border-gray-600 rounded focus:ring-yellow-500"
                        />
                        <span className="text-sm text-gray-300">{focus}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Investment Ticket Size *
                    </label>
                    <select
                      required
                      value={formData.ticketSize}
                      onChange={(e) => handleInputChange('ticketSize', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
                    >
                      <option value="">Select ticket size</option>
                      {ticketSizeOptions.map((size) => (
                        <option key={size} value={size}>{size}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Investment Timeline *
                    </label>
                    <select
                      required
                      value={formData.timeline}
                      onChange={(e) => handleInputChange('timeline', e.target.value)}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
                    >
                      <option value="">Select timeline</option>
                      {timelineOptions.map((timeline) => (
                        <option key={timeline} value={timeline}>{timeline}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Strategic Objectives & Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 focus:outline-none"
                  placeholder="Describe your strategic objectives, investment thesis, or specific areas of interest..."
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="px-12 py-4"
                >
                  {isSubmitting ? 'Submitting Inquiry...' : 'Submit Investment Inquiry'}
                </Button>
                
                <Typography variant="small" className="text-gray-400 mt-4">
                  Your inquiry will be reviewed within 24 hours. 
                  {isNFCUser && ' Priority processing: 4-hour response guarantee.'}
                </Typography>
              </div>
            </form>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}