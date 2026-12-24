import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Github, ExternalLink, Maximize2 } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';
import ProjectPlaceholder from './ProjectPlaceholder';
import { useLanguage } from '../i18n/LanguageContext';

// Filtres par catégorie, avec transition animée des cartes (layout)
const ALL = 'all';
const filters = [ALL, 'platform', 'mobile', 'web'];

export default function Projects() {
  const { t, tr } = useLanguage();
  const [activeFilter, setActiveFilter] = useState(ALL);
  const [selectedProject, setSelectedProject] = useState(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  const visibleProjects = activeFilter === ALL
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  // Halo qui suit le curseur sur la carte survolée (bureau seulement, via CSS)
  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  // Cartes toutes de même taille dans une rangée : aucune carte élargie,
  // la grille étire chaque carte à la hauteur de sa rangée.

  return (
    <section id="projects" className="py-16 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionTitle number="04" className="mb-4">{t('projects.title')}</SectionTitle>
          <p className="text-slate-300 text-lg max-w-2xl mb-10">{t('projects.intro')}</p>

          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label={t('projects.filterLabel')}>
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`relative px-5 py-2.5 rounded-full text-sm font-mono font-semibold border transition-colors ${activeFilter === filter
                  ? 'text-darkBg border-cyanAccent'
                  : 'border-slate-700 text-slate-300 hover:border-cyanAccent/50 hover:text-cyanAccent'}`}
              >
                {activeFilter === filter && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-cyanAccent shadow-[0_10px_28px_-10px_rgba(0,212,255,0.8)]"
                  />
                )}
                <span className="relative z-10">{filter === ALL ? t('projects.all') : t(`projects.categories.${filter}`)}</span>
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
            <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
                transition={{ type: 'spring', stiffness: 260, damping: 26, delay: Math.min(idx, 8) * 0.06 }}
                whileHover={{ y: -10, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onMouseMove={handleSpotlight}
                onClick={() => setSelectedProject(project)}
                className="card-elevated card-spotlight h-full bg-cardBg relative border border-slate-700/60 rounded-2xl flex flex-col group hover:border-cyanAccent/60 cursor-pointer overflow-hidden"
              >
                {/* Project Image or Gradient Placeholder */}
                <div className="h-52 sm:h-56 shrink-0 relative flex items-center justify-center overflow-hidden group bg-slate-900">

                  {project.image ? (
                    <>
                      <img src={project.image} alt={`Capture du projet ${project.title}`} loading="lazy" decoding="async" width="1024" height="507" className="absolute inset-0 w-full h-full object-cover object-top opacity-70 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" />
                      <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-transparent transition-colors duration-500"></div>

                      {/* Premium Mobile Overlay */}
                      {project.mobileImage && (
                        <div className="absolute -bottom-4 right-4 w-16 h-32 md:w-24 md:h-48 bg-black rounded-xl border-2 border-slate-700/50 shadow-2xl overflow-hidden transform rotate-[-5deg] group-hover:rotate-0 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 z-20">
                          <img src={project.mobileImage} alt={`Capture mobile du projet ${project.title}`} loading="lazy" decoding="async" width="431" height="873" className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100" />
                        </div>
                      )}
                    </>
                  ) : (
                    <ProjectPlaceholder title={project.title} subtitle={project.badge ? tr(project.badge) : undefined} />
                  )}
                </div>

                <div className="p-6 flex flex-col flex-grow relative z-10 w-full">
                  <h3 className="text-2xl font-bold font-display text-slate-100 mb-2.5 group-hover:text-cyanAccent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-[15px] leading-relaxed mb-5 line-clamp-4">
                    {tr(project.description)}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold text-greenAccent bg-greenAccent/10 border border-greenAccent/20">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 mt-auto items-center" onClick={(e) => e.stopPropagation()}>
                    {project.github && project.github !== '#' && (
                      <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${t('projects.source')} ${project.title}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-600 text-slate-200 hover:border-cyanAccent hover:text-cyanAccent transition-colors" title={t('modal.sourceCode')}>
                        <Github size={20} />
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${t('projects.demo')} ${project.title}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-cyanAccent/50 bg-cyanAccent/10 text-cyanAccent hover:bg-cyanAccent hover:text-darkBg transition-colors" title={t('modal.live')}>
                        <ExternalLink size={20} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-600 text-sm font-mono font-semibold text-slate-200 hover:border-cyanAccent hover:text-cyanAccent transition-colors"
                    >
                      {t('projects.details')} <Maximize2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={closeModal} />
        )}
      </AnimatePresence>
    </section>
  );
}
