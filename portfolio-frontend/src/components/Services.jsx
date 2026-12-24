import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Globe, LayoutDashboard, Smartphone, Workflow, ArrowRight } from 'lucide-react';
import { services, process } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';

const icons = { Globe, LayoutDashboard, Smartphone, Workflow };

export default function Services() {
  const { t, tr } = useLanguage();
  return (
    <section id="services" className="py-16 md:py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
        >
          <SectionTitle number="03" className="mb-4">{t('services.title')}</SectionTitle>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mb-12">
            {t('services.intro')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, idx) => {
              const Icon = icons[service.icon];
              return (
                <motion.div
                  key={service.title.fr}
                  initial={{ opacity: 0, y: 34, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24, delay: idx * 0.08 }}
                  className="card-elevated group relative h-full p-8 rounded-2xl bg-cardBg/80 backdrop-blur-sm border border-slate-700/60 hover:border-cyanAccent/60 hover:-translate-y-1 transition-all overflow-hidden"
                >
                  <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-cyanAccent/5 blur-2xl group-hover:bg-cyanAccent/15 transition-colors duration-500" />
                  <div className="relative">
                    <div className="w-12 h-12 mb-5 rounded-xl flex items-center justify-center bg-cyanAccent/10 border border-cyanAccent/20 text-cyanAccent group-hover:scale-110 transition-transform">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-100 mb-3">{tr(service.title)}</h3>
                    <p className="text-slate-300 text-[15px] leading-relaxed mb-6">{tr(service.description)}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.tech.map((tech) => (
                        <span key={tech} className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold text-greenAccent bg-greenAccent/10 border border-greenAccent/20">{tech}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Méthode de travail */}
          <h3 className="text-2xl font-bold text-slate-100 mt-20 mb-8">{t('services.process')}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 34, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 240, damping: 24, delay: idx * 0.08 }}
                className="card-elevated relative h-full rounded-2xl border border-slate-700/60 bg-cardBg/70 p-5 hover:border-cyanAccent/60 transition-colors"
              >
                <span className="font-mono text-sm text-cyanAccent">{item.step}</span>
                <h4 className="font-display text-lg font-semibold text-slate-100 mt-1 mb-2">{tr(item.title)}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{tr(item.text)}</p>
              </motion.div>
            ))}
          </div>

          <div className="card-elevated mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8 rounded-2xl border border-cyanAccent/40 bg-gradient-to-r from-cyanAccent/15 to-greenAccent/10">
            <div>
              <p className="font-display text-2xl font-bold text-slate-100">{t('services.ctaTitle')}</p>
              <p className="text-slate-400 mt-1">{t('services.ctaText')}</p>
            </div>
            <a href="#contact" className="group inline-flex items-center gap-2 px-8 py-4 text-lg rounded-xl bg-cyanAccent text-darkBg font-bold whitespace-nowrap shadow-[0_18px_40px_-10px_rgba(0,212,255,0.65)] hover:shadow-[0_22px_50px_-10px_rgba(0,212,255,0.85)] transition-shadow">
              {t('services.ctaButton')} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
