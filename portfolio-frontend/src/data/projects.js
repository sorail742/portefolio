// Projets du portfolio, du plus récent au plus ancien.
// Chaque description vient du dépôt GitHub réel du projet (README et stack).
// github / demo valent null quand il n'existe pas de lien public réel :
// les boutons correspondants sont alors masqués, jamais de lien mort.
export const projects = [
    {
        title: "Mizan",
        category: "mobile",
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
        category: "web",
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
        title: "Mon Grand Jour",
        category: "platform",
        badge: { fr: "Plateforme événements · prototype", en: "Events platform · prototype" },
        description: {
            fr: "Plateforme guinéenne des grands événements, mariage, anniversaire, baptême et fiançailles : choix des prestataires, invitations digitales avec RSVP, cadeaux à distance, cagnotte, budget et checklist.",
            en: "Guinean platform for major events, weddings, birthdays, baptisms and engagements: vendor selection, digital invitations with RSVP, remote gifts, money pool, budget and checklist.",
        },
        tech: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma"],
        github: null,
        demo: null,
        note: {
            fr: "Prototype fonctionnel, démo disponible sur demande.",
            en: "Working prototype, demo available on request.",
        },
        image: null,
        mobileImage: null
    },
    {
        title: "Pépé Shop",
        category: "platform",
        badge: { fr: "E-commerce mobile et API", en: "Mobile e-commerce and API" },
        description: {
            fr: "Plateforme e-commerce pour une boutique de vêtements : application mobile Flutter avec catalogue, panier persistant et suivi de commandes, API NestJS sécurisée, prix en francs guinéens et paiement à la livraison.",
            en: "E-commerce platform for a clothing shop: Flutter mobile app with catalogue, persistent cart and order tracking, secured NestJS API, prices in Guinean francs and cash on delivery.",
        },
        tech: ["Flutter", "Riverpod", "NestJS", "TypeScript", "PostgreSQL", "Prisma"],
        github: null,
        demo: null,
        note: {
            fr: "Projet en développement, démo disponible sur demande.",
            en: "Project in development, demo available on request.",
        },
        image: null,
        mobileImage: null
    },
    {
        title: "Canal+ Manager",
        category: "mobile",
        badge: { fr: "Application de gestion terrain", en: "Field management app" },
        description: {
            fr: "Application Flutter de gestion pour une activité Canal+ : clients, abonnements, décodeurs, installations, paiements, ventes, réparations et rapports, avec base locale SQLite, notifications et graphiques de tableau de bord.",
            en: "Flutter management app for a Canal+ business: customers, subscriptions, decoders, installations, payments, sales, repairs and reports, with a local SQLite database, notifications and dashboard charts.",
        },
        tech: ["Flutter", "Dart", "Riverpod", "SQLite", "Drift"],
        github: "https://github.com/sorail742/canal",
        demo: null,
        image: null,
        mobileImage: null
    },
    {
        title: "Marka",
        category: "web",
        badge: { fr: "Studio de création de marque", en: "Brand creation studio" },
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
        category: "platform",
        badge: { fr: "E-commerce agricole", en: "Agricultural e-commerce" },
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
        category: "platform",
        badge: { fr: "Plateforme d'intégration", en: "Integration platform" },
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
        category: "mobile",
        badge: { fr: "Application d'apprentissage", en: "Learning app" },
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
        category: "platform",
        badge: { fr: "Application de gestion", en: "Management application" },
        description: {
            fr: "Application de gestion au design soigné : notifications, rapports de litiges et tableau de bord exécutif pour piloter l'activité au quotidien.",
            en: "Management application with a polished design: notifications, dispute reports and an executive dashboard to run day-to-day operations.",
        },
        tech: ["React", "Tailwind CSS", "Node.js", "Socket.io", "PostgreSQL"],
        github: "https://github.com/sorail742/bcaconnect",
        demo: null,
        image: "/projects-img/bcaconnect-desktop.png",
        mobileImage: "/projects-img/bcaconnect-mobile.png"
    }
];
