import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { useLanguage } from '../i18n/LanguageContext';

// Questions fréquentes : accordéon animé, accessible au clavier
// (boutons natifs, aria-expanded, aria-controls, région étiquetée).
export default function Faq() {
  const { t } = useLanguage();
  const items = t('faq.items');
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-16 md:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <SectionTitle number="05" className="mb-4">{t('faq.title')}</SectionTitle>
        <p className="text-slate-300 text-lg max-w-2xl mb-10">{t('faq.intro')}</p>

        <div className="space-y-4">
          {items.map((item, i) => {
            const open = openIndex === i;
            const buttonId = `faq-button-${i}`;
            const panelId = `faq-panel-${i}`;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`card-elevated rounded-2xl border bg-cardBg/80 backdrop-blur-sm overflow-hidden transition-colors ${open ? 'border-cyanAccent/50' : 'border-slate-700/60 hover:border-slate-500/70'}`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    className="flex w-full items-center gap-4 px-5 py-5 sm:px-7 text-left"
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${open ? 'border-cyanAccent/50 bg-cyanAccent/15 text-cyanAccent' : 'border-slate-700 bg-slate-900/60 text-slate-400'}`}>
                      <MessageCircleQuestion size={19} />
                    </span>
                    <span className={`flex-1 text-base sm:text-lg font-display font-semibold leading-snug ${open ? 'text-white' : 'text-slate-100'}`}>
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`shrink-0 ${open ? 'text-cyanAccent' : 'text-slate-400'}`}
                    >
                      <ChevronDown size={22} />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="panel"
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-6 sm:px-7 sm:pl-[5.25rem] text-slate-300 leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
