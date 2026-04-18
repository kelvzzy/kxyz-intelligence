'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui';
import { containerVariants, itemVariants } from '@/lib/animations';

// The unified identity — portfolio skills fused with strategic domains
const dimensions = [
  {
    number: '01',
    category: 'Technology & Cloud',
    headline: 'I Build Infrastructure That Doesn\'t Break',
    body: 'From zero-trust security architectures to multi-cloud migrations handling 10M+ daily transactions — I engineer systems that are resilient, scalable, and built to outlast the hype cycle.',
    tags: ['Cloud Architecture', 'Cybersecurity', 'DevOps', 'Zero-Trust', 'Data Analysis'],
    icon: '☁️',
    stat: { value: '500M+', label: 'Infrastructure Value Secured' },
  },
  {
    number: '02',
    category: 'Real Estate & Development',
    headline: 'I Design Spaces That Appreciate',
    body: 'Smart properties, IoT-integrated developments, and mixed-use complexes built with community-centric principles. Every project is engineered to outperform market benchmarks — not just meet them.',
    tags: ['Smart Buildings', 'IoT Integration', 'Sustainable Design', 'Project Execution', 'Custom Builds'],
    icon: '🏢',
    stat: { value: '$50M+', label: 'Real Estate Portfolio Optimised' },
  },
  {
    number: '03',
    category: 'Fashion & Creative Identity',
    headline: 'I Craft Aesthetics With Intention',
    body: 'Brand identity, visual systems, and creative direction that communicate precision before a word is spoken. Fashion isn\'t decoration — it\'s a strategic signal. I treat it that way.',
    tags: ['Creative Design', 'Brand Identity', 'Styling', 'Visual Systems', 'Cultural Positioning'],
    icon: '✨',
    stat: { value: '300%', label: 'Engagement Increase on Brand Projects' },
  },
  {
    number: '04',
    category: 'Contracting & Execution',
    headline: 'I Deliver. Not Just Plan.',
    body: 'Strategy without execution is fiction. I bring hands-on contracting discipline to every engagement — project management, repairs, custom builds, and finishes that hold up under scrutiny.',
    tags: ['Project Management', 'Repairs & Finishes', 'Custom Builds', 'Site Execution', 'Quality Control'],
    icon: '🔧',
    stat: { value: '98%', label: 'Client Retention Rate' },
  },
];

const metrics = [
  { value: '500M+', label: 'Infrastructure Value Secured' },
  { value: '15+',   label: 'Strategic Transformations Led' },
  { value: '98%',   label: 'Client Retention Rate' },
  { value: '$50M+', label: 'Real Estate Portfolio Optimised' },
];

export function StrategicIdentity() {
  return (
    <>
      {/* ── PHILOSOPHY BRIDGE ── */}
      <section id="identity" className="py-32 bg-black border-t border-gray-900">
        <Container size="xl" className="px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-20"
          >
            <motion.div variants={itemVariants} className="max-w-4xl mx-auto text-center space-y-6">
              <p className="text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase">
                The Identity
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Most professionals pick a lane.
                <span className="block text-yellow-500 mt-2">I engineered the intersection.</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto">
                Technology, real estate, fashion, and contracting aren't separate careers — they're four dimensions
                of a single strategic mind. Each one sharpens the others. Together, they create something
                no single-discipline professional can replicate.
              </p>
            </motion.div>

            {/* Metrics bar */}
            <motion.div variants={itemVariants}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-900 border border-gray-900">
                {metrics.map((m) => (
                  <div key={m.value} className="bg-black p-10 text-center">
                    <div className="text-4xl sm:text-5xl font-bold text-yellow-500 mb-3">{m.value}</div>
                    <div className="text-xs text-gray-500 leading-snug tracking-wide uppercase">{m.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ── FOUR DIMENSIONS ── */}
      <section id="work" className="bg-black border-t border-gray-900">
        <Container size="xl" className="px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.div variants={itemVariants} className="py-20 text-center space-y-3">
              <p className="text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase">
                Four Dimensions. One Identity.
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Where I Operate
              </h2>
            </motion.div>

            <div className="divide-y divide-gray-900">
              {dimensions.map((d, i) => (
                <motion.div
                  key={d.number}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="grid lg:grid-cols-12 gap-8 py-20 group"
                >
                  {/* Number + icon */}
                  <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-4">
                    <span className="text-6xl lg:text-7xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-500 leading-none select-none">
                      {d.number}
                    </span>
                    <span className="text-4xl">{d.icon}</span>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-7 space-y-5">
                    <p className="text-yellow-500 text-xs font-bold tracking-[0.25em] uppercase">
                      {d.category}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                      {d.headline}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-base">
                      {d.body}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {d.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs text-gray-400 border border-gray-800 rounded-sm tracking-wide hover:border-yellow-500/40 hover:text-yellow-500 transition-colors duration-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stat */}
                  <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-center lg:justify-start text-right">
                    <div className="border border-gray-800 p-6 group-hover:border-yellow-500/20 transition-colors duration-500">
                      <div className="text-3xl font-bold text-yellow-500 mb-1">{d.stat.value}</div>
                      <div className="text-xs text-gray-500 leading-snug">{d.stat.label}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ── PHILOSOPHY STATEMENT ── */}
      <section className="py-32 bg-black border-t border-gray-900">
        <Container size="xl" className="px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-6">
                <p className="text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase">
                  Who I Work With
                </p>
                <ul className="space-y-5">
                  {[
                    'Fortune 500 executives navigating digital transformation',
                    'Government entities requiring secure, compliant infrastructure',
                    'Real estate developers building smart, future-ready properties',
                    'Investors seeking strategic market positioning and ROI clarity',
                    'Brands that need creative direction with commercial precision',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-gray-300 text-sm leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <p className="text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase">
                  What I Deliver
                </p>
                <ul className="space-y-5">
                  {[
                    'Zero-trust security architectures that protect critical assets at scale',
                    'Cloud systems engineered to grow with your ambitions, not against them',
                    'Smart real estate developments that appreciate above market benchmarks',
                    'Brand and lifestyle systems that translate vision into measurable outcomes',
                    'Hands-on execution — not just strategy decks that gather dust',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-gray-300 text-sm leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Closing statement */}
            <motion.blockquote
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-20 border-l-2 border-yellow-500 pl-8"
            >
              <p className="text-xl sm:text-2xl text-white font-light leading-relaxed italic">
                "The boundaries between digital and physical infrastructure are dissolving.
                Strategic advantage belongs to those who understand how cloud systems, secure architecture,
                real estate, and human experience work together — not in silos, but as a single, compounding force."
              </p>
              <footer className="mt-4 text-sm text-yellow-500 font-semibold tracking-wide">
                — KxyZ-Intelligence
              </footer>
            </motion.blockquote>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
