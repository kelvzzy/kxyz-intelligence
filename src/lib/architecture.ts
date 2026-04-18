// Scalable Architecture Framework for Strategic Digital Identity Platform

// Module Registry System
export interface ModuleConfig {
  id: string;
  name: string;
  version: string;
  dependencies: string[];
  routes: RouteConfig[];
  components: ComponentConfig[];
  permissions: PermissionConfig[];
  enabled: boolean;
}

export interface RouteConfig {
  path: string;
  component: string;
  permissions: string[];
  layout?: string;
}

export interface ComponentConfig {
  name: string;
  lazy: boolean;
  props?: Record<string, any>;
}

export interface PermissionConfig {
  role: string;
  actions: string[];
  resources: string[];
}

// Core Modules Registry
export const CORE_MODULES: Record<string, ModuleConfig> = {
  // Strategic Identity Core
  'strategic-identity': {
    id: 'strategic-identity',
    name: 'Strategic Identity Core',
    version: '1.0.0',
    dependencies: [],
    routes: [
      { path: '/', component: 'HomePage', permissions: ['public'] },
      { path: '/enter', component: 'EnterPage', permissions: ['public'] },
    ],
    components: [
      { name: 'HeroSection', lazy: false },
      { name: 'StrategicIdentity', lazy: false },
      { name: 'DomainGrid', lazy: false },
      { name: 'CaseStudies', lazy: true },
      { name: 'MovementLayer', lazy: true },
    ],
    permissions: [
      { role: 'public', actions: ['view'], resources: ['homepage', 'case-studies'] },
    ],
    enabled: true,
  },

  // Analytics & Tracking
  'analytics': {
    id: 'analytics',
    name: 'Analytics & Tracking',
    version: '1.0.0',
    dependencies: ['strategic-identity'],
    routes: [
      { path: '/analytics', component: 'AnalyticsDashboard', permissions: ['admin', 'partner'] },
    ],
    components: [
      { name: 'AnalyticsDashboard', lazy: true },
      { name: 'PerformanceMonitor', lazy: false },
    ],
    permissions: [
      { role: 'admin', actions: ['view', 'export'], resources: ['analytics'] },
      { role: 'partner', actions: ['view'], resources: ['analytics'] },
    ],
    enabled: true,
  },

  // Contact & Communication
  'contact': {
    id: 'contact',
    name: 'Contact & Communication',
    version: '1.0.0',
    dependencies: ['strategic-identity', 'analytics'],
    routes: [
      { path: '/contact', component: 'ContactSystem', permissions: ['public'] },
      { path: '/investor-inquiry', component: 'InvestorInquiry', permissions: ['investor', 'partner'] },
    ],
    components: [
      { name: 'ContactSystem', lazy: true },
      { name: 'InvestorInquiry', lazy: true },
    ],
    permissions: [
      { role: 'public', actions: ['contact'], resources: ['general-inquiry'] },
      { role: 'investor', actions: ['contact', 'inquiry'], resources: ['investment-inquiry'] },
    ],
    enabled: true,
  },
};

