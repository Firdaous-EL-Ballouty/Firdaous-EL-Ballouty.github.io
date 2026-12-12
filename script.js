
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


// ==========================================
// COMPÉTENCES
// ==========================================

const skillsData = {
    fr: [
        {
            title: "01. Conseil SI et processus métiers",
            items: [
                "Analyse des besoins et analyse fonctionnelle",
                "Étude Fit-Gap",
                "Modélisation des processus avec BPMN",
                "Analyse et optimisation des processus",
                "Processus métiers : Purchase-to-Pay (P2P) et Order-to-Cash (O2C)",
                "Stratégies de production : Make-to-Order (MTO) et Make-to-Stock (MTS)"
            ]
        },
        {
            title: "02. ERP et transformation digitale",
            items: [
                "Odoo 18 et Odoo 20",
                "Étude et intégration de modules Odoo Community Association (OCA) et de développements spécifiques",
                "Intégration d'agents d'intelligence artificielle dans Odoo",
                "SAP S/4HANA, SAP Fiori et SAP GUI : pratique des modules MM, SD, PP et FI",
                "Migration et reprise de données",
                "Échanges de données via IDoc"
            ]
        },
        {
            title: "03. Data Analytics, programmation et intelligence artificielle",
            items: [
                "Programmation : Python et SQL",
                "Analyse et traitement des données : Pandas, Excel, VBA et SPSS",
                "Data visualisation et Business Intelligence : Power BI",
                "Machine Learning et Deep Learning",
                "Computer Vision et analyse d'images",
                "Intelligence artificielle générative et agents IA"
            ]
        },
        {
            title: "04. Génie industriel, optimisation et amélioration continue",
            items: [
                "Lean Management et amélioration continue",
                "Méthodes : 5S, VSM et Kaizen",
                "Analyse des risques et des défaillances : AMDEC",
                "Optimisation des processus et des ressources",
                "Modélisation, simulation et aide à la décision"
            ]
        },
        {
            title: "05. Gestion de projet et outils collaboratifs",
            items: [
                "Planification et suivi de projet",
                "Méthodes Agile et Scrum",
                "Gestion des tâches et suivi avec Jira",
                "Planification avec Microsoft Project",
                "Coordination des activités et suivi des livrables"
            ]
        },
        {
            title: "06. Communication, animation et présentation",
            items: [
                "Communication professionnelle et interpersonnelle",
                "Animation d'échanges avec des intervenants et différents publics",
                "Conduite d'entretiens et de discussions",
                "Prise de parole en public",
                "Création de supports de présentation avec PowerPoint et Canva"
            ]
        }
    ],

    en: [
        {
            title: "01. Information Systems Consulting & Business Processes",
            items: [
                "Requirements gathering and functional analysis",
                "Fit-Gap analysis",
                "Business process modeling with BPMN",
                "Business process analysis and optimization",
                "Business processes: Purchase-to-Pay (P2P) and Order-to-Cash (O2C)",
                "Production strategies: Make-to-Order (MTO) and Make-to-Stock (MTS)"
            ]
        },
        {
            title: "02. ERP & Digital Transformation",
            items: [
                "Odoo 18 and Odoo 20",
                "Study and integration of Odoo Community Association (OCA) modules and custom developments",
                "Integration of AI agents into Odoo",
                "SAP S/4HANA, SAP Fiori and SAP GUI: hands-on practice with MM, SD, PP and FI modules",
                "Data migration and data loading",
                "Data exchange through IDocs"
            ]
        },
        {
            title: "03. Data Analytics, Programming & Artificial Intelligence",
            items: [
                "Programming: Python and SQL",
                "Data analysis and processing: Pandas, Excel, VBA and SPSS",
                "Data visualization and Business Intelligence: Power BI",
                "Machine Learning and Deep Learning",
                "Computer Vision and image analysis",
                "Generative AI and AI agents"
            ]
        },
        {
            title: "04. Industrial Engineering, Optimization & Continuous Improvement",
            items: [
                "Lean Management and continuous improvement",
                "Methods: 5S, VSM and Kaizen",
                "Risk and failure analysis: FMEA",
                "Process and resource optimization",
                "Modeling, simulation and decision support"
            ]
        },
        {
            title: "05. Project Management & Collaborative Tools",
            items: [
                "Project planning and monitoring",
                "Agile and Scrum methodologies",
                "Task management and tracking with Jira",
                "Project planning with Microsoft Project",
                "Activity coordination and deliverable tracking"
            ]
        },
        {
            title: "06. Communication, Event Hosting & Presentation",
            items: [
                "Professional and interpersonal communication",
                "Hosting discussions with speakers and diverse audiences",
                "Conducting interviews and discussions",
                "Public speaking",
                "Presentation design with PowerPoint and Canva"
            ]
        }
    ]
};


// ==========================================
// AFFICHAGE DES COMPÉTENCES
// ==========================================

function displaySkills(language) {
    const skillsContent = document.getElementById("skills-content");

    skillsContent.innerHTML = skillsData[language].map(category => `
        <div class="skill-card">
            <h3>${category.title}</h3>
            <ul>
                ${category.items.map(item => `<li>${item}</li>`).join("")}
            </ul>
        </div>
    `).join("");
}


// ==========================================
// AFFICHAGE DE LA FORMATION
// ==========================================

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


// ==========================================
// GESTION DE LA LANGUE
// ==========================================

let currentLanguage = "fr";

const languageButton = document.getElementById("language-toggle");

function updateLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;

    // Traduction des éléments statiques
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    // Affichage des contenus dynamiques
    displaySkills(language);
    displayEducation(language);

    // Mise à jour de la langue du document
    document.documentElement.lang = language;

    // Mise à jour du bouton
    languageButton.textContent = language === "fr" ? "EN" : "FR";
}


// ==========================================
// ÉVÉNEMENT DU BOUTON DE LANGUE
// ==========================================

languageButton.addEventListener("click", function () {
    const newLanguage = currentLanguage === "fr" ? "en" : "fr";
    updateLanguage(newLanguage);
});


// ==========================================
// INITIALISATION DU SITE
// ==========================================

updateLanguage("fr");
