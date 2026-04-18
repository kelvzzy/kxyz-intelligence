'use client';

import { motion } from 'framer-motion';
import { useCallback, useEffect, useRef } from 'react';
import { trackEvent } from '@/lib/analytics';

interface HeroSectionProps {
  isNFCUser?: boolean;
}

// Animated particle canvas — replaces Vanta.js
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: {
      x: number; y: number; vx: number; vy: number;
      r: number; alpha: number; color: string;
    }[] = [];

    const colors = ['#f0b429', '#2563eb', '#06b6d4', '#3b82f6', '#fbbf24'];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Spawn particles
    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(37,99,235,${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}

// Sparkle dots around the name
function Sparkles() {
  const positions = [
    { top: '8%',  left: '18%',  delay: '0s',    color: 'sparkle-gold' },
    { top: '15%', right: '25%', delay: '0.6s',  color: 'sparkle-cyan' },
    { top: '75%', left: '12%',  delay: '1.1s',  color: 'sparkle-blue' },
    { top: '80%', right: '18%', delay: '1.7s',  color: 'sparkle-gold' },
    { top: '45%', left: '5%',   delay: '0.3s',  color: 'sparkle-cyan' },
    { top: '5%',  left: '55%',  delay: '0.9s',  color: 'sparkle-blue' },
    { top: '60%', right: '8%',  delay: '1.4s',  color: 'sparkle-gold' },
    { top: '30%', left: '92%',  delay: '0.5s',  color: 'sparkle-cyan' },
  ];

  return (
    <>
      {positions.map((s, i) => (
        <span
          key={i}
          className={`sparkle ${s.color}`}
          style={{ top: s.top, left: s.left, right: s.right, animationDelay: s.delay }}
        />
      ))}
    </>
  );
}

export function HeroSection({ isNFCUser = false }: HeroSectionProps) {
  const scrollTo = useCallback(async (target: string, label: string) => {
    await trackEvent('hero_cta_click', { action: label, isNFCUser });
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  }, [isNFCUser]);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden aurora-bg"
      aria-label="Hero"
    >
      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-50" style={{ zIndex: 2 }} />

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 90% 70% at 50% 50%, transparent 25%, #080c18 100%)',
          zIndex: 3,
        }}
      />

      {/* NFC badge */}
      {isNFCUser && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-6 right-6 border px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase"
          style={{
            zIndex: 20,
            borderColor: 'rgba(240,180,41,0.4)',
            color: '#fbbf24',
            background: 'rgba(240,180,41,0.06)',
            backdropFilter: 'blur(8px)',
          }}
        >
          ✓ Exclusive Access
        </motion.div>
      )}

      {/* Main content */}
      <div className="relative w-full max-w-6xl mx-auto px-6 text-center" style={{ zIndex: 10 }}>

        {/* Name tag line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <span className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, #f0b429)' }} />
          <span className="text-xs font-bold tracking-[0.35em] uppercase" style={{ color: '#f0b429' }}>
            KxyZ-Intelligence
          </span>
          <span className="h-px w-16" style={{ background: 'linear-gradient(90deg, #f0b429, transparent)' }} />
        </motion.div>

        {/* Animated name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative inline-block floating mb-4"
        >
          <Sparkles />
          <h1
            className="animated-name"
            style={{ fontSize: 'clamp(3rem, 11vw, 7.5rem)', letterSpacing: '-0.02em' }}
          >
            Kelvin Uche
          </h1>
        </motion.div>

        {/* Staggered tagline words */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mb-6">
          {['Strategist.', 'Architect.', 'Builder.'].map((word, i) => (
            <div key={word} className="overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="block font-bold tracking-tight"
                style={{
                  fontSize: 'clamp(1.6rem, 4vw, 3rem)',
                  color: i === 1 ? '#f0b429' : '#f8fafc',
                  textShadow: i === 1 ? '0 0 30px rgba(240,180,41,0.4)' : 'none',
                }}
              >
                {word}
              </motion.span>
            </div>
          ))}
        </div>

        {/* Sub-descriptor */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-4"
          style={{ color: '#94a3b8' }}
        >
          Building innovation at the intersection of{' '}
          <span className="text-gradient-blue">Tech</span>,{' '}
          <span style={{ color: '#f0b429' }}>Fashion</span> &{' '}
          <span className="text-gradient-multi">Craft</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="text-sm max-w-xl mx-auto mb-12"
          style={{ color: '#475569' }}
        >
          Cloud infrastructure · Cybersecurity · Real estate · Fashion · Contracting
          <br />
          <span style={{ color: '#93c5fd' }}>One identity. Infinite precision.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => scrollTo('#work', 'explore_work')}
            className="px-8 py-3.5 font-bold text-sm tracking-[0.15em] uppercase transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{ background: 'linear-gradient(135deg, #f0b429, #fbbf24)', color: '#080c18' }}
          >
            Explore My Work
          </button>
          <button
            onClick={() => scrollTo('#contact', 'hire_me')}
            className="px-8 py-3.5 font-semibold text-sm tracking-[0.15em] uppercase transition-all duration-200 hover:scale-105"
            style={{ border: '1px solid rgba(37,99,235,0.4)', color: '#60a5fa' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#f0b429'; (e.currentTarget as HTMLElement).style.color = '#f0b429'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,99,235,0.4)'; (e.currentTarget as HTMLElement).style.color = '#60a5fa'; }}
          >
            Hire Me
          </button>
          <a
            href="/articles"
            className="px-8 py-3.5 font-semibold text-sm tracking-[0.15em] uppercase text-center transition-all duration-200 hover:scale-105"
            style={{ border: '1px solid rgba(37,99,235,0.3)', color: '#60a5fa' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#f0b429'; (e.currentTarget as HTMLElement).style.color = '#f0b429'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,99,235,0.3)'; (e.currentTarget as HTMLElement).style.color = '#60a5fa'; }}
          >
            Read Articles
          </a>
        </motion.div>

        {/* Live indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex items-center justify-center gap-2 mt-14"
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22c55e' }} />
          <span className="text-xs tracking-widest uppercase" style={{ color: '#475569' }}>
            Available for Strategic Engagements
          </span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        style={{ zIndex: 10 }}
        onClick={() => scrollTo('#about', 'scroll')}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
          style={{ color: '#475569' }}
        >
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
