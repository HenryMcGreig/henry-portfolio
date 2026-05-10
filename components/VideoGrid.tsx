'use client';

import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import VideoCard from './VideoCard';
import { PROJECTS, CATEGORY_LABELS, type Category } from '@/lib/projects';
import clsx from 'clsx';

type Filter = 'all' | Category;

const FILTERS: Filter[] = ['all', 'showreel', 'short-film', 'feature-film', 'youtube'];

export default function VideoGrid() {
  const [active, setActive] = useState<Filter>('all');

  const filtered = active === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="work" className="py-24 px-6 md:px-12 lg:px-20 max-w-screen-xl mx-auto" aria-label="Portfolio">
      {/* Header row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-ember uppercase mb-3" style={{ fontSize: '10px', letterSpacing: '0.3em' }}>
            Selected Works
          </p>
          <h2 className="font-display text-warm-white uppercase leading-none"
              style={{ fontSize: 'clamp(38px, 6vw, 72px)', fontWeight: 600, letterSpacing: '-0.01em' }}>
            The Reel
          </h2>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by category"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={clsx('filter-btn', active === f && 'active')}
              aria-pressed={active === f}
            >
              {CATEGORY_LABELS[f]}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Count divider */}
      <div className="flex items-center gap-4 mb-12">
        <div className="h-px flex-1 bg-carbon-300/40" />
        <span className="font-mono text-carbon-400" style={{ fontSize: '9px', letterSpacing: '0.2em' }}>
          {filtered.length} {filtered.length === 1 ? 'PROJECT' : 'PROJECTS'}
        </span>
        <div className="h-px flex-1 bg-carbon-300/40" />
      </div>

      {/* Grid */}
      <LayoutGroup>
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <VideoCard project={project} index={i} priority={i < 3} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      {/* Empty state */}
      <AnimatePresence>
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <p className="font-mono text-warm-gray text-sm tracking-widest uppercase">
              No projects in this category yet.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
