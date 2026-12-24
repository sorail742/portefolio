import React from 'react';
import { Github, Linkedin, Facebook, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Github size={20} />, url: "https://github.com/sorail742", label: "GitHub" },
    { icon: <Linkedin size={20} />, url: "https://linkedin.com/in/sory-keita-7434b239a/", label: "LinkedIn" },
    { icon: <Facebook size={20} />, url: "https://facebook.com/sory.keita.241594", label: "Facebook" },
    { icon: <Mail size={20} />, url: "mailto:keithsorail@gmail.com", label: "Email" }
  ];

  return (
    <footer className="relative mt-20 border-t border-slate-800/50 bg-[#0a1526]/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between">

        {/* Branding */}
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <span className="text-2xl font-bold font-display text-slate-200">
            Sory<span className="text-cyanAccent">.</span>Keita
          </span>
          <p className="text-slate-300 text-sm mt-1 font-mono">
            {t('footer.role')}
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-3 mb-4 md:mb-0">
          {socialLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-cardBg/70 text-slate-200 shadow-lg hover:border-cyanAccent hover:text-cyanAccent transition-colors duration-300 relative group"
              whileHover={{ y: -3 }}
              aria-label={link.label}
            >
              {link.icon}
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-mono text-cyanAccent transition-opacity duration-300">
                {link.label}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-slate-400 text-sm font-mono text-center md:text-right">
          <p>© {currentYear} Sory Keita. {t('footer.rights')}</p>
          <p className="text-xs mt-1 opacity-60">{t('footer.made')}</p>
        </div>
      </div>
    </footer>
  );
}
