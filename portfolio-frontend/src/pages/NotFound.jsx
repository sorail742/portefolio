import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, FileText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

// Page introuvable propre : message clair dans la langue active et gros
// boutons de sortie, au lieu d'une redirection silencieuse vers l'accueil.
// La navigation reste visible, aucun piège sans issue.
export default function NotFound() {
  const { t, lang } = useLanguage();

  useEffect(() => {
    const previous = document.title;
    document.title = lang === 'en'
      ? 'Page not found | Sory Keita'
      : 'Page introuvable | Sory Keita';
    return () => { document.title = previous; };
  }, [lang]);

  return (
    <div className="min-h-screen relative flex flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-2xl text-center"
        >
          <p aria-hidden="true" className="font-display text-8xl md:text-9xl font-bold tracking-tighter text-gradient-animated">404</p>
          <h1 className="mt-6 font-display text-3xl md:text-4xl font-bold text-slate-100">{t('notFound.title')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">{t('notFound.text')}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-lg bg-cyanAccent px-8 py-4 text-lg font-bold text-darkBg shadow-[0_0_28px_rgba(0,212,255,0.35)] transition-all hover:shadow-[0_0_42px_rgba(0,212,255,0.6)] hover:-translate-y-0.5"
            >
              <Home size={22} aria-hidden="true" />
              {t('notFound.home')}
            </Link>
            <Link
              to="/cv"
              className="inline-flex items-center gap-2.5 rounded-lg border border-slate-500 px-8 py-4 text-lg font-bold text-slate-200 transition-colors hover:border-cyanAccent hover:text-cyanAccent"
            >
              <FileText size={22} aria-hidden="true" />
              {t('notFound.cv')}
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
