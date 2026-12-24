import React, { forwardRef } from 'react';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n/LanguageContext';

// CV dans l'organisation simple du vrai CV de Sory (PDF envoyé le 24 décembre 2026) :
// feuille blanche, bleu nuit et noir, en-tête deux côtés, titres de section centrés,
// une colonne, puis formation et langues en deux colonnes. Aucun décor superflu.
const NAVY = '#123a6d';
const TEXT = '#111111';
const FONT = '"Inter Variable", Arial, sans-serif';

const content = {
  fr: {
    role: 'DÉVELOPPEUR FULL-STACK | ÉTUDIANT EN INFORMATIQUE',
    location: 'Labé, Guinée',
    sections: {
      profile: 'PROFIL',
      skills: 'COMPÉTENCES TECHNIQUES',
      experience: 'EXPÉRIENCES',
      projects: 'PROJETS SÉLECTIONNÉS',
      education: 'FORMATION & CERTIFICATIONS',
      languages: "LANGUES & CENTRES D'INTÉRÊT",
    },
    profileText:
      "Étudiant en 3e année de Licence Informatique à l'Université de Labé et développeur Full-Stack, avec une expérience en développement d'applications web et d'API. J'interviens sur la conception d'interfaces, la logique métier, l'intégration de bases de données et l'amélioration d'applications. Rigoureux, curieux et autonome, je souhaite contribuer à des projets concrets et approfondir mes compétences en architecture logicielle, sécurité et systèmes connectés.",
    skills: [
      ['Frontend', 'React, Next.js'],
      ['Backend', 'Node.js, NestJS'],
      ['Mobile', 'Flutter, Dart'],
      ['Bases de données', 'PostgreSQL, MySQL'],
    ],
    experiences: [
      {
        title: 'Développeur Full-Stack ELNEX (stage)',
        period: '13 juillet au 15 octobre 2026',
        bullets: [
          "Participation au développement d'applications et de services backend.",
          'Travail avec Node.js, NestJS, Next.js et PostgreSQL.',
          "Utilisation de Git/GitLab et contribution à l'organisation du code via des branches de fonctionnalités.",
        ],
      },
      {
        title: 'Développeur Full-Stack freelance',
        period: '',
        bullets: [
          "Conception, développement et maintenance d'applications web avec React et Node.js.",
          "Développement d'API modulaires avec NestJS et intégration de bases de données.",
          'Déploiement, mises à jour et amélioration des performances.',
        ],
      },
    ],
    projects: [
      ['Cultivateur Market', 'Marketplace reliant producteurs locaux et acheteurs : gestion des produits et des stocks, panier et parcours de paiement.'],
      ['Marka', "Génération de noms, signatures et logos d'entreprise, avec studio de création, historique et exports."],
      ['BCAConnect', "Gestion d'entreprise : notifications, suivi des litiges et tableau de bord."],
    ],
    education: [
      'Licence Informatique, Université de Labé, 2024-2027',
      'Intelligence Artificielle et apprentissage automatique, IndabaX Guinée, Université de Labé, du 12 au 14 nov 2026',
      'Formation Full-Stack React, Node.js, MongoDB, Simplon, Université de Labé, Vacances 2025',
      'Attestation Bases de la sécurité informatique, Orange Digital, Juin 2025',
      'Formation Cybersécurité & analyse de données, Avril 2026',
    ],
    languages: [
      'Français, Malinké',
      'Veille technologique',
      'Open source',
      'DevOps et infrastructures informatiques',
      'Data Engineering',
      'Intelligence artificielle et Machine Learning',
      'Développement logiciel et architecture applicative',
    ],
  },
  en: {
    role: 'FULL-STACK DEVELOPER | COMPUTER SCIENCE STUDENT',
    location: 'Labé, Guinea',
    sections: {
      profile: 'PROFILE',
      skills: 'TECHNICAL SKILLS',
      experience: 'EXPERIENCE',
      projects: 'SELECTED PROJECTS',
      education: 'EDUCATION & CERTIFICATIONS',
      languages: 'LANGUAGES & INTERESTS',
    },
    profileText:
      'Third-year Computer Science undergraduate at the University of Labé and Full-Stack developer, with experience building web applications and APIs. I work on interface design, business logic, database integration and application improvement. Rigorous, curious and autonomous, I want to contribute to concrete projects and deepen my skills in software architecture, security and connected systems.',
    skills: [
      ['Frontend', 'React, Next.js'],
      ['Backend', 'Node.js, NestJS'],
      ['Mobile', 'Flutter, Dart'],
      ['Databases', 'PostgreSQL, MySQL'],
    ],
    experiences: [
      {
        title: 'Full-Stack Developer, ELNEX (internship)',
        period: '13 July to 15 October 2026',
        bullets: [
          'Contributed to the development of applications and backend services.',
          'Worked with Node.js, NestJS, Next.js and PostgreSQL.',
          'Used Git/GitLab and contributed to code organisation through feature branches.',
        ],
      },
      {
        title: 'Freelance Full-Stack Developer',
        period: '',
        bullets: [
          'Design, development and maintenance of web applications with React and Node.js.',
          'Development of modular APIs with NestJS and database integration.',
          'Deployment, updates and performance improvement.',
        ],
      },
    ],
    projects: [
      ['Cultivateur Market', 'Marketplace connecting local producers and buyers: product and stock management, cart and checkout flow.'],
      ['Marka', 'Business name, signature and logo generation, with a creation studio, history and exports.'],
      ['BCAConnect', 'Business management: notifications, dispute tracking and dashboard.'],
    ],
    education: [
      'Computer Science degree, University of Labé, 2024-2027',
      'Artificial Intelligence and Machine Learning, IndabaX Guinea, University of Labé, 12 to 14 Nov 2026',
      'Full-Stack training React, Node.js, MongoDB, Simplon, University of Labé, Summer 2025',
      'IT Security Fundamentals certificate, Orange Digital, June 2025',
      'Cybersecurity & Data Analysis training, April 2026',
    ],
    languages: [
      'French, Malinke',
      'Technology watch',
      'Open source',
      'DevOps and IT infrastructure',
      'Data Engineering',
      'Artificial intelligence and Machine Learning',
      'Software development and application architecture',
    ],
  },
};

