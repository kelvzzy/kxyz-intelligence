export type UserRole = 'public' | 'client' | 'partner' | 'admin';
export type ConfidentialityLevel = 'public' | 'limited' | 'private';

export interface AccessContext {
  userRole: UserRole;
  isAuthenticated: boolean;
  hasNFCAccess?: boolean;
  partnerLevel?: 'strategic' | 'approved' | 'collaborator';
}

export class AccessControl {
  static canViewCaseStudy(
    confidentialityLevel: ConfidentialityLevel,
    context: AccessContext
  ): boolean {
    switch (confidentialityLevel) {
      case 'public':
        return true;
      
      case 'limited':
        return context.isAuthenticated || 
               context.hasNFCAccess || 
               context.userRole !== 'public';
      
      case 'private':
        return context.userRole === 'admin' || 
               context.userRole === 'partner' ||
               (context.userRole === 'client' && context.isAuthenticated);
      
      default:
        return false;
    }
  }

  static getVisibleContent(
    confidentialityLevel: ConfidentialityLevel,
    context: AccessContext
  ): {
    showFullDetails: boolean;
    showMetrics: boolean;
    showTestimonial: boolean;
    showClientName: boolean;
  } {
    const canView = this.canViewCaseStudy(confidentialityLevel, context);
    
    if (!canView) {
      return {
        showFullDetails: false,
        showMetrics: false,
        showTestimonial: false,
        showClientName: false
      };
    }

    switch (confidentialityLevel) {
      case 'public':
        return {
          showFullDetails: true,
          showMetrics: true,
          showTestimonial: true,
          showClientName: true
        };
      
      case 'limited':
        return {
          showFullDetails: !!(context?.isAuthenticated || context?.hasNFCAccess),
          showMetrics: true,
          showTestimonial: !!(context?.isAuthenticated || context?.hasNFCAccess),
          showClientName: false // Anonymized for limited access
        };
      
      case 'private':
        return {
          showFullDetails: context.userRole === 'admin' || context.userRole === 'partner',
          showMetrics: context.userRole !== 'public',
          showTestimonial: context.userRole === 'admin' || context.userRole === 'partner',
          showClientName: context.userRole === 'admin'
        };
      
      default:
        return {
          showFullDetails: false,
          showMetrics: false,
          showTestimonial: false,
          showClientName: false
        };
    }
  }

  static getAccessMessage(
    confidentialityLevel: ConfidentialityLevel,
    context: AccessContext
  ): string | null {
    if (this.canViewCaseStudy(confidentialityLevel, context)) {
      return null;
    }

    switch (confidentialityLevel) {
      case 'limited':
        return "This case study requires authentication or NFC access for full details.";
      
      case 'private':
        return "This case study is available to strategic partners and authenticated clients only.";
      
      default:
        return "Access restricted.";
    }
  }

  static anonymizeClientName(clientName: string): string {
    // Extract industry/type information while hiding specific identity
    const patterns = [
      { pattern: /Fortune \d+/i, replacement: 'Fortune 500' },
      { pattern: /Global .+ Corporation/i, replacement: 'Global Corporation' },
      { pattern: /Metropolitan Government/i, replacement: 'Metropolitan Government' },
      { pattern: /.+ CEO/i, replacement: 'Technology Executive' },
      { pattern: /.+ Investment Trust/i, replacement: 'Real Estate Investment Trust' }
    ];

    for (const { pattern, replacement } of patterns) {
      if (pattern.test(clientName)) {
        return replacement;
      }
    }

    // Fallback anonymization
    if (clientName.includes('Corporation') || clientName.includes('Company')) {
      return 'Enterprise Client';
    }
    if (clientName.includes('Government')) {
      return 'Government Entity';
    }
    if (clientName.includes('CEO') || clientName.includes('Executive')) {
      return 'Executive Client';
    }

    return 'Confidential Client';
  }
}