export type DomainType = 'cloud' | 'security' | 'realestate' | 'lifestyle';

export interface CTAButton {
  text: string;
  action: 'partner' | 'consult' | 'explore' | 'join';
  priority: 'primary' | 'secondary';
  analytics: string;
  href?: string;
}

export interface ImpactMetric {
  value: string;
  description: string;
  domain: DomainType;
}

export interface ProjectHighlight {
  title: string;
  description: string;
  metrics: string[];
  technologies: string[];
}

export interface Outcome {
  category: string;
  value: string;
  improvement?: string;
}

export interface Domain {
  id: string;
  title: string;
  description: string;
  projects: ProjectHighlight[];
  outcomes: Outcome[];
  methodologies: string[];
  icon: string;
}

export interface Partner {
  name: string;
  type: 'approved' | 'strategic' | 'collaborator';
  logo?: string;
  description: string;
}

export interface Initiative {
  title: string;
  description: string;
  timeline: string;
  status: 'planning' | 'active' | 'upcoming';
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  domain: DomainType[];
  timeline: string;
  problem: string;
  strategy: string;
  execution: ExecutionStep[];
  outcome: string;
  metrics: PerformanceMetric[];
  testimonial?: string;
  confidentialityLevel: 'public' | 'limited' | 'private';
}

export interface ExecutionStep {
  phase: string;
  description: string;
  duration: string;
  deliverables: string[];
}

export interface PerformanceMetric {
  category: string;
  baseline: string;
  result: string;
  improvement: string;
  unit: string;
}

export interface ContactInteraction {
  id: string;
  timestamp: Date;
  type: 'calendly' | 'whatsapp' | 'email' | 'linkedin' | 'investor';
  source: 'nfc' | 'qr' | 'direct' | 'referral';
  audienceType: 'investor' | 'ceo' | 'partner' | 'client' | 'general';
  data: {
    name?: string;
    company?: string;
    email?: string;
    message?: string;
    investmentFocus?: string[];
    ticketSize?: string;
  };
  status: 'new' | 'responded' | 'scheduled' | 'completed';
}

export interface AnalyticsEvent {
  id: string;
  timestamp: Date;
  event: string;
  properties: {
    page?: string;
    section?: string;
    action?: string;
    value?: number;
    source?: 'nfc' | 'qr' | 'direct' | 'referral';
    device?: string;
    location?: string;
    audienceType?: string;
  };
  sessionId: string;
  userId?: string;
}

export interface VCardData {
  name: string;
  title: string;
  organization: string;
  phone: string;
  email: string;
  website: string;
  linkedin: string;
}