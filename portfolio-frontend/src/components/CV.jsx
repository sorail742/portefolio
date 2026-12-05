import React, { forwardRef } from 'react';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { education } from '../data/education';
import { profile } from '../data/profile';

// CV classique, une colonne, noir sur blanc : lisible par les recruteurs et les ATS.
// Aucune icône, aucun cercle, aucune couleur, aucun trait décoratif.
const TEXT = '#1f2937';
const HEADING = '#111827';
const MUTED = '#4b5563';
const FONT = '"Inter Variable", Arial, sans-serif';

// Projets mis en avant dans le CV, avec un résumé court
const cvProjects = {
  Marka: "Générateur de logo, de signature et de nom d'entreprise, avec studio de création (25 formats, groupes, historique) et exports.",
  'Cultivateur Market': "Marketplace reliant producteurs locaux et consommateurs : gestion d'inventaire, panier et paiements sécurisés.",
  BCAConnect: "Application de gestion d'entreprise : notifications, rapports de litiges et tableau de bord exécutif.",
};

const languages = [
  { name: 'Français', level: 'courant' },
  { name: 'Malinké', level: 'natif' },
];

const interests = ['Veille technologique', 'Open source', 'Systèmes embarqués', 'DevOps', 'Data'];

function SectionTitle({ children }) {
  return (
    <h2 style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 800, letterSpacing: '0.5px', textTransform: 'uppercase', color: HEADING, margin: 0 }}>
      {children}
    </h2>
  );
}

const linkStyle = { color: TEXT, textDecoration: 'none' };

const CV = forwardRef((props, ref) => (
  <div
    ref={ref}
    className="cv-sheet"
    style={{
      width: '210mm', height: '297mm', backgroundColor: '#ffffff', fontFamily: FONT, color: TEXT,
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', margin: '0 auto', overflow: 'hidden',
      boxSizing: 'border-box', padding: '32px 44px',
    }}
  >
    {/* En-tête : nom, titre, disponibilité et photo rectangulaire */}
    <header style={{ display: 'flex', justifyContent: 'space-between', gap: '24px', marginBottom: '16px' }}>
      <div>
        <h1 style={{ fontFamily: FONT, fontSize: '32px', fontWeight: 900, letterSpacing: '-0.5px', color: HEADING, margin: 0, lineHeight: 1.05 }}>Sory KEITA</h1>
        <p style={{ fontSize: '15px', fontWeight: 600, color: MUTED, margin: '6px 0 10px 0' }}>Développeur Full-Stack &amp; Mobile</p>
        <p style={{ fontSize: '11.5px', color: TEXT, margin: 0 }}>Disponible : emploi (CDI / CDD), missions freelance, stage</p>
      </div>
      <img src="/profile.png" alt="Sory Keita" style={{ width: '92px', height: '112px', objectFit: 'cover', flexShrink: 0 }} />
    </header>

    {/* Coordonnées : texte simple, sans icônes */}
    <p style={{ fontSize: '11px', color: MUTED, margin: '0 0 20px 0', lineHeight: 1.6 }}>
      <a href={`mailto:${profile.email}`} style={linkStyle}>{profile.email}</a>
      {' | '}{profile.phone}
      {' | '}{profile.location.fr}
      {' | '}<a href={profile.socials.github} style={linkStyle}>github.com/sorail742</a>
      {' | '}<a href="https://portefolio-six-chi.vercel.app/" style={linkStyle}>portefolio-six-chi.vercel.app</a>
    </p>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <section>
        <SectionTitle>Profil</SectionTitle>
        <p style={{ fontSize: '11.5px', lineHeight: 1.6, margin: '8px 0 0 0' }}>
          Développeur Full-Stack &amp; Mobile autodidacte, étudiant en <strong>3ème année de Licence Informatique</strong> à l'Université de Labé.
          Je conçois des applications web et mobiles complètes, de l'interface React ou Flutter jusqu'à l'API Node.js et la base de données,
          dans des domaines variés : santé, agriculture, gestion d'entreprise. Je cherche à mettre ces compétences au service d'une équipe
          ou de vos projets, en poste, en freelance ou en stage.
        </p>
      </section>

      <section>
        <SectionTitle>Compétences</SectionTitle>
        <div style={{ marginTop: '8px' }}>
          {skills.map((domain) => (
            <p key={domain.title.fr} style={{ fontSize: '11.5px', lineHeight: 1.6, margin: '0 0 4px 0' }}>
              <strong style={{ color: HEADING }}>{domain.title.fr} : </strong>{domain.items.join(', ')}
            </p>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>Expérience</SectionTitle>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '8px' }}>
          <h3 style={{ fontFamily: FONT, fontSize: '13px', fontWeight: 700, color: HEADING, margin: 0 }}>Développeur Full-Stack Freelance</h3>
          <span style={{ fontSize: '11px', fontWeight: 600, color: MUTED, whiteSpace: 'nowrap' }}>Depuis 2024</span>
        </div>
        <ul style={{ margin: '6px 0 0 0', paddingLeft: '16px', fontSize: '11.5px', lineHeight: 1.6 }}>
          <li>Conception, développement et maintenance d'applications web avec React et Node.js.</li>
          <li>API robustes et modulaires avec NestJS.</li>
          <li>Déploiement, mises à jour et optimisation des performances.</li>
        </ul>
      </section>

      <section>
        <SectionTitle>Projets récents</SectionTitle>
        {projects.filter((p) => cvProjects[p.title]).map((p) => (
          <div key={p.title} style={{ marginTop: '8px' }}>
            <h3 style={{ fontFamily: FONT, fontSize: '12.5px', fontWeight: 700, color: HEADING, margin: 0 }}>{p.title}</h3>
            <p style={{ fontSize: '11px', lineHeight: 1.55, margin: '2px 0 0 0' }}>{cvProjects[p.title]}</p>
          </div>
        ))}
      </section>

      <section>
        <SectionTitle>Formation &amp; Certifications</SectionTitle>
        {education.map((item) => (
          <div key={item.title.fr} style={{ marginTop: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'baseline' }}>
              <p style={{ fontSize: '11.5px', fontWeight: 700, color: HEADING, margin: 0 }}>{item.title.fr}</p>
              <span style={{ fontSize: '10.5px', fontWeight: 600, color: MUTED, whiteSpace: 'nowrap' }}>{item.date.fr ?? item.date}</span>
            </div>
            <p style={{ fontSize: '10.5px', color: MUTED, margin: '1px 0 0 0' }}>{item.place.fr}</p>
          </div>
        ))}
      </section>

      <section>
        <SectionTitle>Langues</SectionTitle>
        <p style={{ fontSize: '11.5px', lineHeight: 1.6, margin: '8px 0 0 0' }}>
          {languages.map((l) => `${l.name} (${l.level})`).join(', ')}
        </p>
      </section>

      <section>
        <SectionTitle>Centres d'intérêt</SectionTitle>
        <p style={{ fontSize: '11.5px', lineHeight: 1.6, margin: '8px 0 0 0' }}>{interests.join(', ')}</p>
      </section>
    </div>
  </div>
));

export default CV;