// Future Expansion Modules (Planned)
export const EXPANSION_MODULES: Record<string, ModuleConfig> = {
  // Membership System
  'membership': {
    id: 'membership',
    name: 'Membership System',
    version: '1.0.0',
    dependencies: ['strategic-identity', 'analytics', 'contact'],
    routes: [
      { path: '/membership', component: 'MembershipPortal', permissions: ['member', 'premium'] },
      { path: '/membership/onboarding', component: 'MembershipOnboarding', permissions: ['public'] },
      { path: '/membership/dashboard', component: 'MemberDashboard', permissions: ['member'] },
    ],
    components: [
      { name: 'MembershipPortal', lazy: true },
      { name: 'MembershipTiers', lazy: true },
      { name: 'MemberDashboard', lazy: true },
      { name: 'MembershipOnboarding', lazy: true },
    ],
    permissions: [
      { role: 'member', actions: ['view', 'update'], resources: ['profile', 'content'] },
      { role: 'premium', actions: ['view', 'update', 'exclusive'], resources: ['profile', 'content', 'premium-content'] },
    ],
    enabled: false,
  },

  // Movement Media
  'movement-media': {
    id: 'movement-media',
    name: 'Movement Media Episodes',
    version: '1.0.0',
    dependencies: ['strategic-identity', 'membership'],
    routes: [
      { path: '/movement/episodes', component: 'EpisodeLibrary', permissions: ['member', 'premium'] },
      { path: '/movement/episodes/:id', component: 'EpisodePlayer', permissions: ['member', 'premium'] },
      { path: '/movement/live', component: 'LiveStream', permissions: ['premium'] },
    ],
    components: [
      { name: 'EpisodeLibrary', lazy: true },
      { name: 'EpisodePlayer', lazy: true },
      { name: 'LiveStream', lazy: true },
      { name: 'MediaUploader', lazy: true },
    ],
    permissions: [
      { role: 'member', actions: ['view'], resources: ['episodes', 'basic-content'] },
      { role: 'premium', actions: ['view', 'download'], resources: ['episodes', 'premium-content', 'live-streams'] },
    ],
    enabled: false,
  },

  // Investor Dashboard
  'investor-dashboard': {
    id: 'investor-dashboard',
    name: 'Investor Dashboard',
    version: '1.0.0',
    dependencies: ['strategic-identity', 'analytics', 'contact'],
    routes: [
      { path: '/investor', component: 'InvestorDashboard', permissions: ['investor', 'admin'] },
      { path: '/investor/opportunities', component: 'InvestmentOpportunities', permissions: ['investor'] },
      { path: '/investor/portfolio', component: 'InvestorPortfolio', permissions: ['investor'] },
      { path: '/investor/reports', component: 'InvestorReports', permissions: ['investor'] },
    ],
    components: [
      { name: 'InvestorDashboard', lazy: true },
      { name: 'InvestmentOpportunities', lazy: true },
      { name: 'InvestorPortfolio', lazy: true },
      { name: 'InvestorReports', lazy: true },
      { name: 'ROICalculator', lazy: true },
    ],
    permissions: [
      { role: 'investor', actions: ['view', 'invest', 'track'], resources: ['opportunities', 'portfolio', 'reports'] },
      { role: 'admin', actions: ['view', 'manage', 'create'], resources: ['opportunities', 'investor-data'] },
    ],
    enabled: false,
  },

  // Project Investment Portal
  'investment-portal': {
    id: 'investment-portal',
    name: 'Project Investment Portal',
    version: '1.0.0',
    dependencies: ['strategic-identity', 'investor-dashboard', 'analytics'],
    routes: [
      { path: '/projects', component: 'ProjectPortal', permissions: ['investor', 'partner'] },
      { path: '/projects/:id', component: 'ProjectDetails', permissions: ['investor', 'partner'] },
      { path: '/projects/:id/invest', component: 'InvestmentFlow', permissions: ['investor'] },
      { path: '/projects/manage', component: 'ProjectManagement', permissions: ['admin', 'partner'] },
    ],
    components: [
      { name: 'ProjectPortal', lazy: true },
      { name: 'ProjectDetails', lazy: true },
      { name: 'InvestmentFlow', lazy: true },
      { name: 'ProjectManagement', lazy: true },
      { name: 'DueDiligence', lazy: true },
    ],
    permissions: [
      { role: 'investor', actions: ['view', 'invest'], resources: ['projects', 'investment-flow'] },
      { role: 'partner', actions: ['view', 'create', 'manage'], resources: ['projects', 'project-data'] },
      { role: 'admin', actions: ['view', 'create', 'manage', 'approve'], resources: ['projects', 'investments'] },
    ],
    enabled: false,
  },

  // Digital Products
  'digital-products': {
    id: 'digital-products',
    name: 'Digital Products & Courses',
    version: '1.0.0',
    dependencies: ['strategic-identity', 'membership'],
    routes: [
      { path: '/products', component: 'ProductCatalog', permissions: ['public'] },
      { path: '/products/:id', component: 'ProductDetails', permissions: ['public'] },
      { path: '/courses', component: 'CourseLibrary', permissions: ['member', 'premium'] },
      { path: '/courses/:id', component: 'CoursePlayer', permissions: ['member', 'premium'] },
    ],
    components: [
      { name: 'ProductCatalog', lazy: true },
      { name: 'ProductDetails', lazy: true },
      { name: 'CourseLibrary', lazy: true },
      { name: 'CoursePlayer', lazy: true },
      { name: 'ProductUploader', lazy: true },
    ],
    permissions: [
      { role: 'public', actions: ['view'], resources: ['products'] },
      { role: 'member', actions: ['view', 'purchase'], resources: ['products', 'courses'] },
      { role: 'premium', actions: ['view', 'purchase', 'download'], resources: ['products', 'courses', 'premium-products'] },
    ],
    enabled: false,
  },
};

// Module Manager
export class ModuleManager {
  private static instance: ModuleManager;
  private modules: Map<string, ModuleConfig> = new Map();
  private loadedComponents: Map<string, React.ComponentType> = new Map();

  private constructor() {
    // Initialize with core modules
    Object.values(CORE_MODULES).forEach(module => {
      this.modules.set(module.id, module);
    });
  }

