'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import { Project, SOFTWARE_COLORS } from '@/lib/projects';
import clsx from 'clsx';

interface VideoCardProps {
  project: Project;
  index: number;
  priority?: boolean;
}

const CATEGORY_BADGE: Record<string, string> = {
  'short-film':   'Short Film',
  'feature-film': 'Feature / Festival',
  'youtube':      'YouTube',
  'showreel':     'Showreel',
};

function formatRuntime(raw: string): string {
  const [min, sec] = raw.split(':');
  if (!sec) return `${min}m`;
  return `${min}m ${sec}s`;
}

export default function VideoCard({ project, index, priority = false }: VideoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [4, -4]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-4, 4]), { stiffness: 300, damping: 30 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left  - rect.width  / 2) / (rect.width  / 2));
    mouseY.set((e.clientY - rect.top   - rect.height / 2) / (rect.height / 2));
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  }

  return (
    /*
      Perspective wrapper is a plain div — keeps the 3D tilt working
      without creating a stacking context that swallows click events.
    */
    <div style={{ perspective: 1000 }}>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={{ duration: 0.5, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="group relative"
        role="article"
        aria-label={`${project.title} — ${CATEGORY_BADGE[project.category]}`}
      >
        {/* Card shell */}
        <div
          className={clsx(
            'relative overflow-hidden border transition-all duration-500',
            hovered
              ? 'border-ember/60 shadow-[0_0_40px_rgba(204,85,0,0.15)]'
              : 'border-carbon-300/60',
          )}
        >
          {/* Thumbnail — slightly wider than poster format so objectPosition actually works */}
          <div className="relative overflow-hidden aspect-[4/5] bg-carbon-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.thumbnail}
              alt={project.title}
              className={clsx(
                'w-full h-full object-cover transition-transform duration-700',
                hovered ? 'scale-110' : 'scale-100',
              )}
              style={{ objectPosition: project.thumbnailPosition ?? 'center' }}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
            />

            {/* Always-on base gradient so the footer title is always readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-carbon/10 to-transparent" />

            {/*
              Hover metadata overlay.
              Uses a solid near-black background rather than a gradient
              so text is always readable regardless of the thumbnail underneath.
              pointerEvents:none when hidden so nothing intercepts clicks on the badges above.
            */}
            <motion.div
              initial={false}
              animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : '100%' }}
              transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0 flex flex-col justify-end"
              style={{
                background: 'rgba(9, 9, 9, 0.93)',
                pointerEvents: hovered ? 'auto' : 'none',
                zIndex: 5,
              }}
            >
              {/* Inner padding container */}
              <div className="p-4 space-y-3">

                {/* Runtime + Role */}
                <div className="flex items-start gap-5">
                  <MetaItem icon="⏱" label="Runtime" value={formatRuntime(project.runtime)} />
                  <MetaItem icon="✂" label="Role"    value={project.role} />
                </div>

                {/* Production */}
                <MetaItem icon="🎬" label="Production" value={project.productionCompany} />

                {/* Software tags */}
                <div>
                  <p className="text-warm-gray font-mono uppercase mb-1.5"
                     style={{ fontSize: '9px', letterSpacing: '0.15em' }}>
                    Software
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.software.slice(0, 2).map((sw) => (
                      <span
                        key={sw}
                        className={clsx(
                          'px-2 py-0.5 text-[9px] font-mono border rounded-sm',
                          SOFTWARE_COLORS[sw] ?? 'border-carbon-400 text-warm-gray',
                        )}
                      >
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs — only shown when there's a link */}
                {(project.videoUrl || project.imdb) && (
                  <div className="flex items-center gap-2 pt-1">
                    {project.videoUrl && (
                      <a
                        href={project.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ember py-1.5 px-4"
                        style={{ fontSize: '9px', letterSpacing: '0.15em' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <PlayIcon /> Watch
                      </a>
                    )}
                    {project.imdb && (
                      <a
                        href={project.imdb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost py-1.5 px-4"
                        style={{ fontSize: '9px', letterSpacing: '0.15em' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        IMDb ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Category badge — top right */}
            <div className="absolute top-3 right-3 z-10">
              <span className="px-2.5 py-1 text-[9px] font-mono tracking-widest uppercase bg-carbon/80 border border-carbon-300/50 text-warm-gray">
                {CATEGORY_BADGE[project.category]}
              </span>
            </div>

            {/* Featured dot — top left */}
            {project.featured && (
              <div className="absolute top-3 left-3 z-10">
                <span className="w-2 h-2 rounded-full bg-ember block shadow-[0_0_8px_rgba(204,85,0,0.8)]" />
              </div>
            )}
          </div>

          {/* Card footer — no arrow, no implied clickability */}
          <div className="px-4 py-3 bg-carbon-50">
            <h3
              className="font-display text-warm-white uppercase tracking-wide leading-tight truncate transition-colors duration-300 group-hover:text-ember"
              style={{ fontSize: 'clamp(14px, 2vw, 17px)', fontWeight: 500, letterSpacing: '0.06em' }}
            >
              {project.title}
            </h3>
            <p className="text-warm-gray font-mono mt-0.5" style={{ fontSize: '10px', letterSpacing: '0.08em' }}>
              {project.year} · {project.role}
            </p>
          </div>

          {/* Bottom ember bar */}
          <motion.div
            initial={false}
            animate={{ scaleX: hovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ transformOrigin: 'left' }}
            className="h-0.5 bg-ember w-full"
          />
        </div>
      </motion.div>
    </div>
  );
}

function MetaItem({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-warm-gray font-mono uppercase" style={{ fontSize: '9px', letterSpacing: '0.12em' }}>
        {icon} {label}
      </p>
      <p className="text-warm-white font-body font-medium leading-snug truncate" style={{ fontSize: '12px' }}>
        {value}
      </p>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <polygon points="2,1 11,6 2,11" />
    </svg>
  );
}
