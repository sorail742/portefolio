// Domaines d'expertise : icône (lucide-react), titre, description et technologies
export const skills = [
    {
        icon: "Monitor",
        title: { fr: "Frontend", en: "Frontend" },
        description: { fr: "Interfaces réactives, accessibles et responsive.", en: "Responsive, accessible and reactive interfaces." },
        items: ["React", "Next.js", "Vite"],
    },
    {
        icon: "Smartphone",
        title: { fr: "Mobile", en: "Mobile" },
        description: { fr: "Applications Android et iOS avec une seule base de code.", en: "Android and iOS apps from a single codebase." },
        items: ["Flutter", "Dart"],
    },
    {
        icon: "Server",
        title: { fr: "Backend", en: "Backend" },
        description: { fr: "API REST, authentification et architecture modulaire.", en: "REST APIs, authentication and modular architecture." },
        items: ["Node.js", "NestJS"],
    },
    {
        icon: "Database",
        title: { fr: "Bases de données", en: "Databases" },
        description: { fr: "Modélisation relationnelle, requêtes performantes.", en: "Relational modelling, efficient queries." },
        items: ["PostgreSQL", "MySQL"],
    },
];

// Liste à plat de toutes les technologies (chiffres clés du Hero)
export const allTechnologies = [...new Set(skills.flatMap((domain) => domain.items))];
