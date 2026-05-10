'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-20 border-t border-carbon-300/30">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-ember uppercase mb-4" style={{ fontSize: '10px', letterSpacing: '0.3em' }}>
              Let's Work Together
            </p>
            <h2 className="font-display text-warm-white uppercase leading-none"
                style={{ fontSize: 'clamp(42px, 7vw, 96px)', fontWeight: 700, letterSpacing: '-0.01em' }}>
              GET IN<br /><span className="text-ember">TOUCH</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-8"
          >
            <ContactItem label="Email"    value="henrymcgreig@outlook.com" href="mailto:henrymcgreig@outlook.com" />
            <ContactItem label="Phone"    value="07946 388577"             href="tel:07946388577" />
            <ContactItem label="Based"    value="United Kingdom" />
            <div className="pt-4">
              <a href="mailto:henrymcgreig@outlook.com" className="btn-ember">
                Send a Message
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-24 pt-8 border-t border-carbon-300/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-warm-gray" style={{ fontSize: '10px', letterSpacing: '0.15em' }}>
            © {new Date().getFullYear()} Henry McGreig. All rights reserved.
          </p>
          <p className="font-mono text-carbon-400" style={{ fontSize: '10px', letterSpacing: '0.12em' }}>
            Next.js · Tailwind CSS · Framer Motion · Cloudflare Pages
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = (
    <div className="group flex items-center gap-4">
      <span className="w-6 h-px bg-ember flex-shrink-0" aria-hidden="true" />
      <div>
        <p className="font-mono text-warm-gray uppercase" style={{ fontSize: '9px', letterSpacing: '0.2em' }}>{label}</p>
        <p className="font-body text-warm-white group-hover:text-ember transition-colors duration-300"
           style={{ fontSize: 'clamp(14px, 1.2vw, 16px)' }}>
          {value}
        </p>
      </div>
    </div>
  );
  return href ? <a href={href} className="block">{inner}</a> : <div>{inner}</div>;
}
