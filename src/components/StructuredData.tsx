'use client';

export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Kamaji",
    "alternateName": "Kelvin Uchechukwu",
    "description": "Multi-domain Strategist and Movement Architect specializing in Cloud Architecture, Cybersecurity, Real Estate Development, and Lifestyle Design",
    "url": "https://kamaji.io",
    "image": "https://kamaji.io/kamaji-profile.jpg",
    "sameAs": [
      "https://linkedin.com/in/kamaji",
      "https://twitter.com/kamaji"
    ],
    "jobTitle": "Strategic Digital Identity Architect",
    "worksFor": {
      "@type": "Organization",
      "name": "Independent Strategic Consultant"
    },
    "knowsAbout": [
      "Cloud Architecture",
      "Cybersecurity",
      "Real Estate Development", 
      "Lifestyle Design",
      "Strategic Planning",
      "Digital Transformation",
      "Infrastructure Building"
    ],
    "hasOccupation": {
      "@type": "Occupation",
      "name": "Strategic Consultant",
      "description": "Designs systems that move industries through secure digital infrastructure and physical environments"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}