function SectionTitle({ children }) {
  return (
    <h2
      style={{
        fontFamily: FONT, fontSize: '14px', fontWeight: 800, letterSpacing: '0.4px',
        textTransform: 'uppercase', textAlign: 'center', color: NAVY, margin: '0 0 8px 0',
      }}
    >
      {children}
    </h2>
  );
}

const body = { fontSize: '11.5px', lineHeight: 1.55, margin: 0 };
const list = { ...body, paddingLeft: '18px', margin: 0 };
const linkStyle = { color: TEXT, textDecoration: 'none' };

const CV = forwardRef((props, ref) => {
  const { lang } = useLanguage();
  const c = content[lang] ?? content.fr;

  return (
    <div
      ref={ref}
      className="cv-sheet"
      style={{
        width: '100%', maxWidth: '210mm', backgroundColor: '#ffffff', fontFamily: FONT, color: TEXT,
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', margin: '0 auto', overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* En-tête : nom et métier à gauche, coordonnées à droite */}
      <header className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start" style={{ marginBottom: '18px' }}>
        <div>
          <h1 style={{ fontFamily: FONT, fontSize: '36px', fontWeight: 900, letterSpacing: '0.2px', color: NAVY, margin: 0, lineHeight: 1.05 }}>
            SORY KEITA
          </h1>
          <p style={{ fontSize: '13px', fontWeight: 700, color: TEXT, margin: '8px 0 0 0' }}>{c.role}</p>
        </div>
        <address className="sm:text-right" style={{ fontStyle: 'normal', fontSize: '11.5px', lineHeight: 1.7, flexShrink: 0 }}>
          {c.location}
          <br />
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} style={linkStyle}>{profile.phone}</a>
          <br />
          <a href={`mailto:${profile.email}`} style={linkStyle}>{profile.email}</a>
          <br />
          GitHub :{' '}
          <a href={profile.socials.github} target="_blank" rel="noreferrer" style={linkStyle}>github.com/sorail742</a>
        </address>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <section>
          <SectionTitle>{c.sections.profile}</SectionTitle>
          <p style={body}>{c.profileText}</p>
        </section>

        <section>
          <SectionTitle>{c.sections.skills}</SectionTitle>
          <ul style={list}>
            {c.skills.map(([label, items]) => (
              <li key={label}><strong>{label} :</strong> {items}</li>
            ))}
          </ul>
        </section>

        <section>
          <SectionTitle>{c.sections.experience}</SectionTitle>
          {c.experiences.map((exp) => (
            <div key={exp.title} style={{ marginBottom: '10px' }}>
              <h3 style={{ fontFamily: FONT, fontSize: '12.5px', fontWeight: 700, color: TEXT, margin: '0 0 4px 0' }}>
                {exp.title}
                {exp.period ? <span style={{ fontWeight: 400 }}> — {exp.period}</span> : null}
              </h3>
              <ul style={list}>
                {exp.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <SectionTitle>{c.sections.projects}</SectionTitle>
          {c.projects.map(([name, desc]) => (
            <p key={name} style={{ ...body, marginBottom: '6px' }}>
              <strong>{name}</strong> — {desc}
            </p>
          ))}
        </section>

        {/* Bas en deux colonnes sur bureau, une colonne sur mobile */}
        <div className="grid gap-6 sm:grid-cols-2">
          <section>
            <SectionTitle>{c.sections.education}</SectionTitle>
            <ul style={list}>
              {c.education.map((item) => <li key={item} style={{ marginBottom: '4px' }}>{item}</li>)}
            </ul>
          </section>
          <section>
            <SectionTitle>{c.sections.languages}</SectionTitle>
            <ul style={list}>
              {c.languages.map((item) => <li key={item} style={{ marginBottom: '4px' }}>{item}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
});

export default CV;