  static getInstance(): ModuleManager {
    if (!ModuleManager.instance) {
      ModuleManager.instance = new ModuleManager();
    }
    return ModuleManager.instance;
  }

  // Module Management
  registerModule(module: ModuleConfig): boolean {
    try {
      // Check dependencies
      const missingDeps = module.dependencies.filter(dep => !this.modules.has(dep));
      if (missingDeps.length > 0) {
        console.warn(`Module ${module.id} has missing dependencies: ${missingDeps.join(', ')}`);
        return false;
      }

      this.modules.set(module.id, module);
      console.log(`Module ${module.id} registered successfully`);
      return true;
    } catch (error) {
      console.error(`Failed to register module ${module.id}:`, error);
      return false;
    }
  }

  enableModule(moduleId: string): boolean {
    const module = this.modules.get(moduleId);
    if (!module) {
      console.error(`Module ${moduleId} not found`);
      return false;
    }

    module.enabled = true;
    console.log(`Module ${moduleId} enabled`);
    return true;
  }

  disableModule(moduleId: string): boolean {
    const module = this.modules.get(moduleId);
    if (!module) {
      console.error(`Module ${moduleId} not found`);
      return false;
    }

    module.enabled = false;
    console.log(`Module ${moduleId} disabled`);
    return true;
  }

  // Route Management
  getAvailableRoutes(userRole: string = 'public'): RouteConfig[] {
    const routes: RouteConfig[] = [];
    
    this.modules.forEach(module => {
      if (module.enabled) {
        module.routes.forEach(route => {
          if (route.permissions.includes(userRole) || route.permissions.includes('public')) {
            routes.push(route);
          }
        });
      }
    });

    return routes;
  }

  // Component Management
  async loadComponent(componentName: string): Promise<React.ComponentType | null> {
    if (this.loadedComponents.has(componentName)) {
      return this.loadedComponents.get(componentName)!;
    }

    try {
      // Dynamic import based on component name
      const componentModule = await import(`@/components/${componentName}`);
      const Component = componentModule[componentName] || componentModule.default;
      
      if (Component) {
        this.loadedComponents.set(componentName, Component);
        return Component;
      }
    } catch (error) {
      console.error(`Failed to load component ${componentName}:`, error);
    }

    return null;
  }

  // Permission Management
  hasPermission(userRole: string, action: string, resource: string): boolean {
    for (const module of this.modules.values()) {
      if (module.enabled) {
        const permission = module.permissions.find(p => p.role === userRole);
        if (permission && permission.actions.includes(action) && permission.resources.includes(resource)) {
          return true;
        }
      }
    }
    return false;
  }

  // Module Information
  getModuleInfo(moduleId: string): ModuleConfig | null {
    return this.modules.get(moduleId) || null;
  }

  getEnabledModules(): ModuleConfig[] {
    return Array.from(this.modules.values()).filter(module => module.enabled);
  }

  getAllModules(): ModuleConfig[] {
    return Array.from(this.modules.values());
  }

  // Future Expansion Planning
  planExpansion(targetModules: string[]): {
    canEnable: string[];
    missingDependencies: Record<string, string[]>;
    recommendedOrder: string[];
  } {
    const canEnable: string[] = [];
    const missingDependencies: Record<string, string[]> = {};
    const recommendedOrder: string[] = [];

    // Check each target module
    targetModules.forEach(moduleId => {
      const module = EXPANSION_MODULES[moduleId];
      if (!module) return;

      const missingDeps = module.dependencies.filter(dep => 
        !this.modules.has(dep) || !this.modules.get(dep)?.enabled
      );

      if (missingDeps.length === 0) {
        canEnable.push(moduleId);
      } else {
        missingDependencies[moduleId] = missingDeps;
      }
    });

    // Create recommended activation order based on dependencies
    const sortedModules = [...targetModules].sort((a, b) => {
      const moduleA = EXPANSION_MODULES[a];
      const moduleB = EXPANSION_MODULES[b];
      return (moduleA?.dependencies.length || 0) - (moduleB?.dependencies.length || 0);
    });

    recommendedOrder.push(...sortedModules);

    return { canEnable, missingDependencies, recommendedOrder };
  }
}

// Singleton instance
export const moduleManager = ModuleManager.getInstance();

// Utility functions
export const isModuleEnabled = (moduleId: string): boolean => {
  const module = moduleManager.getModuleInfo(moduleId);
  return module?.enabled || false;
};

export const canAccessResource = (userRole: string, action: string, resource: string): boolean => {
  return moduleManager.hasPermission(userRole, action, resource);
};

export const getModuleRoutes = (userRole: string = 'public'): RouteConfig[] => {
  return moduleManager.getAvailableRoutes(userRole);
};