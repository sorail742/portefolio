import React from 'react';
import {
  Scale, Rocket, PartyPopper, Shirt, SatelliteDish, PenTool, GraduationCap,
  Package, Calculator, Globe, Gift, ShoppingBag, Tv, Sparkles, Code,
  CalendarHeart, Store, Wallet, TrendingUp, Users, Bell,
} from 'lucide-react';

// Visuels conçus en code pour les projets sans capture d'écran.
// Chaque projet a sa scène propre : motif, couleurs du domaine, icônes et
// mini-interface stylisée. Ce sont des illustrations, jamais de fausses captures.
const SCENES = {
  Mizan: {
    Icon: Scale,
    gradient: 'from-emerald-950 via-slate-950 to-teal-950',
    glowA: 'bg-emerald-400/25',
    glowB: 'bg-cyanAccent/20',
    accent: 'text-emerald-300',
    chip: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200',
    bar: 'from-emerald-400 to-cyanAccent',
    chips: [{ Icon: Package, label: 'Stock' }, { Icon: Calculator, label: 'Caisse' }, { Icon: Wallet, label: 'GNF' }],
    rows: [86, 64, 74],
    motif: 'bars',
  },
  Projekta: {
    Icon: Rocket,
    gradient: 'from-blue-950 via-slate-950 to-emerald-950',
    glowA: 'bg-blue-500/25',
    glowB: 'bg-greenAccent/20',
    accent: 'text-green-300',
    chip: 'border-green-300/30 bg-green-400/10 text-green-200',
    bar: 'from-blue-500 to-greenAccent',
    chips: [{ Icon: Globe, label: 'Web' }, { Icon: Sparkles, label: 'Design' }, { Icon: TrendingUp, label: 'Clients' }],
    rows: [72, 90, 58],
    motif: 'orbit',
  },
  'Mon Grand Jour': {
    Icon: PartyPopper,
    gradient: 'from-fuchsia-950 via-slate-950 to-amber-950',
    glowA: 'bg-fuchsia-400/25',
    glowB: 'bg-amber-400/20',
    accent: 'text-amber-300',
    chip: 'border-amber-300/30 bg-amber-400/10 text-amber-200',
    bar: 'from-fuchsia-400 to-amber-300',
    chips: [{ Icon: CalendarHeart, label: 'RSVP' }, { Icon: Gift, label: 'Cagnotte' }, { Icon: Users, label: 'Invités' }],
    rows: [64, 82, 70],
    motif: 'confetti',
  },
  'Pépé Shop': {
    Icon: Shirt,
    gradient: 'from-rose-950 via-slate-950 to-orange-950',
    glowA: 'bg-rose-400/25',
    glowB: 'bg-orange-400/20',
    accent: 'text-rose-300',
    chip: 'border-rose-300/30 bg-rose-400/10 text-rose-200',
    bar: 'from-rose-400 to-orange-300',
    chips: [{ Icon: Store, label: 'Catalogue' }, { Icon: ShoppingBag, label: 'Panier' }, { Icon: Wallet, label: 'Livraison' }],
    rows: [78, 56, 88],
    motif: 'cards',
  },
  'Canal+ Manager': {
    Icon: SatelliteDish,
    gradient: 'from-slate-950 via-blue-950 to-cyan-950',
    glowA: 'bg-cyanAccent/25',
    glowB: 'bg-blue-500/20',
    accent: 'text-cyan-300',
    chip: 'border-cyan-300/30 bg-cyan-400/10 text-cyan-200',
    bar: 'from-cyanAccent to-blue-500',
    chips: [{ Icon: Tv, label: 'Décodeurs' }, { Icon: Users, label: 'Clients' }, { Icon: Bell, label: 'Alertes' }],
    rows: [58, 76, 66],
    motif: 'signal',
  },
  Marka: {
    Icon: PenTool,
    gradient: 'from-violet-950 via-slate-950 to-cyan-950',
    glowA: 'bg-violet-400/25',
    glowB: 'bg-cyanAccent/20',
    accent: 'text-violet-300',
    chip: 'border-violet-300/30 bg-violet-400/10 text-violet-200',
    bar: 'from-violet-400 to-cyanAccent',
    chips: [{ Icon: Sparkles, label: 'Logo' }, { Icon: PenTool, label: 'Signature' }, { Icon: Globe, label: 'Nom' }],
    rows: [82, 62, 72],
    motif: 'shapes',
  },
  CodeMaster: {
    Icon: GraduationCap,
    gradient: 'from-indigo-950 via-slate-950 to-emerald-950',
    glowA: 'bg-indigo-400/25',
    glowB: 'bg-emerald-400/20',
    accent: 'text-indigo-300',
    chip: 'border-indigo-300/30 bg-indigo-400/10 text-indigo-200',
    bar: 'from-indigo-400 to-emerald-400',
    chips: [{ Icon: Code, label: 'Leçons' }, { Icon: GraduationCap, label: 'Étudiants' }, { Icon: TrendingUp, label: 'Progrès' }],
    rows: [68, 84, 60],
    motif: 'code',
  },
};

const FALLBACK = SCENES.Marka;

