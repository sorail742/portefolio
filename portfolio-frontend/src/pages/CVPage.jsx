import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CV from '../components/CV';
import CVExportButton from '../components/CVExportButton';
import { useLanguage } from '../i18n/LanguageContext';

export default function CVPage() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Titre, description et adresse canonique propres à la page CV,
    // restaurés en quittant la page pour ne pas polluer l'accueil.
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousDescription = description?.getAttribute('content');
    const previousCanonical = canonical?.getAttribute('href');

    document.title = 'CV de Sory Keita | Développeur Full-Stack & Mobile en Guinée';
    description?.setAttribute(
      'content',
      'CV de Sory Keita, développeur Full-Stack & Mobile à Labé, en Guinée : React, Next.js, Node.js, Flutter, formations et projets. Disponible pour un emploi, du freelance ou un stage.'
    );
    canonical?.setAttribute('href', 'https://portefolio-six-chi.vercel.app/cv');

    return () => {
      document.title = previousTitle;
      if (previousDescription) description?.setAttribute('content', previousDescription);
      if (previousCanonical) canonical?.setAttribute('href', previousCanonical);
    };
  }, []);

  return (
    <div className="min-h-screen bg-darkBg text-slate-100 py-12 px-4 print:p-0 print:bg-white print:min-h-0">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[210mm] mx-auto mb-8 print:hidden"
      >
        <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-cardBg/70 px-5 py-2.5 font-mono font-semibold text-slate-100 shadow-lg transition-colors hover:border-cyanAccent hover:text-cyanAccent">
          <ArrowLeft size={19} /> {t('cv.back')}
        </Link>
        <h1 className="mt-7 font-display text-4xl sm:text-5xl font-bold text-white">{t('cv.title')}</h1>
        <p className="mt-2 text-lg text-cyanAccent font-semibold">{t('cv.subtitle')}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pb-32 w-full flex justify-center print:p-0"
      >
        <div className="w-full max-w-[210mm]">
          <CV />
        </div>
      </motion.div>

      <CVExportButton />
    </div>
  );
}
