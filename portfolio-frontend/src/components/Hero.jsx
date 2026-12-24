import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView, useReducedMotion, animate } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Facebook, Mail, MapPin, Command } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { allTechnologies } from '../data/skills';
import { education } from '../data/education';
import { OPEN_PALETTE_EVENT } from './CommandPalette';
import MagneticButton from './MagneticButton';
import HeroVisual from './HeroVisual';
import { useLanguage } from '../i18n/LanguageContext';

// Apparition en cascade des éléments du Hero après l'écran de démarrage
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const nameContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const letter = {
  hidden: { opacity: 0, y: '70%', rotateX: -70 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { type: 'spring', damping: 12, stiffness: 150 } },
};
const NAME = 'Sory Keita.';

// Chiffres clés calculés à partir des données réelles du portfolio
const stats = [
  { value: projects.length, key: 'projects' },
  { value: allTechnologies.length, key: 'tech' },
  { value: education.filter((e) => e.status === 'done').length, key: 'training' },
];

const Typewriter = ({ texts }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !isDeleting) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting, texts]);

  return (
    <span className="border-r-4 border-cyanAccent pr-1">
      {texts[index].substring(0, subIndex)}
    </span>
  );
};

// Compteur animé des chiffres clés, une seule fois à l'arrivée à l'écran.
// Valeur finale affichée immédiatement si animations réduites.
const AnimatedCounter = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setDisplay(value); return; }
    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);
  return <span ref={ref}>{display}</span>;
};

export default function Hero({ ready = true }) {
  const { t, tr, lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const visualX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), { stiffness: 60, damping: 18 });
  const visualY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-8, 8]), { stiffness: 60, damping: 18 });
  const glowX = useSpring(useTransform(pointerX, [-0.5, 0.5], [18, -18]), { stiffness: 40, damping: 20 });
  const handlePointer = (e) => {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  return (
    <section id="home" onMouseMove={handlePointer} className="min-h-screen flex items-center pt-28 pb-16 lg:pt-24 lg:pb-20 px-4 relative overflow-x-clip">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Glow Effects */}
        <motion.div
          style={{ x: glowX }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.4, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyanAccent/5 rounded-full blur-3xl">
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-greenAccent/5 rounded-full blur-3xl">
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto w-full z-10 grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
          className="max-w-3xl min-w-0"
        >
          {/* Photo compacte (mobile et tablette, le grand visuel prend le relais sur desktop) */}
          <motion.div variants={item} className="lg:hidden relative w-28 h-28 mb-7">
            <div className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_var(--angle),#00d4ff,#22c55e,#3b82f6,#00d4ff)] animate-border-spin" />
            <img src="/profile.png" alt="Sory Keita, développeur Full-Stack et Mobile à Labé, en Guinée" width="1086" height="1448" fetchPriority="high" decoding="async" className="relative w-full h-full rounded-full object-cover border-4 border-darkBg shadow-[0_18px_40px_-12px_rgba(0,212,255,0.45)]" />
          </motion.div>
          <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-greenAccent/40 bg-greenAccent/10 text-greenAccent text-sm font-mono font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-greenAccent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-greenAccent"></span>
            </span>
            {t('hero.badge')}
          </motion.div>
          <motion.p variants={item} className="text-greenAccent font-mono mb-3 text-lg sm:text-xl font-semibold">{t('hero.hello')}</motion.p>
          <motion.h1
            variants={nameContainer}
            aria-label={NAME}
            className="text-[3.25rem] leading-[1.02] sm:text-7xl xl:text-8xl font-display font-bold tracking-tighter mb-5 [perspective:600px]"
          >
            {NAME.split('').map((char, i) => (
              <motion.span
                key={i}
                variants={letter}
                aria-hidden="true"
                className="inline-block text-gradient-animated"
                style={{ backgroundPosition: `${(i / NAME.length) * 100}% 50%` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.h2 variants={item} className="text-2xl sm:text-4xl xl:text-5xl font-semibold font-mono text-slate-200 mb-7 min-h-[72px] sm:min-h-[96px] xl:min-h-[60px]">
            <Typewriter key={lang} texts={t('hero.roles')} />
          </motion.h2>
          <motion.p variants={item} className="text-lg sm:text-xl leading-relaxed text-slate-300 mb-5 max-w-2xl font-sans">
            {t('hero.tagline')}
          </motion.p>
          <motion.p variants={item} className="flex items-center text-base text-slate-400 font-mono mb-10">
            <MapPin size={17} className="mr-2 text-cyanAccent" /> {tr(profile.location)} · {t('hero.remote')}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4">
            <MagneticButton>
              <a href="#projects" className="group relative inline-block overflow-hidden px-8 py-4 text-base sm:text-lg whitespace-nowrap bg-cyanAccent text-darkBg font-bold rounded-xl shadow-[0_18px_40px_-10px_rgba(0,212,255,0.65)] hover:shadow-[0_22px_50px_-10px_rgba(0,212,255,0.85)] transition-shadow">
                <span className="relative z-10">{t('hero.ctaProjects')}</span>
                {/* Reflet qui balaie le bouton au survol */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <Link to="/cv" className="inline-block px-8 py-4 text-base sm:text-lg whitespace-nowrap border-2 border-slate-500 bg-white/5 text-slate-100 font-bold rounded-xl shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] hover:border-cyanAccent hover:text-cyanAccent hover:bg-cyanAccent/10 transition-colors">
                {t('hero.ctaCv')}
              </Link>
            </MagneticButton>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-3 mt-9">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub de Sory Keita" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 bg-cardBg/70 text-slate-200 shadow-lg hover:border-cyanAccent hover:text-cyanAccent hover:-translate-y-0.5 transition-all">
              <Github size={21} />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn de Sory Keita" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 bg-cardBg/70 text-slate-200 shadow-lg hover:border-cyanAccent hover:text-cyanAccent hover:-translate-y-0.5 transition-all">
              <Linkedin size={21} />
            </a>
            <a href={profile.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook de Sory Keita" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 bg-cardBg/70 text-slate-200 shadow-lg hover:border-cyanAccent hover:text-cyanAccent hover:-translate-y-0.5 transition-all">
              <Facebook size={21} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Envoyer un email à Sory Keita" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 bg-cardBg/70 text-slate-200 shadow-lg hover:border-cyanAccent hover:text-cyanAccent hover:-translate-y-0.5 transition-all">
              <Mail size={21} />
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
              className="hidden md:inline-flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded border border-slate-700 text-slate-400 hover:text-cyanAccent hover:border-cyanAccent/50 font-mono text-xs transition-colors"
            >
              {t('hero.pressKey')} <Command size={12} /> K
            </button>
          </motion.div>

          <motion.div variants={item} className="grid grid-cols-3 gap-3 sm:gap-4 mt-12 max-w-xl">
            {stats.map((stat) => (
              <div key={stat.key} className="card-elevated h-full rounded-2xl border border-slate-700/60 bg-cardBg/70 p-4">
                <div className="text-3xl md:text-4xl font-bold font-display text-cyanAccent"><AnimatedCounter value={stat.value} /></div>
                <div className="text-xs md:text-sm text-slate-300 mt-1 leading-snug">{t(`hero.stats.${stat.key}`)}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visuel interactif (grands écrans) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: visualX, y: visualY }}
          className="hidden lg:block"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