function Motif({ kind }) {
  if (kind === 'confetti') {
    const dots = [
      'left-[8%] top-[18%] bg-amber-300', 'left-[22%] top-[10%] bg-fuchsia-300',
      'left-[38%] top-[22%] bg-cyan-300', 'left-[55%] top-[12%] bg-rose-300',
      'left-[70%] top-[20%] bg-emerald-300', 'left-[86%] top-[14%] bg-amber-200',
      'left-[14%] top-[38%] bg-cyan-200', 'left-[90%] top-[40%] bg-fuchsia-200',
    ];
    return dots.map((cls, i) => (
      <span key={i} className={`absolute h-2 w-2 rotate-45 rounded-[2px] opacity-80 transition-transform duration-700 group-hover:-translate-y-2 ${cls}`} style={{ transitionDelay: `${i * 40}ms` }} />
    ));
  }
  if (kind === 'signal') {
    return [0, 1, 2].map((i) => (
      <span
        key={i}
        className="absolute right-[12%] top-[16%] rounded-full border border-cyan-300/30 transition-transform duration-700 group-hover:scale-110"
        style={{ width: 56 + i * 44, height: 56 + i * 44, transform: 'translate(50%,-50%)' }}
      />
    ));
  }
  if (kind === 'orbit') {
    return (
      <>
        <span className="absolute right-[6%] top-[8%] h-36 w-36 rounded-full border border-dashed border-green-300/30 transition-transform duration-700 group-hover:rotate-45" />
        <span className="absolute right-[22%] top-[6%] h-3 w-3 rounded-full bg-greenAccent shadow-[0_0_18px_rgba(34,197,94,0.9)]" />
        <span className="absolute right-[4%] top-[38%] h-2 w-2 rounded-full bg-cyanAccent shadow-[0_0_14px_rgba(0,212,255,0.9)]" />
      </>
    );
  }
  if (kind === 'shapes') {
    return (
      <>
        <span className="absolute right-[14%] top-[14%] h-14 w-14 rotate-12 rounded-2xl border-2 border-violet-300/40 transition-transform duration-700 group-hover:rotate-45" />
        <span className="absolute right-[30%] top-[38%] h-9 w-9 rounded-full border-2 border-cyan-300/40 transition-transform duration-700 group-hover:-translate-y-2" />
        <span className="absolute right-[8%] top-[48%] h-0 w-0 border-x-[18px] border-b-[30px] border-x-transparent border-b-violet-300/30 transition-transform duration-700 group-hover:translate-y-1" />
      </>
    );
  }
  if (kind === 'cards') {
    return [0, 1, 2].map((i) => (
      <span
        key={i}
        className="absolute top-[14%] h-20 w-14 rounded-xl border border-rose-200/25 bg-white/5 shadow-xl transition-transform duration-700 group-hover:-translate-y-2"
        style={{ right: `${10 + i * 11}%`, transform: `rotate(${-8 + i * 8}deg)`, transitionDelay: `${i * 50}ms` }}
      />
    ));
  }
  return null;
}

export default function ProjectPlaceholder({ title, large = false, subtitle }) {
  const scene = SCENES[title] ?? FALLBACK;
  const { Icon } = scene;
  return (
    <div aria-hidden="true" className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${scene.gradient}`}>
      <div className="absolute inset-0 bg-pattern-grid opacity-60" />
      <div className={`absolute -left-12 -top-12 h-52 w-52 rounded-full blur-3xl ${scene.glowA} transition-transform duration-700 group-hover:scale-125`} />
      <div className={`absolute -bottom-16 -right-8 h-52 w-52 rounded-full blur-3xl ${scene.glowB} transition-transform duration-700 group-hover:scale-110`} />
      <Motif kind={scene.motif} />

      <Icon
        className={`absolute -right-4 bottom-2 text-white/10 transition-all duration-700 group-hover:-translate-y-2 group-hover:text-white/15 ${large ? 'h-44 w-44' : 'h-32 w-32'}`}
        strokeWidth={1}
      />

      <div className="absolute left-5 top-5 right-5 sm:left-6 sm:top-6">
        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border shadow-lg backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg] ${scene.chip}`}>
          <Icon size={22} />
        </span>
        <p className={`mt-3 font-display font-bold leading-tight text-white drop-shadow ${large ? 'text-4xl' : 'text-2xl'}`}>
          {title}
        </p>
        <p className={`mt-1 font-mono text-xs font-semibold ${scene.accent}`}>
          {subtitle ?? ''}
        </p>
      </div>

      <div className={`absolute bottom-4 left-5 right-5 sm:left-6 sm:right-auto sm:w-[72%] rounded-2xl border border-white/15 bg-slate-950/70 p-3 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1.5 ${large ? 'sm:bottom-6 sm:p-4' : ''}`}>
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {scene.chips.map(({ Icon: ChipIcon, label }) => (
            <span key={label} className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-mono font-semibold ${scene.chip}`}>
              <ChipIcon size={11} /> {label}
            </span>
          ))}
        </div>
        <div className="space-y-1.5">
          {scene.rows.map((width, i) => (
            <div key={i} className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${scene.bar} transition-all duration-700 group-hover:brightness-125`}
                style={{ width: `${width}%`, transitionDelay: `${i * 60}ms` }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
