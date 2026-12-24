import React from 'react';
import { motion } from 'framer-motion';

// Titre de section révélé mot à mot sous masque, une seule fois au défilement,
// puis une ligne dégradée qui se dessine. État de repos visible sans animation.
const word = {
  hidden: { y: '110%' },
  show: (i) => ({
    y: '0%',
    transition: { duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function SectionTitle({ number, children, center = false, className = 'mb-8' }) {
  const words = String(children).split(' ');
  return (
    <h2 className={`text-3xl md:text-4xl font-display font-bold flex items-baseline flex-wrap ${center ? 'justify-center' : ''} ${className}`}>
      <span className="text-cyanAccent font-mono text-xl md:text-2xl mr-3">{number}.</span>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1 -mb-1">
            <motion.span
              custom={i}
              variants={word}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="inline-block will-change-transform"
            >
              {w}{i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </span>
      {!center && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block self-center ml-6 h-px flex-1 max-w-xs origin-left bg-gradient-to-r from-cyanAccent/50 via-slate-700 to-transparent"
        />
      )}
    </h2>
  );
}
