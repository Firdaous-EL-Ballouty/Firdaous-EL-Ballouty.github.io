
const translations = {
    fr: {
        home: "Accueil",
        about: "À propos",
        skills: "Compétences",
        projects: "Projets",
        experience: "Expériences",
        education: "Formation",
        certifications: "Certifications",
        contact: "Contact",

        welcome: "PORTFOLIO PROFESSIONNEL & ACADÉMIQUE",
        subtitle: "Génie Industriel | Systèmes d'Information & Consulting",
        introduction: "Je m'intéresse à la transformation digitale, aux systèmes d'information et à l'analyse des données.",
        discover: "Découvrir mes projets",

        aboutTitle: "À propos de moi",
        aboutText: "Étudiante en dernière année du cycle ingénieur en Génie Industriel et Logistique, option Systèmes d'Information et Consulting à l'ENSA Tanger. Je m'intéresse aux ERP, à l'optimisation des processus et à la transformation digitale des organisations.",

        skillsTitle: "Compétences",
        projectsTitle: "Projets académiques",
        experienceTitle: "Expériences professionnelles",
        educationTitle: "Formation académique",
        certificationsTitle: "Certifications",
        contactTitle: "Me contacter",
        contactText: "N'hésitez pas à me contacter pour échanger sur des opportunités académiques et professionnelles.",

        footer: "© 2026 Firdaous EL BALLOUTY. Tous droits réservés."
    },

    en: {
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        education: "Education",
        certifications: "Certifications",
        contact: "Contact",

        welcome: "PROFESSIONAL & ACADEMIC PORTFOLIO",
        subtitle: "Industrial Engineering | Information Systems & Consulting",
        introduction: "I am interested in digital transformation, information systems and data analytics.",
        discover: "Explore my projects",

        aboutTitle: "About Me",
        aboutText: "Final-year Industrial Engineering and Logistics student, specializing in Information Systems and Consulting at ENSA Tangier. My interests include ERP systems, business process optimization and organizational digital transformation.",

        skillsTitle: "Skills",
        projectsTitle: "Academic Projects",
        experienceTitle: "Professional Experience",
        educationTitle: "Education",
        certificationsTitle: "Certifications",
        contactTitle: "Contact Me",
        contactText: "Feel free to contact me to discuss academic and professional opportunities.",

        footer: "© 2026 Firdaous EL BALLOUTY. All rights reserved."
    }
};

let currentLanguage = "fr";

const languageButton = document.getElementById("language-toggle");

function updateLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    document.documentElement.lang = language;

    languageButton.textContent = language === "fr" ? "EN" : "FR";
}

languageButton.addEventListener("click", function () {
    const newLanguage = currentLanguage === "fr" ? "en" : "fr";
    updateLanguage(newLanguage);
});

updateLanguage("fr");
