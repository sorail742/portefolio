import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageToggle from './LanguageToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Met en surbrillance le lien de la section visible à l'écran
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['home', 'about', 'skills', 'services', 'projects', 'parcours', 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const linkClass = (path) =>
    path === `/#${activeSection}` ? 'text-cyanAccent' : 'text-gray-300 hover:text-cyanAccent';

  const navLinks = [
    { name: t('nav.home'), path: '/#home' },
    { name: t('nav.about'), path: '/#about' },
    { name: t('nav.skills'), path: '/#skills' },
    { name: t('nav.services'), path: '/#services' },
    { name: t('nav.projects'), path: '/#projects' },
    { name: t('nav.journey'), path: '/#parcours' },
    { name: t('nav.contact'), path: '/#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || menuOpen ? 'bg-darkBg/90 backdrop-blur-md border-b border-slate-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="font-mono text-2xl font-bold flex items-center">
            <span className="text-cyanAccent">S</span>K
            <motion.span 
              animate={{ opacity: [1, 0] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-cyanAccent ml-1"
            >_</motion.span>
          </Link>
          <div className="hidden lg:flex space-x-5 items-center">
            {navLinks.map((link) => (
              <a key={link.name} href={link.path} className={`${linkClass(link.path)} font-mono text-sm transition-colors`}>
                {link.name}
              </a>
            ))}
            <Link to="/cv" className="px-5 py-2 border border-cyanAccent text-cyanAccent rounded-md hover:bg-cyanAccent/10 transition-colors font-mono text-sm">
              {t('nav.cv')}
            </Link>
            <LanguageToggle />
          </div>
          <div className="lg:hidden flex items-center gap-2">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="lg:hidden text-slate-300 hover:text-cyanAccent transition-colors p-2"
              aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-slate-800"
          >
            <div className="px-4 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`${linkClass(link.path)} font-mono transition-colors`}
                >
                  {link.name}
                </a>
              ))}
              <Link
                to="/cv"
                onClick={() => setMenuOpen(false)}
                className="px-5 py-2 border border-cyanAccent text-cyanAccent rounded-md hover:bg-cyanAccent/10 transition-colors font-mono text-center"
              >
                {t('nav.cv')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
