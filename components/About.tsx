'use client';

import { motion } from 'framer-motion';

const SKILLS = [
  { label: 'Avid Media Composer', level: 95, note: '4+ years' },
  { label: 'Adobe Premiere Pro',  level: 85, note: '3+ years' },
  { label: 'Adobe After Effects', level: 80, note: '3+ years' },
  { label: 'DaVinci Resolve',     level: 70, note: '1+ years' },
  { label: 'Media Encoder',       level: 85, note: '3+ years' },
];

const TIMELINE = [
  {
    period:  'Jun 2024 – Sep 2024',
    role:    'Junior Technical Support Engineer',
    company: 'Molinare TV & Film Ltd',
    notes:   'Technical support across post-production infrastructure. User access management, software deployment, and client-facing communication across varying levels of technical knowledge.',
  },
  {
    period:  'Jan 2023 – Mar 2024',
    role:    'Senior Edit Assistant & Media Operator',
    company: 'Molinare TV & Film Ltd',
    notes:   'Archive replacement, pre-grade and conform to tight broadcast deadlines. Workflow development, team training, and first point of contact for technical queries.',
  },
  {
    period:  'Nov 2021 – Dec 2022',
    role:    'Edit Assistant & Media Operator',
    company: 'Molinare TV & Film Ltd',
    notes:   'Rushes ingest, ScriptSync, broadcast renders and playouts. Turnover creation — AS11, AAF, EDL. Front-line technical support across multiple offline suites.',
  },
  {
    period:  'Jun 2021 – Oct 2021',
    role:    'Media I/O Assistant',
    company: 'Molinare TV & Film Ltd',
    notes:   'Media organisation, transfer, and storage. Delivery across Aspera, Pix, Signiant and WeTransfer. Verified copies and conform pulls from EDLs.',
  },
  {
    period:  'Jul 2020 – Apr 2021',
    role:    'Production Runner',
    company: 'Game of Talents · Freemans Commercial · Celebrity Catchphrase',
    notes:   'Studio set-up, client services, and crew communication across a range of broadcast productions.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-20 max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* ── Left: bio + skills ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-ember uppercase mb-4" style={{ fontSize: '10px', letterSpacing: '0.3em' }}>About</p>
            <h2 className="font-display text-warm-white uppercase leading-none mb-8"
                style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 600, letterSpacing: '-0.01em' }}>
              The Editor
            </h2>
            <p className="text-warm-gray font-body leading-relaxed mb-5" style={{ fontSize: 'clamp(14px, 1.3vw, 16px)' }}>
              Five years building post-production experience from the ground up — starting as a runner and
              working through to Senior Edit Assistant, with independent editing credits across short films
              and festival screenings along the way.
            </p>
            <p className="text-warm-gray font-body leading-relaxed mb-10" style={{ fontSize: 'clamp(14px, 1.3vw, 16px)' }}>
              Comfortable in the offline suite and in the machine room. Equally at ease cutting a drama
              as managing the technical workflow around it — across Avid, Premiere, and DaVinci Resolve
              on scripted, factual, and independent work.
            </p>
            <a href="mailto:henrymcgreig@outlook.com"
               className="inline-flex items-center gap-2 font-mono text-ember hover:text-ember-light transition-colors duration-300 mb-12 group"
               style={{ fontSize: '12px', letterSpacing: '0.1em' }}>
              <span className="w-4 h-px bg-ember group-hover:w-8 transition-all duration-300" />
              henrymcgreig@outlook.com
            </a>
          </motion.div>

          {/* Skill bars */}
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="font-mono text-warm-gray uppercase mb-6" style={{ fontSize: '10px', letterSpacing: '0.25em' }}>Core Software</p>
            {SKILLS.map((skill, i) => (
              <div key={skill.label} className="mb-5">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-mono text-warm-white" style={{ fontSize: '11px' }}>{skill.label}</span>
                  <span className="font-mono text-warm-gray"  style={{ fontSize: '10px' }}>{skill.note}</span>
                </div>
                <div className="h-px bg-carbon-300/50 relative overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{ originX: 0, width: `${skill.level}%` }}
                    className="absolute inset-y-0 bg-ember"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: timeline ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="font-mono text-ember uppercase mb-4" style={{ fontSize: '10px', letterSpacing: '0.3em' }}>Experience</p>
            <h2 className="font-display text-warm-white uppercase leading-none mb-10"
                style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 600, letterSpacing: '-0.01em' }}>
              Timeline
            </h2>
          </motion.div>

          <div className="relative pl-6 border-l border-carbon-300/40">
            {TIMELINE.map((entry, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative mb-9 last:mb-0"
              >
                <div className="absolute -left-[29px] top-1 w-2 h-2 rounded-full bg-ember" aria-hidden="true" />
                <p className="font-mono text-ember mb-1" style={{ fontSize: '10px', letterSpacing: '0.15em' }}>{entry.period}</p>
                <h3 className="font-display text-warm-white uppercase leading-tight mb-1"
                    style={{ fontSize: 'clamp(13px, 1.3vw, 15px)', fontWeight: 500, letterSpacing: '0.05em' }}>
                  {entry.role}
                </h3>
                <p className="font-mono text-warm-gray mb-2" style={{ fontSize: '10px' }}>{entry.company}</p>
                <p className="font-body text-warm-gray leading-relaxed" style={{ fontSize: '13px' }}>{entry.notes}</p>
              </motion.div>
            ))}
          </div>

          {/* Education card — both qualifications */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10 p-6 border border-carbon-300/40 glass-card"
          >
            <p className="font-mono text-ember uppercase mb-5" style={{ fontSize: '10px', letterSpacing: '0.25em' }}>
              Education
            </p>
            <div className="space-y-5">
              <div>
                <p className="font-display text-warm-white uppercase leading-tight"
                   style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '0.05em' }}>
                  BA (Hons) Film &amp; Television Production
                </p>
                <p className="font-mono text-warm-gray mt-1" style={{ fontSize: '10px' }}>
                  Edge Hill University · Upper Second-Class Honours (2:1) · 2020
                </p>
              </div>
              <div className="h-px bg-carbon-300/30" />
              <div>
                <p className="font-display text-warm-white uppercase leading-tight"
                   style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '0.05em' }}>
                  UAL Level 3 Extended Diploma
                </p>
                <p className="font-mono text-warm-gray mt-1" style={{ fontSize: '10px' }}>
                  Creative Media Production &amp; Technology · North Kent College · 2017
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
