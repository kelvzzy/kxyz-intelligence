import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
  description: 'About KxyZ-Intelligence — Strategist, Infrastructure Architect, and Builder across Cloud, Cybersecurity, Real Estate, Fashion, and Contracting.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--navy)' }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="section-label mb-3">About</p>
        <h1 className="font-bold mb-6" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f0f6ff' }}>
          About <span className="text-gradient-gold">KxyZ-Intelligence</span>
        </h1>

        <div className="space-y-5 prose-article">
          <p>
            KxyZ-Intelligence is a multi-disciplinary strategic platform operating at the intersection of
            Cloud Infrastructure, Cybersecurity, Real Estate Development, Fashion & Brand Identity, and
            Contracting & Execution.
          </p>

          <h2>Who We Are</h2>
          <p>
            Founded and operated by Kelvin Uche, KxyZ-Intelligence represents a singular strategic identity
            built across five disciplines. Rather than treating these as separate careers, we engineer the
            intersection — each domain sharpening the others to create compounding strategic value.
          </p>

          <h2>What We Do</h2>
          <ul>
            <li><strong>Cloud Architecture & DevOps</strong> — Enterprise-grade infrastructure, multi-cloud migrations, zero-downtime deployments</li>
            <li><strong>Cybersecurity</strong> — Zero-trust architectures, compliance frameworks (SOC 2, ISO 27001), incident response</li>
            <li><strong>Real Estate Development</strong> — Smart buildings, IoT-integrated developments, sustainable mixed-use complexes</li>
            <li><strong>Fashion & Brand Identity</strong> — Creative direction, visual systems, brand strategy with commercial precision</li>
            <li><strong>Contracting & Execution</strong> — Project management, custom builds, site execution, quality control</li>
          </ul>

          <h2>Our Content</h2>
          <p>
            This platform publishes original articles, insights, and analysis across technology, strategy,
            real estate, and creative industries. All content is written from direct professional experience
            and is intended to provide genuine value to practitioners, investors, and decision-makers.
          </p>

          <h2>Contact</h2>
          <p>
            For strategic engagements, partnerships, or media inquiries, reach us at{' '}
            <a href="mailto:hello@kiyke.click">hello@kiyke.click</a> or visit our{' '}
            <Link href="/#contact">contact section</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
