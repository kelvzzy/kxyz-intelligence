import { Domain } from '@/types';

export const domains: Domain[] = [
  {
    id: 'cloud',
    title: 'Cloud Architecture',
    description: 'Enterprise-grade cloud systems that scale with your vision and secure your digital future.',
    projects: [
      {
        title: 'Multi-Cloud Infrastructure Migration',
        description: 'Led complete infrastructure transformation for Fortune 500 company',
        metrics: ['99.99% uptime achieved', '40% cost reduction', '3x performance improvement'],
        technologies: ['AWS', 'Azure', 'Kubernetes', 'Terraform']
      },
      {
        title: 'Zero-Downtime Scaling Architecture',
        description: 'Designed auto-scaling systems handling 10M+ daily transactions',
        metrics: ['10M+ daily transactions', 'Zero downtime deployments', '50% faster response times'],
        technologies: ['Docker', 'Kubernetes', 'Redis', 'PostgreSQL']
      }
    ],
    outcomes: [
      { category: 'Performance', value: '300%', improvement: 'faster deployment cycles' },
      { category: 'Cost', value: '40%', improvement: 'infrastructure cost reduction' },
      { category: 'Reliability', value: '99.99%', improvement: 'uptime guarantee' }
    ],
    methodologies: [
      'Infrastructure as Code (IaC)',
      'DevOps & CI/CD Pipelines', 
      'Microservices Architecture',
      'Container Orchestration'
    ],
    icon: '☁️'
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    description: 'Zero-trust frameworks that protect what matters most while enabling business growth.',
    projects: [
      {
        title: 'Zero-Trust Security Implementation',
        description: 'Deployed comprehensive zero-trust architecture for government entity',
        metrics: ['100% threat detection rate', '0 security breaches', '60% faster incident response'],
        technologies: ['SIEM', 'IAM', 'Network Segmentation', 'Endpoint Protection']
      },
      {
        title: 'Compliance & Risk Management',
        description: 'Achieved SOC 2 Type II and ISO 27001 certification for fintech startup',
        metrics: ['SOC 2 Type II certified', 'ISO 27001 compliant', '90% risk reduction'],
        technologies: ['Compliance Frameworks', 'Risk Assessment', 'Security Auditing']
      }
    ],
    outcomes: [
      { category: 'Security', value: '100%', improvement: 'threat detection accuracy' },
      { category: 'Compliance', value: '0', improvement: 'security incidents post-implementation' },
      { category: 'Response', value: '60%', improvement: 'faster incident resolution' }
    ],
    methodologies: [
      'Zero-Trust Architecture',
      'Defense in Depth',
      'Continuous Security Monitoring',
      'Threat Intelligence Integration'
    ],
    icon: '🔒'
  },
  {
    id: 'realestate',
    title: 'Real Estate Development',
    description: 'Smart properties and strategic developments that appreciate in value and enhance communities.',
    projects: [
      {
        title: 'Smart City Development',
        description: 'Designed IoT-integrated residential complex with sustainable technologies',
        metrics: ['30% energy efficiency gain', '25% higher property values', '100% occupancy rate'],
        technologies: ['IoT Sensors', 'Smart Grid', 'Sustainable Materials', 'Energy Management']
      },
      {
        title: 'Mixed-Use Commercial Complex',
        description: 'Developed strategic commercial property with integrated lifestyle amenities',
        metrics: ['$50M portfolio value', '95% tenant retention', '20% annual ROI'],
        technologies: ['Property Management Systems', 'Smart Building Tech', 'Tenant Experience Platforms']
      }
    ],
    outcomes: [
      { category: 'ROI', value: '20%', improvement: 'annual return on investment' },
      { category: 'Efficiency', value: '30%', improvement: 'energy cost savings' },
      { category: 'Value', value: '25%', improvement: 'above market appreciation' }
    ],
    methodologies: [
      'Strategic Location Analysis',
      'Sustainable Development Practices',
      'Smart Building Integration',
      'Community-Centric Design'
    ],
    icon: '🏢'
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle Design',
    description: 'Curated experiences and brand ecosystems that resonate with target audiences and drive engagement.',
    projects: [
      {
        title: 'Luxury Brand Experience Platform',
        description: 'Created omnichannel lifestyle brand with premium customer journey',
        metrics: ['300% engagement increase', '85% customer satisfaction', '150% revenue growth'],
        technologies: ['Customer Journey Mapping', 'Brand Strategy', 'Experience Design', 'Digital Platforms']
      },
      {
        title: 'Executive Lifestyle Optimization',
        description: 'Designed comprehensive lifestyle systems for C-suite executives',
        metrics: ['40% productivity increase', '90% work-life balance improvement', '100% client retention'],
        technologies: ['Productivity Systems', 'Wellness Integration', 'Time Management', 'Personal Branding']
      }
    ],
    outcomes: [
      { category: 'Engagement', value: '300%', improvement: 'customer interaction increase' },
      { category: 'Satisfaction', value: '85%', improvement: 'customer satisfaction score' },
      { category: 'Growth', value: '150%', improvement: 'revenue increase' }
    ],
    methodologies: [
      'Human-Centered Design',
      'Brand Ecosystem Development',
      'Experience Journey Mapping',
      'Cultural Trend Analysis'
    ],
    icon: '✨'
  }
];