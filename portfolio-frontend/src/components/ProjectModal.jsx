import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Github, ExternalLink, Smartphone, Monitor } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import ProjectPlaceholder from './ProjectPlaceholder';

// Fiche détaillée d'un projet (captures desktop + mobile, technos, liens)
export default function ProjectModal({ project, onClose }) {
  const { t, tr } = useLanguage();
  useEffect(() => {
    const handleKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.95, transition: { duration: 0.2 } }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-cardBg border border-slate-700 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t('modal.close')}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-darkBg/80 text-slate-300 hover:text-cyanAccent transition-colors"
        >
          <X size={20} />
        </button>

        {project.image ? (
          <div className="relative bg-slate-900 p-6 md:p-10 flex items-end justify-center gap-6">
            <div className="flex-1 max-w-2xl">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono mb-2"><Monitor size={14} /> Desktop</div>
              <img src={project.image} alt={`${project.title} — ${t('modal.desktop')}`} width="1024" height="507" decoding="async" className="w-full rounded-lg border border-slate-700 shadow-2xl" />
            </div>
            {project.mobileImage && (
              <div className="hidden sm:block w-40 shrink-0">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono mb-2"><Smartphone size={14} /> Mobile</div>
                <img src={project.mobileImage} alt={`${project.title} — ${t('modal.mobile')}`} width="431" height="873" decoding="async" className="w-full rounded-2xl border-2 border-slate-700 shadow-2xl" />
              </div>
            )}
          </div>
        ) : (
          <div className="relative h-64 group">
            <ProjectPlaceholder title={project.title} large subtitle={project.badge ? tr(project.badge) : undefined} />
          </div>
        )}

        <div className="p-6 md:p-10">
          <h3 className="text-2xl md:text-3xl font-bold font-display text-slate-100 mb-4">{project.title}</h3>
          <p className="text-slate-300 leading-relaxed mb-6">{tr(project.description)}</p>

          <h4 className="text-sm font-mono text-slate-400 uppercase tracking-wider mb-3">{t('modal.stack')}</h4>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-full text-xs font-mono text-greenAccent bg-greenAccent/10 border border-greenAccent/20">{tech}</span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            {project.github && project.github !== '#' && (
              <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-600 rounded text-slate-300 hover:border-cyanAccent hover:text-cyanAccent transition-colors font-mono text-sm">
                <Github size={16} /> {t('modal.sourceCode')}
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyanAccent text-darkBg rounded font-bold hover:bg-cyanAccent/90 transition-colors text-sm">
                <ExternalLink size={16} /> {t('modal.live')}
              </a>
            )}
            {(!project.github || project.github === '#') && !project.demo && (
              <p className="text-slate-400 text-sm font-mono">{project.note ? tr(project.note) : t('modal.inProgress')}</p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
