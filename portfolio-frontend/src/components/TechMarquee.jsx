import React from 'react';

// Bandeau défilant des technologies réelles du portfolio.
// Défilement en transform uniquement, coupé si animations réduites,
// pause au survol. La copie est décorative (aria-hidden).
const TECHS = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'Flutter', 'Dart',
  'PostgreSQL', 'Prisma', 'MongoDB', 'SQLite', 'Tailwind CSS', 'Socket.io', 'n8n',
];

export default function TechMarquee() {
  const row = [...TECHS, ...TECHS];
  return (
    <div className="relative overflow-hidden border-y border-slate-800/80 bg-slate-900/40 py-4" aria-label={TECHS.join(', ')}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0a0f1e] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0a0f1e] to-transparent" />
      <div className="tech-marquee flex w-max items-center gap-10 pr-10">
        {row.map((tech, i) => (
          <span key={i} aria-hidden={i >= TECHS.length} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm font-semibold text-slate-400">
            {tech}
            <span className="h-1.5 w-1.5 rounded-full bg-cyanAccent/70 shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
