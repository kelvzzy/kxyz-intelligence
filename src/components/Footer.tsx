'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const socials = [
  { label: 'Twitter / X', href: 'https://x.com/kelvzzy',         icon: '𝕏' },
  { label: 'LinkedIn',    href: 'https://linkedin.com/in/kelvzzy', icon: 'in' },
  { label: 'GitHub',      href: 'https://github.com/kelvzzy',      icon: '⌥' },
  { label: 'Instagram',   href: 'https://instagram.com/kelvzzy',   icon: '◎' },
];

const links = [
  { label: 'About',            href: '/about' },
  { label: 'Articles',         href: '/articles' },
  { label: 'Privacy Policy',   href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
];

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'var(--navy)', borderTop: '1px solid rgba(37,99,235,0.1)' }}
    >
      <div className="absolute inset-0 grid-pattern-fine opacity-40" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-8">

          {/* Brand */}
          <div className="space-y-2">
            <h3 className="animated-name" style={{ fontSize: '1.4rem' }}>KxyZ-Intelligence</h3>
            <p className="text-xs" style={{ color: '#3d5a80' }}>
              Strategist · Architect · Builder · kiyke.click
            </p>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#22c55e' }} />
              <span className="text-xs tracking-widest uppercase" style={{ color: '#3d5a80' }}>
                Available for Engagements
              </span>
            </div>
          </div>

          {/* Links + socials */}
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-xs transition-colors duration-200"
                  style={{ color: '#3d5a80' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#f0b429'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#3d5a80'; }}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="flex gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-8 h-8 flex items-center justify-center text-xs font-bold transition-all duration-200"
                  style={{
                    background: 'rgba(37,99,235,0.07)',
                    border: '1px solid rgba(37,99,235,0.15)',
                    color: '#3d5a80',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = '#f0b429';
                    (e.currentTarget as HTMLElement).style.color = '#f0b429';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,99,235,0.15)';
                    (e.currentTarget as HTMLElement).style.color = '#3d5a80';
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
          style={{ borderTop: '1px solid rgba(37,99,235,0.08)', color: '#3d5a80' }}
        >
          <p>© 2025 KxyZ-Intelligence. All rights reserved.</p>
          <p>Built with precision. Deployed with purpose.</p>
        </div>
      </div>
    </footer>
  );
}
