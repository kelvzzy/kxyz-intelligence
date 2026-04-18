import { CaseStudy, DomainType } from '@/types';

export const caseStudies: CaseStudy[] = [
  {
    id: 'quantum-safe-infrastructure',
    title: 'Quantum-Safe Infrastructure Transformation',
    client: 'Fortune 100 Financial Institution',
    domain: ['cloud', 'security'],
    timeline: '18 months',
    problem: 'Legacy infrastructure vulnerable to quantum computing threats with $2B+ in daily transactions requiring future-proof security architecture.',
    strategy: 'Implemented post-quantum cryptographic standards while maintaining operational continuity through phased migration approach.',
    execution: [
      {
        phase: 'Assessment & Planning',
        description: 'Comprehensive security audit and quantum threat modeling',
        duration: '3 months',
        deliverables: ['Threat assessment report', 'Migration roadmap', 'Risk mitigation plan']
      },
      {
        phase: 'Pilot Implementation',
        description: 'Deployed quantum-safe protocols in isolated test environment',
        duration: '4 months',
        deliverables: ['Pilot infrastructure', 'Performance benchmarks', 'Security validation']
      },
      {
        phase: 'Production Migration',
        description: 'Phased rollout across all critical systems with zero downtime',
        duration: '8 months',
        deliverables: ['Full production deployment', 'Staff training', 'Monitoring systems']
      },
      {
        phase: 'Optimization & Handover',
        description: 'Performance tuning and knowledge transfer to internal teams',
        duration: '3 months',
        deliverables: ['Optimized systems', 'Documentation', 'Team certification']
      }
    ],
    outcome: 'Successfully future-proofed $2B+ daily transaction infrastructure against quantum threats while improving overall security posture and reducing operational costs.',
    metrics: [
      { category: 'Security', baseline: '85% threat coverage', result: '99.9% threat coverage', improvement: '17.5%', unit: 'percentage' },
      { category: 'Performance', baseline: '2.3s avg response', result: '1.8s avg response', improvement: '22%', unit: 'seconds' },
      { category: 'Cost', baseline: '$2.4M annual security spend', result: '$1.9M annual security spend', improvement: '21%', unit: 'dollars' },
      { category: 'Compliance', baseline: '3 compliance frameworks', result: '7 compliance frameworks', improvement: '133%', unit: 'frameworks' }
    ],
    testimonial: "Kamaji's strategic approach to quantum-safe infrastructure gave us confidence in our long-term security posture. The seamless migration with zero downtime was exceptional.",
    confidentialityLevel: 'limited'
  },
  {
    id: 'smart-city-development',
    title: 'Integrated Smart City Development',
    client: 'Metropolitan Government (50M+ Population)',
    domain: ['realestate', 'cloud', 'security'],
    timeline: '24 months',
    problem: 'Aging urban infrastructure struggling with population growth, requiring integrated smart city solutions for transportation, utilities, and citizen services.',
    strategy: 'Designed comprehensive IoT ecosystem with unified data platform, prioritizing citizen privacy and sustainable resource management.',
    execution: [
      {
        phase: 'Urban Analysis & Design',
        description: 'Comprehensive city infrastructure assessment and smart systems design',
        duration: '6 months',
        deliverables: ['Infrastructure audit', 'Smart city blueprint', 'Citizen engagement plan']
      },
      {
        phase: 'Core Infrastructure',
        description: 'Deployed foundational IoT network and data management systems',
        duration: '8 months',
        deliverables: ['IoT network', 'Data platform', 'Security framework']
      },
      {
        phase: 'Service Integration',
        description: 'Integrated transportation, utilities, and citizen services',
        duration: '7 months',
        deliverables: ['Integrated services', 'Citizen portal', 'Analytics dashboard']
      },
      {
        phase: 'Optimization & Expansion',
        description: 'Performance optimization and preparation for city-wide rollout',
        duration: '3 months',
        deliverables: ['Optimized systems', 'Expansion plan', 'Success metrics']
      }
    ],
    outcome: 'Transformed urban infrastructure serving 50M+ citizens with 40% improvement in service efficiency and 30% reduction in resource consumption.',
    metrics: [
      { category: 'Efficiency', baseline: '65% service efficiency', result: '91% service efficiency', improvement: '40%', unit: 'percentage' },
      { category: 'Resource Usage', baseline: '100% baseline consumption', result: '70% resource consumption', improvement: '30%', unit: 'percentage' },
      { category: 'Citizen Satisfaction', baseline: '72% satisfaction rate', result: '89% satisfaction rate', improvement: '24%', unit: 'percentage' },
      { category: 'Response Time', baseline: '4.2 hours avg response', result: '1.8 hours avg response', improvement: '57%', unit: 'hours' }
    ],
    testimonial: "The integrated approach to smart city development exceeded our expectations. Citizens are experiencing dramatically improved services while we're saving millions in operational costs.",
    confidentialityLevel: 'public'
  },
  {
    id: 'executive-lifestyle-optimization',
    title: 'C-Suite Lifestyle Optimization Program',
    client: 'Global Technology CEO',
    domain: ['lifestyle'],
    timeline: '12 months',
    problem: 'High-performing executive experiencing burnout and declining decision quality due to unsustainable lifestyle and work patterns.',
    strategy: 'Implemented comprehensive lifestyle architecture focusing on energy management, decision optimization, and sustainable high performance.',
    execution: [
      {
        phase: 'Lifestyle Audit',
        description: 'Comprehensive analysis of current lifestyle patterns and performance metrics',
        duration: '1 month',
        deliverables: ['Lifestyle assessment', 'Performance baseline', 'Optimization opportunities']
      },
      {
        phase: 'System Design',
        description: 'Custom lifestyle architecture with integrated wellness and productivity systems',
        duration: '2 months',
        deliverables: ['Lifestyle blueprint', 'Wellness protocols', 'Productivity systems']
      },
      {
        phase: 'Implementation',
        description: 'Gradual implementation of new lifestyle systems with continuous optimization',
        duration: '6 months',
        deliverables: ['Implemented systems', 'Progress tracking', 'Adjustment protocols']
      },
      {
        phase: 'Mastery & Sustainability',
        description: 'Fine-tuning for long-term sustainability and peak performance maintenance',
        duration: '3 months',
        deliverables: ['Optimized systems', 'Sustainability plan', 'Performance metrics']
      }
    ],
    outcome: 'Achieved 60% improvement in decision quality and 45% increase in energy levels while maintaining executive performance and reducing stress indicators.',
    metrics: [
      { category: 'Decision Quality', baseline: '72% decision accuracy', result: '92% decision accuracy', improvement: '28%', unit: 'percentage' },
      { category: 'Energy Levels', baseline: '5.2/10 energy rating', result: '8.1/10 energy rating', improvement: '56%', unit: 'rating' },
      { category: 'Stress Indicators', baseline: '8.1/10 stress level', result: '4.2/10 stress level', improvement: '48%', unit: 'rating' },
      { category: 'Work-Life Integration', baseline: '4.8/10 satisfaction', result: '8.7/10 satisfaction', improvement: '81%', unit: 'rating' }
    ],
    testimonial: "The lifestyle optimization program transformed not just my personal well-being, but my effectiveness as a leader. The ROI on executive performance is immeasurable.",
    confidentialityLevel: 'private'
  },
  {
    id: 'zero-trust-enterprise',
    title: 'Enterprise Zero-Trust Architecture',
    client: 'Global Manufacturing Corporation',
    domain: ['security', 'cloud'],
    timeline: '15 months',
    problem: 'Traditional perimeter-based security model inadequate for distributed workforce and increasing cyber threats targeting industrial systems.',
    strategy: 'Implemented comprehensive zero-trust architecture with identity-centric security model and continuous verification protocols.',
    execution: [
      {
        phase: 'Security Assessment',
        description: 'Comprehensive security audit and zero-trust readiness evaluation',
        duration: '2 months',
        deliverables: ['Security audit', 'Zero-trust roadmap', 'Risk assessment']
      },
      {
        phase: 'Identity Infrastructure',
        description: 'Deployed advanced identity and access management systems',
        duration: '4 months',
        deliverables: ['IAM platform', 'Multi-factor authentication', 'Identity governance']
      },
      {
        phase: 'Network Segmentation',
        description: 'Implemented micro-segmentation and network access controls',
        duration: '5 months',
        deliverables: ['Network segmentation', 'Access controls', 'Monitoring systems']
      },
      {
        phase: 'Application Security',
        description: 'Secured applications with zero-trust principles and continuous monitoring',
        duration: '4 months',
        deliverables: ['Application security', 'Continuous monitoring', 'Incident response']
      }
    ],
    outcome: 'Eliminated security breaches and reduced incident response time by 75% while enabling secure remote access for 15,000+ employees.',
    metrics: [
      { category: 'Security Incidents', baseline: '12 incidents/month', result: '0 incidents/month', improvement: '100%', unit: 'incidents' },
      { category: 'Response Time', baseline: '4.2 hours avg response', result: '1.1 hours avg response', improvement: '74%', unit: 'hours' },
      { category: 'Access Efficiency', baseline: '68% user satisfaction', result: '94% user satisfaction', improvement: '38%', unit: 'percentage' },
      { category: 'Compliance Score', baseline: '78% compliance rating', result: '98% compliance rating', improvement: '26%', unit: 'percentage' }
    ],
    confidentialityLevel: 'limited'
  },
  {
    id: 'sustainable-real-estate',
    title: 'Sustainable Mixed-Use Development',
    client: 'Real Estate Investment Trust',
    domain: ['realestate', 'lifestyle'],
    timeline: '36 months',
    problem: 'Traditional real estate development model not meeting ESG requirements and changing tenant expectations for sustainable, technology-integrated spaces.',
    strategy: 'Designed and developed sustainable mixed-use complex with integrated smart building technology and community-focused amenities.',
    execution: [
      {
        phase: 'Site Analysis & Design',
        description: 'Comprehensive site evaluation and sustainable development design',
        duration: '8 months',
        deliverables: ['Site analysis', 'Sustainable design', 'Community integration plan']
      },
      {
        phase: 'Infrastructure Development',
        description: 'Construction of sustainable infrastructure with smart building systems',
        duration: '18 months',
        deliverables: ['Sustainable construction', 'Smart systems', 'Energy infrastructure']
      },
      {
        phase: 'Technology Integration',
        description: 'Integration of IoT systems, energy management, and tenant experience platforms',
        duration: '6 months',
        deliverables: ['IoT integration', 'Energy systems', 'Tenant platforms']
      },
      {
        phase: 'Community Activation',
        description: 'Tenant onboarding and community programming launch',
        duration: '4 months',
        deliverables: ['Tenant onboarding', 'Community programs', 'Performance optimization']
      }
    ],
    outcome: 'Delivered LEED Platinum certified development with 95% occupancy rate and 25% premium rental rates while achieving carbon neutrality.',
    metrics: [
      { category: 'Occupancy Rate', baseline: '78% market average', result: '95% occupancy rate', improvement: '22%', unit: 'percentage' },
      { category: 'Rental Premium', baseline: '$45/sqft market rate', result: '$56/sqft achieved rate', improvement: '24%', unit: 'dollars' },
      { category: 'Energy Efficiency', baseline: '100% baseline consumption', result: '65% energy consumption', improvement: '35%', unit: 'percentage' },
      { category: 'Tenant Satisfaction', baseline: '71% market average', result: '92% satisfaction rate', improvement: '30%', unit: 'percentage' }
    ],
    testimonial: "This development sets a new standard for sustainable real estate. The integration of technology and community focus has exceeded all our investment projections.",
    confidentialityLevel: 'public'
  }
];