import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { profile } from '../data/profile';

// Bouton WhatsApp flottant, en bas à gauche pour ne jamais gêner le bouton
// retour en haut (en bas à droite). Message prérempli selon la langue active,
// ouverture dans un nouvel onglet, entrée douce respectant reduced-motion.
export function whatsappUrl(lang) {
  const text = lang === 'en'
    ? 'Hello Sory, I found your portfolio and I would like to talk about a project or an opportunity.'
    : 'Bonjour Sory, je viens de votre portfolio et je souhaite échanger au sujet d’un projet ou d’une opportunité.';
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;
}

export default function WhatsAppButton() {
  const { t, lang } = useLanguage();
  return (
    <motion.a
      href={whatsappUrl(lang)}
      target="_blank"
      rel="noreferrer"
      aria-label={t('whatsapp.label')}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 22 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5 rounded-full bg-[#1faa55] py-3 pl-4 pr-5 font-bold text-white shadow-[0_14px_36px_rgba(31,170,85,0.45)] transition-colors hover:bg-[#25c05f]"
    >
      <MessageCircle size={24} aria-hidden="true" />
      <span className="text-base leading-none">WhatsApp</span>
    </motion.a>
  );
}
