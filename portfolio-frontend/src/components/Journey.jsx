import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ShieldCheck, Code2, Lock, Briefcase, Brain, Rocket } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { useLanguage } from '../i18n/LanguageContext';

// Parcours : frise chronologique de jalons réels uniquement (CV officiel).
// La ligne se dessine au défilement, chaque carte arrive en cascade douce,
// une seule fois. Transform et opacity uniquement, reduced-motion respecté
// par MotionConfig. Sur mobile, ligne à gauche et cartes pleine largeur.
const ICONS = [GraduationCap, ShieldCheck, Code2, Lock, Briefcase, Brain, Rocket];
const ACCENTS = [
  'text-cyanAccent bg-cyanAccent/10 border-cyanAccent/40',
  'text-greenAccent bg-greenAccent/10 border-greenAccent/40',
  'text-cyanAccent bg-cyanAccent/10 border-cyanAccent/40',
  'text-amber-400 bg-amber-400/10 border-amber-400/40',
  'text-greenAccent bg-greenAccent/10 border-greenAccent/40',
  'text-cyanAccent bg-cyanAccent/10 border-cyanAccent/40',
  'text-greenAccent bg-greenAccent/10 border-greenAccent/40',
];

export default function Journey() {
  const { t } = useLanguage();
  const items = t('journey.items');

  return (
    <section id="parcours" className="py-16 md:py-20 px-4 relative bg-slate-900/30">
      <div className="max-w-5xl mx-auto">
        <SectionTitle number="05" className="mb-4">{t('journey.title')}</SectionTitle>
        <p className="text-slate-300 text-lg max-w-2xl mb-14">{t('journey.intro')}</p>

        <div className="relative">
          {/* Ligne de la frise : à gauche sur mobile, au centre sur bureau */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 bottom-0 left-[27px] md:left-1/2 md:-translate-x-1/2 w-[3px] origin-top rounded-full bg-gradient-to-b from-cyanAccent via-greenAccent to-cyanAccent/30"
          />

          <ol className="space-y-8 md:space-y-10">
            {items.map((item, i) => {
              const Icon = ICONS[i % ICONS.length];
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 36, x: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.05 }}
                  className={`relative flex md:w-1/2 ${left ? 'md:pr-14 md:justify-end' : 'md:ml-auto md:pl-14'}`}
                >
                  {/* Pastille icône sur la ligne */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-5 left-0 md:left-auto z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 bg-darkBg shadow-[0_10px_30px_rgba(0,0,0,0.45)] ${ACCENTS[i % ACCENTS.length]} ${left ? 'md:-right-7' : 'md:-left-7'}`}
                  >
                    <Icon size={24} />
                  </span>

                  <article className="card-elevated ml-[76px] w-full rounded-2xl border border-slate-700/60 bg-cardBg/80 backdrop-blur-sm p-6 hover:border-cyanAccent/50 hover:-translate-y-1 transition-all md:ml-0">
                    <p className="font-mono text-sm font-semibold text-cyanAccent">{item.date}</p>
                    <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-slate-100">{item.title}</h3>
                    <p className="mt-1 text-sm font-medium text-slate-400">{item.place}</p>
                    <p className="mt-3 leading-relaxed text-slate-300">{item.text}</p>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
