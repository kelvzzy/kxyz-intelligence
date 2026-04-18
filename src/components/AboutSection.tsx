'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const domains = [
  { icon: '☁️', label: 'Cloud & DevOps',    color: '#3b82f6' },
  { icon: '🔒', label: 'Cybersecurity',      color: '#06b6d4' },
  { icon: '🏢', label: 'Real Estate',        color: '#f0b429' },
  { icon: '✨', label: 'Fashion & Brand',    color: '#a78bfa' },
  { icon: '🔧', label: 'Contracting',        color: '#34d399' },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 relative overflow-hidden" style={{ background: 'var(--navy-2)' }}>
      <div className="absolute inset-0 grid-pattern-fine" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              className="relative rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(37,99,235,0.2)' }}
            >
              <Image
                src="/professional-sysadmin.jpg"
                alt="KxyZ-Intelligence"
                width={580}
                height={420}
                className="w-full object-cover"
                style={{ filter: 'brightness(0.88) contrast(1.08) saturate(1.1)' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.18) 0%, transparent 50%, rgba(240,180,41,0.08) 100%)' }}
              />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 -right-3 px-4 py-2 text-xs font-bold"
              style={{
                background: 'linear-gradient(135deg, #f0b429, #fbbf24)',
                color: '#050d1f',
                boxShadow: '0 6px 24px rgba(240,180,41,0.4)',
              }}
            >
              500M+ Secured
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div>
              <p className="section-label mb-3">About</p>
              <h2 className="font-bold leading-tight mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f0f6ff' }}>
                One Mind.<br />
                <span className="text-gradient-gold">Five Disciplines.</span>
              </h2>
              <p className="leading-relaxed" style={{ color: '#8ba3c7', fontSize: '0.95rem' }}>
                I operate at the intersection of cloud infrastructure, cybersecurity, real estate, fashion, and contracting.
                Not as separate careers — as a single compounding force. Technical precision meets creative vision.
                Strategy meets execution.
              </p>
            </div>

            {/* Domain pills */}
            <div className="flex flex-wrap gap-2">
              {domains.map((d) => (
                <span
                  key={d.label}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full"
                  style={{
                    background: `${d.color}12`,
                    border: `1px solid ${d.color}30`,
                    color: d.color,
                  }}
                >
                  <span>{d.icon}</span>
                  {d.label}
                </span>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { v: '15+',   l: 'Transformations' },
                { v: '98%',   l: 'Retention' },
                { v: '$50M+', l: 'RE Portfolio' },
              ].map((s) => (
                <div
                  key={s.v}
                  className="text-center py-3 rounded-lg"
                  style={{ background: 'rgba(37,99,235,0.07)', border: '1px solid rgba(37,99,235,0.12)' }}
                >
                  <div className="text-lg font-bold text-glow-gold" style={{ color: '#f0b429' }}>{s.v}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#3d5a80' }}>{s.l}</div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block px-7 py-3 font-bold text-sm tracking-wide uppercase transition-all duration-200 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #f0b429, #fbbf24)', color: '#050d1f' }}
            >
              Work With Me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
