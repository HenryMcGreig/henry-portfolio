'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import clsx from 'clsx';

const NAV_LINKS = [
  { label: 'Work',    href: '#work'    },
  { label: 'About',   href: '#about'   },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const { scrollYProgress }       = useScroll();

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => setScrolled(v > 0.02));
    return unsub;
  }, [scrollYProgress]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-ember z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
          scrolled ? 'bg-carbon/90 backdrop-blur-md border-b border-carbon-300/30 py-4' : 'bg-transparent py-6',
        )}
      >
        <nav className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
          <a href="#top" className="font-display uppercase text-warm-white hover:text-ember transition-colors duration-300"
             style={{ fontSize: '16px', letterSpacing: '0.15em', fontWeight: 500 }}>
            HM<span className="text-ember">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}
                   className="ember-line font-mono text-warm-gray hover:text-warm-white transition-colors duration-300 uppercase"
                   style={{ fontSize: '11px', letterSpacing: '0.18em' }}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="mailto:henrymcgreig@outlook.com" className="btn-ember py-2.5 px-5">
                Hire Me
              </a>
            </li>
          </ul>

          <button className="md:hidden flex flex-col gap-1.5 p-2"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-expanded={menuOpen} aria-label="Toggle menu">
            <motion.span animate={menuOpen ? { rotate: 45, y: 7 }  : { rotate: 0, y: 0 }}  className="w-6 h-0.5 bg-warm-white block origin-center" />
            <motion.span animate={menuOpen ? { opacity: 0 }         : { opacity: 1 }}        className="w-6 h-0.5 bg-warm-white block" />
            <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}  className="w-6 h-0.5 bg-warm-white block origin-center" />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={menuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: '100%' }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-30 bg-carbon/98 backdrop-blur flex flex-col items-center justify-center gap-8 md:hidden"
      >
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
             className="font-display uppercase text-warm-white hover:text-ember transition-colors duration-300"
             style={{ fontSize: '10vw', letterSpacing: '0.1em', fontWeight: 500 }}>
            {link.label}
          </a>
        ))}
        <a href="mailto:henrymcgreig@outlook.com" onClick={() => setMenuOpen(false)} className="btn-ember mt-4">
          Hire Me
        </a>
      </motion.div>
    </>
  );
}
