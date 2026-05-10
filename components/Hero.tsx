'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const TICKER_ITEMS = [
  'Editor', 'Sheffield DocFest', 'Avid Media Composer', 'Post Production',
  'Short Film', 'Offline Edit', 'UK', 'DaVinci Resolve', 'Premiere Pro',
  'Edit Assistant', 'Scripted & Factual', 'Conform & Pre-Grade',
];

const STAGGER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const ITEM = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });

  const bgY     = useTransform(scrollYProgress, [0, 1], ['0%',  '30%']);
  const textY   = useTransform(scrollYProgress, [0, 1], ['0%',  '18%']);
  const fadeOut = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={heroRef} id="top" className="relative min-h-screen flex flex-col overflow-hidden">

      {/* Background — post-production editing suite */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1800&q=70"
          alt=""
          className="w-full h-full object-cover scale-110"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-carbon/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-carbon/60 via-transparent to-carbon" />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon/80 via-transparent to-carbon/30" />
      </motion.div>

      {/* Side line */}
      <motion.div
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        style={{ originY: 0 }}
        className="absolute left-6 md:left-12 lg:left-20 top-24 bottom-40 w-px bg-gradient-to-b from-ember via-ember/30 to-transparent z-10"
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: fadeOut }}
        className="relative z-10 flex flex-col justify-center flex-1 px-10 md:px-16 lg:px-24 pt-32 pb-20"
      >
        <motion.div variants={STAGGER} initial="hidden" animate="show" className="max-w-screen-xl mx-auto w-full">

          <motion.p variants={ITEM} className="font-mono text-ember uppercase mb-6 flex items-center gap-3"
                    style={{ fontSize: '10px', letterSpacing: '0.35em' }}>
            <span className="w-8 h-px bg-ember inline-block" />
            Video Editor &amp; Edit Assistant — UK
          </motion.p>

          <motion.h1
            variants={ITEM}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display text-warm-white uppercase leading-none"
            style={{ fontSize: 'clamp(72px, 14vw, 180px)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 0.9 }}>
            HENRY
          </motion.h1>

          <div className="flex items-baseline gap-6 mb-8">
            <motion.div variants={ITEM} className="w-16 md:w-24 h-1 bg-ember flex-shrink-0" aria-hidden="true" />
            <motion.h1
              variants={ITEM}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-display uppercase leading-none"
                       style={{
                         fontSize: 'clamp(72px, 14vw, 180px)', fontWeight: 700,
                         letterSpacing: '-0.02em', lineHeight: 0.9,
                         background: 'linear-gradient(135deg, #F5F0EB 40%, #CC5500 100%)',
                         WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                       }}>
              McGREIG
            </motion.h1>
          </div>

          <motion.div variants={ITEM} className="flex flex-wrap gap-3 mb-10">
            {['Avid Media Composer', 'Adobe Premiere Pro', 'DaVinci Resolve'].map((tag) => (
              <span key={tag} className="px-3 py-1.5 border border-carbon-300/50 font-mono text-warm-gray"
                    style={{ fontSize: '10px', letterSpacing: '0.12em' }}>
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.p variants={ITEM} className="text-warm-gray font-body max-w-xl mb-12 leading-relaxed"
                    style={{ fontSize: 'clamp(14px, 1.4vw, 16px)' }}>
            Post-production editor and assistant with five years of hands-on experience.
            Credits include{' '}
            <span className="text-warm-white">Sheffield DocFest</span>{' '}
            and five IMDB-credited short films.
          </motion.p>

          <motion.div variants={ITEM} className="flex flex-wrap gap-4">
            <a href="#work" className="btn-ember">
              View The Reel
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="mailto:henrymcgreig@outlook.com" className="btn-ghost">Get In Touch</a>
          </motion.div>

        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fadeOut }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-mono text-warm-gray uppercase" style={{ fontSize: '9px', letterSpacing: '0.25em' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}>
          <div className="w-px h-8 bg-gradient-to-b from-ember to-transparent" />
        </motion.div>
      </motion.div>

      {/* Ticker */}
      <div className="relative z-10 border-t border-carbon-300/30 bg-carbon-50/50 backdrop-blur py-3 overflow-hidden" aria-hidden="true">
        <div className="flex gap-12 whitespace-nowrap" style={{ animation: 'ticker 30s linear infinite' }}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="font-mono text-warm-gray uppercase flex items-center gap-12"
                  style={{ fontSize: '9px', letterSpacing: '0.22em' }}>
              {item}<span className="text-ember">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
