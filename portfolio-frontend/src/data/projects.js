// Projets du portfolio, du plus récent au plus ancien.
// github / demo valent null quand il n'existe pas de lien public réel :
// les boutons correspondants sont alors masqués, jamais de lien mort.
export const projects = [
    {
        title: "Mizan",
        badge: { fr: "Application mobile · hors connexion", en: "Mobile app · offline-first" },
        description: {
            fr: "Application de gestion de stock et de comptabilité 100 % hors connexion pour les commerces et les pharmacies en Guinée : caisse, produits, stock, clients et rapports, sans dépendre d'internet.",
            en: "Fully offline stock management and accounting app for shops and pharmacies in Guinea: point of sale, products, inventory, customers and reports, with no internet required.",
        },
        tech: ["Flutter", "Dart", "SQLite"],
        github: null,
        demo: null,
        note: {
            fr: "Application en développement actif, démo disponible sur demande.",
            en: "App in active development, demo available on request.",
        },
        image: null,
        mobileImage: null
    },
    {
        title: "Projekta",
        badge: { fr: "Site vitrine · en ligne", en: "Showcase website · live" },
        description: {
            fr: "Site vitrine d'une entreprise numérique à Conakry : développement web et mobile, design et formation en Guinée, avec animations soignées et pages pensées pour convertir les visiteurs en clients.",
            en: "Showcase website for a digital company in Conakry: web and mobile development, design and training in Guinea, with polished animations and pages built to turn visitors into clients.",
        },
        tech: ["Next.js", "TypeScript", "Tailwind CSS"],
        github: "https://github.com/sorail742/projekta",
        demo: "https://projekta-neon.vercel.app",
        image: null,
        mobileImage: null
    },
    {
        title: "Marka",
        description: {
            fr: "Générateur de logo, de signature et de nom d'entreprise, avec un studio de création complet : formats, groupes, historique et exports.",
            en: "Logo, signature and business-name generator with a full creation studio: formats, groups, history and exports.",
        },
        tech: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
        github: "https://github.com/sorail742/logo-frontend",
        demo: null,
        image: null,
        mobileImage: null
    },
    {
        title: "Cultivateur Market",
        description: {
            fr: "Plateforme e-commerce qui connecte directement les producteurs locaux aux consommateurs : gestion d'inventaire, paniers et paiements sécurisés.",
            en: "E-commerce platform connecting local farmers directly with consumers: inventory management, shopping carts and secure payments.",
        },
        tech: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Socket.io"],
        github: null,
        demo: null,
        image: "/projects-img/cultivateur-desktop.png",
        mobileImage: "/projects-img/cultivateur-mobile.png"
    },
    {
        title: "MigrantConnect",
        description: {
            fr: "Plateforme d'intégration pour les migrants : ressources utiles, communauté d'entraide et offres d'emploi locales, avec un support multilingue.",
            en: "Integration platform for migrants: useful resources, a mutual-help community and local job offers, with multilingual support.",
        },
        tech: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Socket.io"],
        github: null,
        demo: null,
        image: "/projects-img/migrantconnect-desktop.png",
        mobileImage: "/projects-img/migrantconnect-mobile.png"
    },
    {
        title: "CodeMaster",
        description: {
            fr: "Plateforme d'apprentissage numérique qui aide les étudiants à maîtriser les langages de programmation grâce à des leçons interactives.",
            en: "Digital learning platform that helps students master programming languages through interactive lessons.",
        },
        tech: ["Flutter", "Dart", "Node.js", "MongoDB", "Socket.io"],
        github: null,
        demo: null,
        image: null,
        mobileImage: null
    },
    {
        title: "BCAConnect",
        description: {
            fr: "Application de gestion au design soigné : notifications, rapports de litiges et tableau de bord exécutif pour piloter l'activité au quotidien.",
            en: "Management application with a polished design: notifications, dispute reports and an executive dashboard to run day-to-day operations.",
        },
        tech: ["React", "Tailwind CSS", "Node.js", "Socket.io", "PostgreSQL"],
        github: null,
        demo: null,
        image: "/projects-img/bcaconnect-desktop.png",
        mobileImage: "/projects-img/bcaconnect-mobile.png"
    }
];
