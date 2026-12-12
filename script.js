
const translations = {
    fr: {
        // Navigation
        home: "Accueil",
        about: "À propos",
        skills: "Compétences",
        projects: "Projets",
        experience: "Expériences",
        education: "Formation",
        certifications: "Certifications",
        contact: "Contact",

        // Accueil
        welcome: "PORTFOLIO PROFESSIONNEL & ACADÉMIQUE",
        subtitle: "Génie Industriel | Systèmes d'Information & Consulting",
        introduction: "Je m'intéresse à la transformation digitale, aux systèmes d'information et à l'analyse des données.",
        discover: "Découvrir mes projets",

        // À propos
        aboutTitle: "À propos de moi",
        aboutText: "Étudiante en dernière année du cycle ingénieur en Génie Industriel et Logistique, option Systèmes d'Information et Consulting à l'ENSA Tanger. En parallèle, je poursuis un cursus de cinq ans en Commerce International à l'ENCG Tanger. Cette double formation me permet d'aborder les problématiques des organisations sous un angle à la fois technique et business. Je m'intéresse particulièrement aux systèmes d'information, aux solutions ERP, à la transformation digitale, à l'analyse des données et à l'optimisation des processus métier.",

        // Titres des rubriques
        skillsTitle: "Compétences",
        projectsTitle: "Projets académiques",
        experienceTitle: "Expériences professionnelles",
        educationTitle: "Formation académique",
        certificationsTitle: "Certifications",
        contactTitle: "Me contacter",

        // Formation
        educationENSA: "École Nationale des Sciences Appliquées de Tanger (ENSA Tanger)",
        educationENSADegree: "Diplôme d'ingénieur d'État en Génie Industriel et Logistique",
        educationENSAOption: "Option : Systèmes d'Information et Consulting",

        educationENCG: "École Nationale de Commerce et de Gestion de Tanger (ENCG Tanger)",
        educationENCGDegree: "Programme Grande École - Commerce International",
        educationENCGLevel: "Programme de cinq ans. Niveau actuel : Bac+3.",

        // Contact et pied de page
        contactText: "N'hésitez pas à me contacter pour échanger sur des opportunités académiques et professionnelles.",
        footer: "© 2026 Firdaous EL BALLOUTY. Tous droits réservés."
    },

    en: {
        // Navigation
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        education: "Education",
        certifications: "Certifications",
        contact: "Contact",

        // Home
        welcome: "PROFESSIONAL & ACADEMIC PORTFOLIO",
        subtitle: "Industrial Engineering | Information Systems & Consulting",
        introduction: "I am interested in digital transformation, information systems and data analytics.",
        discover: "Explore my projects",

        // About
        aboutTitle: "About Me",
        aboutText: "I am a final-year Industrial Engineering and Logistics student, specializing in Information Systems and Consulting at ENSA Tangier. Alongside this, I am pursuing a five-year degree program in International Business at ENCG Tangier. This dual academic background allows me to approach organizational challenges from both technical and business perspectives. My main interests include information systems, ERP solutions, digital transformation, data analytics and business process optimization.",

        // Section titles
        skillsTitle: "Skills",
        projectsTitle: "Academic Projects",
        experienceTitle: "Professional Experience",
        educationTitle: "Education",
        certificationsTitle: "Certifications",
        contactTitle: "Contact Me",

        // Education
        educationENSA: "National School of Applied Sciences of Tangier (ENSA Tangier)",
        educationENSADegree: "State Engineering Degree in Industrial Engineering and Logistics",
        educationENSAOption: "Specialization: Information Systems and Consulting",

        educationENCG: "National School of Business and Management of Tangier (ENCG Tangier)",
        educationENCGDegree: "Grande École Program - International Business",
        educationENCGLevel: "Five-year program. Current academic level: Bac+3.",

        // Contact and footer
        contactText: "Feel free to contact me to discuss academic and professional opportunities.",
        footer: "© 2026 Firdaous EL BALLOUTY. All rights reserved."
    }
};


// Langue initiale
let currentLanguage = "fr";


// Affichage de la formation
function displayEducation(language) {
    const educationContent = document.getElementById("education-content");

    educationContent.innerHTML = `
        <div class="education-card">
            <h3>${translations[language].educationENSA}</h3>
            <p class="education-date">2021 - 2027</p>
            <p>${translations[language].educationENSADegree}</p>
            <p>${translations[language].educationENSAOption}</p>
        </div>

        <div class="education-card">
            <h3>${translations[language].educationENCG}</h3>
            <p class="education-date">2022 - 2028</p>
            <p>${translations[language].educationENCGDegree}</p>
            <p>${translations[language].educationENCGLevel}</p>
        </div>
    `;
}


// Mise à jour de la langue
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

    displayEducation(language);

    document.documentElement.lang = language;

    languageButton.textContent = language === "fr" ? "EN" : "FR";
}


// Changement de langue au clic
languageButton.addEventListener("click", function () {
    const newLanguage = currentLanguage === "fr" ? "en" : "fr";
    updateLanguage(newLanguage);
});


// Initialisation
updateLanguage("fr");
