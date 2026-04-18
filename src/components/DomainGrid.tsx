'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Card, Button } from '@/components/ui';
import { Domain } from '@/types';
import { domains } from '@/data/domains';
import { containerVariants, cardVariants } from '@/lib/animations';

interface DomainGridProps {
  domains?: Domain[];
  expandedDomain?: string | null;
  onDomainExpand?: (domainId: string) => void;
  highlightedDomains?: string[];
  isNFCUser?: boolean;
}

export function DomainGrid({
  domains: domainsProp = domains,
  expandedDomain: expandedDomainProp,
  onDomainExpand,
  highlightedDomains = [],
  isNFCUser = false
}: DomainGridProps) {
  const [expandedDomain, setExpandedDomain] = useState<string | null>(expandedDomainProp || null);

  const handleDomainExpand = useCallback((domainId: string) => {
    const newExpanded = expandedDomain === domainId ? null : domainId;
    setExpandedDomain(newExpanded);
    onDomainExpand?.(domainId);
  }, [expandedDomain, onDomainExpand]);

  return (
    <section className="py-32 bg-black" id="domains">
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
              Domain Expertise
            </h2>
            <p className="text-lg text-gray-400">
              Four interconnected domains that create comprehensive strategic value.
            </p>
          </div>

          {/* Domain Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {domainsProp.map((domain) => (
              <motion.div
                key={domain.id}
                variants={cardVariants}
              >
                <Card
                  variant="elevated"
                  padding="lg"
                  className={`cursor-pointer transition-all duration-300 ${
                    expandedDomain === domain.id ? 'border-yellow-500/40' : 'hover:border-yellow-500/20'
                  }`}
                  onClick={() => handleDomainExpand(domain.id)}
                  role="button"
                  aria-expanded={expandedDomain === domain.id}
                  tabIndex={0}
                >
                  {/* Domain Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{domain.icon}</div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">
                          {domain.title}
                        </h3>
                        <p className="text-sm text-gray-400">
                          {domain.description}
                        </p>
                      </div>
                    </div>
                    
                    <motion.div
                      animate={{ rotate: expandedDomain === domain.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <svg
                        className="w-5 h-5 text-yellow-500"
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

                  {/* Quick Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {domain.outcomes.slice(0, 3).map((outcome, index) => (
                      <div key={index} className="text-center">
                        <div className="text-lg font-bold text-yellow-500 mb-1">
                          {outcome.value}
                        </div>
                        <div className="text-xs text-gray-400">
                          {outcome.improvement}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {expandedDomain === domain.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-gray-800 pt-6 space-y-6 overflow-hidden"
                      >
                        {/* Recent Projects */}
                        <div>
                          <h4 className="text-sm font-semibold text-yellow-500 mb-3">
                            Recent Projects
                          </h4>
                          <div className="space-y-3">
                            {domain.projects.map((project, index) => (
                              <div key={index} className="bg-gray-900/50 rounded p-3">
                                <p className="font-medium text-white text-sm mb-2">
                                  {project.title}
                                </p>
                                <p className="text-xs text-gray-400 mb-2">
                                  {project.description}
                                </p>
                                <div className="flex flex-wrap gap-1">
                                  {project.metrics.map((metric, metricIndex) => (
                                    <span
                                      key={metricIndex}
                                      className="px-2 py-0.5 bg-yellow-500/10 text-yellow-500 text-xs rounded"
                                    >
                                      {metric}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Methodologies */}
                        <div>
                          <h4 className="text-sm font-semibold text-yellow-500 mb-3">
                            Core Methodologies
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {domain.methodologies.map((methodology, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                                <p className="text-xs text-gray-300">
                                  {methodology}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            variants={cardVariants}
            className="text-center pt-16"
          >
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              These domains don't operate in isolation — they compound. See how they've worked together in practice.
            </p>
            <Button 
              variant="primary" 
              size="lg"
              className="cursor-pointer"
              onClick={() => {
                const el = document.querySelector('#case-studies');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Case Studies
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
