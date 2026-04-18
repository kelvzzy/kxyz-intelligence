import { Partner, Initiative } from '@/types';

export const strategicPartners: Partner[] = [
  {
    name: "Global Cloud Infrastructure Alliance",
    type: "strategic",
    description: "Leading consortium of cloud providers and enterprise clients focused on next-generation infrastructure standards and security protocols.",
    logo: "/partners/cloud-alliance.svg"
  },
  {
    name: "Federal Cybersecurity Innovation Lab",
    type: "approved",
    description: "Government-backed initiative developing cutting-edge security frameworks for critical infrastructure protection.",
    logo: "/partners/fed-cyber-lab.svg"
  },
  {
    name: "Sustainable Smart Cities Consortium",
    type: "strategic",
    description: "International network of urban planners, architects, and technology leaders building the cities of tomorrow.",
    logo: "/partners/smart-cities.svg"
  },
  {
    name: "Executive Lifestyle Collective",
    type: "collaborator",
    description: "Exclusive network of C-suite executives and entrepreneurs focused on high-performance lifestyle optimization.",
    logo: "/partners/exec-collective.svg"
  },
  {
    name: "Quantum Security Research Institute",
    type: "approved",
    description: "Academic and industry partnership advancing quantum-resistant security technologies and protocols.",
    logo: "/partners/quantum-security.svg"
  },
  {
    name: "Green Real Estate Innovation Fund",
    type: "collaborator",
    description: "Investment fund and development network specializing in sustainable, technology-integrated real estate projects.",
    logo: "/partners/green-realestate.svg"
  }
];

export const upcomingInitiatives: Initiative[] = [
  {
    title: "Quantum-Safe Infrastructure Protocol",
    description: "Developing post-quantum cryptographic standards for enterprise cloud infrastructure, ensuring long-term security against quantum computing threats.",
    timeline: "Q2 2026 - Q4 2027",
    status: "planning"
  },
  {
    title: "Integrated Smart City Platform",
    description: "Creating unified IoT and data management systems for sustainable urban development, starting with pilot cities in North America and Europe.",
    timeline: "Q1 2026 - Q3 2028",
    status: "active"
  },
  {
    title: "Executive Resilience Network",
    description: "Building a global community of strategic leaders focused on sustainable growth, crisis management, and long-term value creation.",
    timeline: "Q3 2026 - Ongoing",
    status: "upcoming"
  },
  {
    title: "Zero-Trust Real Estate Ecosystem",
    description: "Blockchain-based property management and investment platform with integrated security, sustainability metrics, and community features.",
    timeline: "Q4 2026 - Q2 2028",
    status: "planning"
  },
  {
    title: "Strategic Leadership Academy",
    description: "Educational platform and certification program for next-generation strategic thinking, combining digital transformation with human-centered leadership.",
    timeline: "Q1 2027 - Ongoing",
    status: "upcoming"
  }
];

export const engagementPathways = [
  {
    title: "Strategic Partnership",
    description: "Long-term collaboration on major initiatives with shared resources and strategic alignment.",
    requirements: ["Minimum $10M annual revenue", "Strategic alignment assessment", "Executive sponsor commitment"],
    benefits: ["Priority access to new initiatives", "Co-development opportunities", "Executive network access"],
    process: "Application → Strategic Assessment → Partnership Agreement → Onboarding"
  },
  {
    title: "Approved Collaborator",
    description: "Project-based collaboration with vetted organizations and government entities.",
    requirements: ["Proven track record", "Security clearance (if applicable)", "Reference verification"],
    benefits: ["Project collaboration opportunities", "Knowledge sharing access", "Network introductions"],
    process: "Application → Verification → Project Matching → Collaboration Agreement"
  },
  {
    title: "Movement Member",
    description: "Individual membership for strategic leaders and innovators aligned with movement principles.",
    requirements: ["Leadership role", "Strategic thinking demonstration", "Community contribution commitment"],
    benefits: ["Exclusive events access", "Peer network", "Strategic insights", "Early initiative access"],
    process: "Application → Interview → Community Integration → Ongoing Engagement"
  }
];