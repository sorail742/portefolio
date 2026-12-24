import React from 'react';
import { motion } from 'framer-motion';
import { Download, Printer } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

// Téléchargement et impression via le navigateur (« Enregistrer au format PDF ») :
// PDF vectoriel, texte sélectionnable et lisible par les logiciels de recrutement (ATS).
// La mise en page A4 est définie dans index.css (@media print).
export default function CVExportButton() {
  const { t } = useLanguage();

  const handleDownload = () => {
    const previousTitle = document.title;
    document.title = 'KEITA_Sory_CV'; // nom de fichier proposé par le navigateur
    window.print();
    document.title = previousTitle;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="print:hidden fixed bottom-5 inset-x-4 sm:inset-x-auto sm:right-8 z-50 flex gap-3"
    >
      <button
        type="button"
        onClick={handleDownload}
        title={t('cv.downloadHint')}
        className="flex flex-1 sm:flex-none items-center justify-center gap-2 px-7 py-4 text-base font-bold rounded-full bg-cyanAccent text-darkBg shadow-[0_18px_45px_-10px_rgba(0,212,255,0.8)] transition-transform hover:scale-105 active:scale-95"
      >
        <Download size={21} />
        {t('cv.download')}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="flex flex-1 sm:flex-none items-center justify-center gap-2 px-7 py-4 text-base font-bold rounded-full border-2 border-slate-500 bg-darkBg/90 text-slate-100 shadow-[0_18px_45px_-14px_rgba(0,0,0,0.9)] backdrop-blur transition-all hover:border-cyanAccent hover:text-cyanAccent active:scale-95"
      >
        <Printer size={21} />
        {t('cv.print')}
      </button>
    </motion.div>
  );
}
