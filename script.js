
/* ========================================
   FIRDAOUS EL BALLOUTY - PORTFOLIO
   Bilingual System: English / French
======================================== */

// 1. TRANSLATIONS

const translations = {

    en: {
        home: "Home",
        about: "About",
        projects: "Projects",
        contact: "Contact",

        subtitle: "Industrial Engineering | Information Systems & Consulting",

        introduction:
            "Welcome to my professional and academic portfolio.",

        aboutTitle: "About Me",
        projectsTitle: "My Projects",
        contactTitle: "Contact",

        footer: "© 2026 Firdaous EL BALLOUTY. All rights reserved."
    },

    fr: {
        home: "Accueil",
        about: "À propos",
        projects: "Projets",
        contact: "Contact",

        subtitle: "Génie Industriel | Systèmes d'Information & Consulting",

        introduction:
            "Bienvenue sur mon portfolio professionnel et académique.",

        aboutTitle: "À propos de moi",
        projectsTitle: "Mes projets",
        contactTitle: "Contact",

        footer: "© 2026 Firdaous EL BALLOUTY. Tous droits réservés."
    }
};


// 2. CURRENT LANGUAGE

let currentLanguage = "fr";


// 3. LANGUAGE ELEMENTS

const languageButton = document.getElementById("language-toggle");


// 4. APPLY TRANSLATIONS

function updateLanguage(language) {

    if (!translations[language]) {
        return;
    }

    currentLanguage = language;

    const text = translations[language];

    // Navigation menu
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks[0].textContent = text.home;
    navLinks[1].textContent = text.about;
    navLinks[2].textContent = text.projects;
    navLinks[3].textContent = text.contact;

    // Home section
    document.querySelector("#home h2").textContent = text.subtitle;

    document.querySelector("#home p").textContent =
        text.introduction;

    // Other sections
    document.querySelector("#about h2").textContent =
        text.aboutTitle;

    document.querySelector("#projects h2").textContent =
        text.projectsTitle;

    document.querySelector("#contact h2").textContent =
        text.contactTitle;

    // Footer
    document.querySelector("footer p").textContent =
        text.footer;

    // HTML language attribute
    document.documentElement.lang = language;

    // Button label
    languageButton.textContent =
        language === "en" ? "FR" : "EN";
}


// 5. LANGUAGE BUTTON EVENT

languageButton.addEventListener("click", function () {

    const newLanguage =
        currentLanguage === "en" ? "fr" : "en";

    updateLanguage(newLanguage);

});


// 6. INITIALIZE WEBSITE

updateLanguage("fr");
