'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleContact = () => {
    if (pathname === '/') {
      // Already on home — just scroll
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Navigate home then scroll
      router.push('/#contact');
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="nav-blur fixed top-0 left-0 right-0 z-50"
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-sm tracking-widest uppercase"
          style={{ color: '#f0b429' }}
        >
          KxyZ<span style={{ color: '#60a5fa' }}>-Intelligence</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          {[
            { label: 'Home',     href: '/',         onClick: undefined },
            { label: 'Articles', href: '/articles', onClick: undefined },
          ].map((l) => {
            const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs font-semibold uppercase tracking-widest transition-colors duration-200"
                style={{ color: active ? '#f0b429' : '#3d5a80' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#f0b429'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = active ? '#f0b429' : '#3d5a80'; }}
              >
                {l.label}
              </Link>
            );
          })}

          {/* Contact — scroll-aware */}
          <button
            onClick={handleContact}
            className="text-xs font-semibold uppercase tracking-widest transition-colors duration-200"
            style={{ color: '#3d5a80', background: 'none', border: 'none', padding: 0 }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#f0b429'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#3d5a80'; }}
          >
            Contact
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
