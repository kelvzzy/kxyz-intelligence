'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Card, Button } from '@/components/ui';
import { CaseStudy, DomainType } from '@/types';
import { caseStudies } from '@/data/caseStudies';
import { AccessControl, AccessContext } from '@/lib/accessControl';
import { containerVariants, itemVariants } from '@/lib/animations';

interface CaseStudiesProps {
  studies?: CaseStudy[];
  activeFilter?: DomainType | 'all';
  onFilterChange?: (filter: DomainType | 'all') => void;
  accessContext?: AccessContext;
  showROIMetrics?: boolean;
  isNFCUser?: boolean;
}

const defaultAccessContext: AccessContext = {
  userRole: 'public',
  isAuthenticated: false,
  hasNFCAccess: false
};

const domainFilters: { value: DomainType | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All', icon: '🎯' },
  { value: 'cloud', label: 'Cloud', icon: '☁️' },
  { value: 'security', label: 'Security', icon: '🔒' },
  { value: 'realestate', label: 'Real Estate', icon: '🏢' },
  { value: 'lifestyle', label: 'Lifestyle', icon: '✨' }
];

export function CaseStudies({
  studies = caseStudies,
  activeFilter: activeFilterProp = 'all',
  onFilterChange,
  accessContext = defaultAccessContext,
  showROIMetrics = false,
  isNFCUser = false
}: CaseStudiesProps) {
  const [activeFilter, setActiveFilter] = useState<DomainType | 'all'>(activeFilterProp);
  const [selectedStudy, setSelectedStudy] = useState<string | null>(null);

  const filteredStudies = useMemo(() => {
    let filtered = activeFilter === 'all' ? studies : studies.filter(study => study.domain.includes(activeFilter as DomainType));
    return filtered.filter(study => 
      AccessControl.canViewCaseStudy(study.confidentialityLevel, accessContext)
    );
  }, [studies, activeFilter, accessContext]);

  const handleFilterChange = (filter: DomainType | 'all') => {
    setActiveFilter(filter);
    setSelectedStudy(null);
    onFilterChange?.(filter);
  };

  return (
    <section className="py-32 bg-black" id="case-studies">
      <Container size="xl" className="px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Case Studies
            </h2>
            <p className="text-lg text-gray-400">
              Real-world transformations with measurable outcomes.
            </p>
          </div>

          {/* Filter Tabs */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3">
            {domainFilters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => handleFilterChange(filter.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeFilter === filter.value
                    ? 'bg-yellow-500 text-black'
                    : 'bg-gray-900 text-gray-300 hover:bg-gray-800 border border-gray-800'
                }`}
              >
                <span>{filter.icon}</span>
                <span>{filter.label}</span>
              </button>
            ))}
          </motion.div>

          {/* Case Studies Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto"
            >
              {filteredStudies.map((study) => {
                const accessibleContent = AccessControl.getVisibleContent(study.confidentialityLevel, accessContext);
                const displayClient = accessibleContent.showClientName 
                  ? study.client 
                  : AccessControl.anonymizeClientName(study.client);

                return (
                  <motion.div
                    key={study.id}
                    variants={itemVariants}
                    layout
                  >
                    <Card
                      variant="elevated"
                      padding="lg"
                      className={`h-full cursor-pointer transition-all duration-300 ${
                        selectedStudy === study.id ? 'border-yellow-500/40' : 'hover:border-yellow-500/20'
                      }`}
                      onClick={() => setSelectedStudy(selectedStudy === study.id ? null : study.id)}
                    >
                      {/* Study Header */}
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-white mb-2">
                          {study.title}
                        </h3>
                        <p className="text-sm text-gray-400">
                          {displayClient} • {study.timeline}
                        </p>
                      </div>

                      {/* Domain Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {study.domain.map((domain) => (
                          <span
                            key={domain}
                            className="px-2 py-1 bg-yellow-500/10 text-yellow-500 rounded text-xs"
                          >
                            {domain}
                          </span>
                        ))}
                      </div>

                      {/* Problem */}
                      <p className="text-gray-300 mb-4 leading-relaxed">
                        {study.problem}
                      </p>

                      {/* Metrics Preview */}
                      {accessibleContent.showMetrics && (
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          {study.metrics.slice(0, 2).map((metric, index) => (
                            <div key={index} className="text-center p-3 bg-gray-900/50 rounded">
                              <div className="text-lg font-bold text-yellow-500 mb-1">
                                {metric.improvement}
                              </div>
                              <div className="text-xs text-gray-400">
                                {metric.category}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Expanded Content */}
                      <AnimatePresence>
                        {selectedStudy === study.id && accessibleContent.showFullDetails && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="border-t border-gray-800 pt-4 mt-4 space-y-4 overflow-hidden"
                          >
                            {/* Strategy */}
                            <div>
                              <h4 className="text-sm font-semibold text-yellow-500 mb-2">
                                Strategy
                              </h4>
                              <p className="text-sm text-gray-300">
                                {study.strategy}
                              </p>
                            </div>

                            {/* Outcome */}
                            <div>
                              <h4 className="text-sm font-semibold text-yellow-500 mb-2">
                                Outcome
                              </h4>
                              <p className="text-sm text-gray-300">
                                {study.outcome}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Expand Button */}
                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-800">
                        <span className="text-xs text-gray-500">
                          {selectedStudy === study.id ? 'Show Less' : 'View Details'}
                        </span>
                        <motion.div
                          animate={{ rotate: selectedStudy === study.id ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <svg
                            className="w-4 h-4 text-yellow-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </motion.div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Bottom CTA */}
          <motion.div variants={itemVariants} className="text-center pt-16">
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Every engagement starts with a conversation. If your challenge is worth solving, let's talk.
            </p>
            <Button 
              variant="primary" 
              size="lg"
              className="cursor-pointer"
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Book a Consultation
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
