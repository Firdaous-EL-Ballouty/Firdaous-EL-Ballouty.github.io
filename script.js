
// ==========================================
// TRADUCTIONS
// ==========================================

const translations = {
    fr: {
        home: "Accueil",
        about: "À propos",
        skills: "Compétences",
        projects: "Projets",
        experience: "Expériences",
        education: "Formation",
        certifications: "Certifications",
        navEngagements: "Engagements",
        engagementsEyebrow: "ENGAGEMENT ASSOCIATIF ET ÉVÉNEMENTIEL",
        engagementsTitle: "Engagements et activités extrascolaires",
        engagementsSubtitle: "Des expériences associatives, culturelles et événementielles.",
        contact: "Contact",

        welcome: "PORTFOLIO PROFESSIONNEL & ACADÉMIQUE",
        subtitle: "Génie Industriel | Systèmes d'Information & Consulting",
        introduction: "Je m'intéresse à la transformation digitale, aux systèmes d'information et à l'analyse des données.",
        discover: "Découvrir mes projets",
        downloadCV: "Télécharger mon CV",

        aboutTitle: "À propos de moi",
        aboutText: "Étudiante en dernière année du cycle ingénieur en Génie Industriel et Logistique, option Systèmes d'Information et Consulting à l'ENSA Tanger. En parallèle, je poursuis un cursus de cinq ans en Commerce International à l'ENCG Tanger. Cette double formation me permet d'aborder les problématiques des organisations sous un angle à la fois technique et business. Je m'intéresse particulièrement aux systèmes d'information, aux solutions ERP, à la transformation digitale, à l'analyse des données et à l'optimisation des processus métier.",

        skillsTitle: "Compétences",
        projectsTitle: "Projets académiques",
        experienceTitle: "Expériences professionnelles",
        educationTitle: "Formation académique",
        certificationsTitle: "Certifications",
        contactTitle: "Me contacter",
        contactText: "N'hésitez pas à me contacter pour échanger sur des opportunités académiques et professionnelles.",
        footer: "© 2026 Firdaous EL BALLOUTY. Tous droits réservés.",

        educationENSA: "École Nationale des Sciences Appliquées de Tanger (ENSA Tanger)",
        educationENSADegree: "Diplôme d'ingénieur d'État en Génie Industriel et Logistique",
        educationENSAOption: "Option : Systèmes d'Information et Consulting",
        educationENCG: "École Nationale de Commerce et de Gestion de Tanger (ENCG Tanger)",
        educationENCGDegree: "Programme Grande École - Commerce International",
        educationENCGLevel: "Programme de cinq ans. Niveau actuel : Bac+3.",

        allProjects: "Tous",
        erp: "ERP et systèmes d'information",
        data: "Data et intelligence artificielle",
        optimization: "Optimisation et aide à la décision",
        industrial: "Génie industriel et simulation",
        business: "Business et marketing",
        mainProject: "Projet principal",
        secondaryProject: "Autre projet",
        description: "Description",
        objective: "Objectif",
        work: "Travaux réalisés",
        results: "Résultats",
        technologies: "Technologies et méthodes",
        viewDetails: "Voir le projet",
        closeDetails: "Fermer"
    },

    en: {
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        education: "Education",
        certifications: "Certifications",
        navEngagements: "Activities",
        engagementsEyebrow: "COMMUNITY & EVENT INVOLVEMENT",
        engagementsTitle: "Community Involvement & Extracurricular Activities",
        engagementsSubtitle: "Experiences in community involvement, culture and events.",
        contact: "Contact",

        welcome: "PROFESSIONAL & ACADEMIC PORTFOLIO",
        subtitle: "Industrial Engineering | Information Systems & Consulting",
        introduction: "I am interested in digital transformation, information systems and data analytics.",
        discover: "Explore my projects",
        downloadCV: "Download my CV",

        aboutTitle: "About Me",
        aboutText: "I am a final-year Industrial Engineering and Logistics student, specializing in Information Systems and Consulting at ENSA Tangier. Alongside this, I am pursuing a five-year degree program in International Business at ENCG Tangier. This dual academic background allows me to approach organizational challenges from both technical and business perspectives. My main interests include information systems, ERP solutions, digital transformation, data analytics and business process optimization.",

        skillsTitle: "Skills",
        projectsTitle: "Academic Projects",
        experienceTitle: "Professional Experience",
        educationTitle: "Education",
        certificationsTitle: "Certifications",
        contactTitle: "Contact Me",
        contactText: "Feel free to contact me to discuss academic and professional opportunities.",
        footer: "© 2026 Firdaous EL BALLOUTY. All rights reserved.",

        educationENSA: "National School of Applied Sciences of Tangier (ENSA Tangier)",
        educationENSADegree: "State Engineering Degree in Industrial Engineering and Logistics",
        educationENSAOption: "Specialization: Information Systems and Consulting",
        educationENCG: "National School of Business and Management of Tangier (ENCG Tangier)",
        educationENCGDegree: "Grande École Program - International Business",
        educationENCGLevel: "Five-year program. Current academic level: Bac+3.",

        allProjects: "All",
        erp: "ERP & Information Systems",
        data: "Data & Artificial Intelligence",
        optimization: "Optimization & Decision Support",
        industrial: "Industrial Engineering & Simulation",
        business: "Business & Marketing",
        mainProject: "Main project",
        secondaryProject: "Additional project",
        description: "Description",
        objective: "Objective",
        work: "Work carried out",
        results: "Results",
        technologies: "Technologies & Methods",
        viewDetails: "View project",
        closeDetails: "Close"
    }
};


// ==========================================
// COMPÉTENCES
// ==========================================


// ==========================================
// DONNÉES DES PROJETS
// ==========================================

// Pour chaque projet :
// image = chemin de l'image dans assets/images
// github = lien du code source
// report = lien du rapport PDF
// video = lien de démonstration
// Laisser "" si la ressource n'est pas encore disponible.

const projectsData = [

    // --------------------------------------
    // PROJETS PRINCIPAUX
    // --------------------------------------

    {
        id: "odoo-erp",
        main: true,
        category: ["erp"],
        title: {
            fr: "ERP Odoo 18 Community - Gestion intégrée d'une entreprise agroalimentaire B2B",
            en: "Odoo 18 Community ERP - Integrated Management of a B2B Agri-food Company"
        },
        description: {
            fr: "Conception académique d'une solution ERP pour une entreprise agroalimentaire B2B, avec gestion des activités commerciales, logistiques et de production.",
            en: "Academic design of an ERP solution for a B2B agri-food company, covering sales, logistics and production activities."
        },
        objective: {
            fr: "Centraliser les opérations de l'entreprise et harmoniser les processus métiers dans un environnement ERP intégré.",
            en: "Centralize company operations and harmonize business processes within an integrated ERP environment."
        },
        work: {
            fr: [
                "Analyse des besoins métiers et étude Fit-Gap entre les processus opérationnels et les fonctionnalités d'Odoo.",
                "Configuration des modules Achats, Ventes, Stocks, Fabrication et Facturation.",
                "Modélisation des processus métiers et organisation des flux opérationnels.",
                "Mise en place de la traçabilité des lots et de la gestion des dates de péremption.",
                "Étude et intégration de modules Odoo Community Association (OCA) et de développements spécifiques.",
                "Configuration de scénarios opérationnels : réception partielle, transformations de produits, pertes et sous-produits.",
                "Réalisation de scénarios de test pour vérifier le fonctionnement de la solution et valider les processus configurés."
            ],
            en: [
                "Business requirements analysis and Fit-Gap study between operational processes and Odoo functionalities.",
                "Configuration of Purchase, Sales, Inventory, Manufacturing and Invoicing modules.",
                "Business process modeling and organization of operational flows.",
                "Implementation of lot traceability and expiry date management.",
                "Study and integration of Odoo Community Association (OCA) modules and custom developments.",
                "Configuration of operational scenarios: partial receipts, product transformations, losses and by-products.",
                "Execution of test scenarios to verify the solution and validate configured processes."
            ]
        },
        result: {
            fr: "Conception d'une solution ERP intégrée permettant de centraliser la gestion des activités, d'harmoniser les processus métiers et de renforcer la traçabilité des opérations.",
            en: "Design of an integrated ERP solution to centralize business activities, harmonize business processes and improve operational traceability."
        },
        technologies: ["Odoo 18 Community", "Modules OCA", "BPMN"],
        image: ["assets/images/odoo-erp/agro1.png","assets/images/odoo-erp/agro2.png","assets/images/odoo-erp/agro3.png","assets/images/odoo-erp/agro4.png","assets/images/odoo-erp/agro5.png","assets/images/odoo-erp/agro6.png","assets/images/odoo-erp/agro7.png","assets/images/odoo-erp/agro8.png"],
        github: "https://github.com/Firdaous-EL-Ballouty/agro",
        report: "",
        video: ""
    },

    {
        id: "odoo-chatbot",
        main: true,
        category: ["erp", "data"],
        title: {
            fr: "Chatbot intelligent intégré à Odoo 18",
            en: "Intelligent Chatbot Integrated into Odoo 18"
        },
        description: {
            fr: "Développement d'un assistant conversationnel intégré à Odoo 18 Community pour faciliter l'accès aux données ERP et l'interaction avec les fonctionnalités du système.",
            en: "Development of a conversational assistant integrated into Odoo 18 Community to facilitate access to ERP data and system features."
        },
        objective: {
            fr: "Concevoir une interface conversationnelle permettant d'interroger les données métiers et de faciliter certaines opérations dans l'ERP.",
            en: "Design a conversational interface to query business data and facilitate selected ERP operations."
        },
        work: {
            fr: [
                "Conception d'un chatbot intégré à Odoo 18 Community.",
                "Étude de deux architectures : orchestration n8n avec MCP et connexion directe à un modèle de langage.",
                "Configuration des échanges de données entre Odoo et le modèle d'intelligence artificielle.",
                "Gestion des messages et de l'historique des conversations.",
                "Mise en place de scénarios d'interaction avec les données et fonctionnalités ERP.",
                "Test de requêtes sur les stocks, les commandes et les informations de synthèse.",
                "Mise en place de l'exécution d'actions dans Odoo après confirmation de l'utilisateur."
            ],
            en: [
                "Design of a chatbot integrated into Odoo 18 Community.",
                "Study of two architectures: n8n orchestration with MCP and direct connection to a language model.",
                "Configuration of data exchanges between Odoo and the AI model.",
                "Management of messages and conversation history.",
                "Implementation of interaction scenarios with ERP data and features.",
                "Testing queries related to inventory, orders and summary information.",
                "Implementation of Odoo actions after user confirmation."
            ]
        },
        result: {
            fr: "Développement d'un chatbot fonctionnel facilitant l'accès aux informations ERP et l'exécution des opérations courantes.",
            en: "Development of a functional chatbot facilitating access to ERP information and execution of routine operations."
        },
        technologies: ["Python", "Odoo 18 Community", "n8n", "MCP", "API LLM"],
        image: ["assets/images/chatbot/affichage.png","assets/images/chatbot/creation.png","assets/images/chatbot/creation1.png","assets/images/chatbot/creation2.png",
                "assets/images/chatbot/modification1.png","assets/images/chatbot/modification2.png","assets/images/chatbot/modification3.png","assets/images/chatbot/modification4.png",
                "assets/images/chatbot/calcul1.png","assets/images/chatbot/calcul2.png","assets/images/chatbot/tdb1.png","assets/images/chatbot/tdb2.png","assets/images/chatbot/exportation.png"],
        github: "hhttps://github.com/Firdaous-EL-Ballouty/ia-odoo18",
        report: "",
        video: ""
    },

    {
        id: "sap-processes",
        main: true,
        category: ["erp"],
        title: {
            fr: "Modélisation des processus métiers et études de systèmes ERP",
            en: "Business Process Modeling and ERP Systems Studies"
        },
        description: {
            fr: "Étude et modélisation de processus métiers et de stratégies de production, complétées par des travaux pratiques sur SAP S/4HANA, SAP Fiori et SAP GUI.",
            en: "Study and modeling of business processes and production strategies, supported by practical work with SAP S/4HANA, SAP Fiori and SAP GUI."
        },
        objective: {
            fr: "Analyser et modéliser les processus métiers et les stratégies de production, puis étudier leur mise en œuvre dans un environnement ERP.",
            en: "Analyze and model business processes and production strategies, then study their implementation in an ERP environment."
        },
        work: {
            fr: [
                "Modélisation des processus Purchase-to-Pay (P2P) et Order-to-Cash (O2C) avec BPMN.",
                "Modélisation et étude des stratégies de production Make-to-Stock (MTS) et Make-to-Order (MTO).",
                "Réalisation de cas pratiques sur SAP S/4HANA autour des modules MM, SD, PP et FI.",
                "Manipulation de SAP Fiori et SAP GUI à travers différents scénarios métiers.",
                "Étude des échanges de données entre systèmes ERP via IDoc.",
                "Étude des opérations d'extraction, d'importation, de migration et de reprise de données.",
                "Mise en pratique des stratégies MTS et MTO dans SAP GUI."
            ],
            en: [
                "Modeling of Purchase-to-Pay (P2P) and Order-to-Cash (O2C) processes using BPMN.",
                "Modeling and study of Make-to-Stock (MTS) and Make-to-Order (MTO) production strategies.",
                "Practical exercises with SAP S/4HANA MM, SD, PP and FI modules.",
                "Use of SAP Fiori and SAP GUI through business scenarios.",
                "Study of data exchanges between ERP systems using IDoc.",
                "Study of data extraction, import, migration and loading operations.",
                "Practical application of MTS and MTO strategies in SAP GUI."
            ]
        },
        result: {
            fr: "Modélisation des processus métiers et des stratégies de production, accompagnée de leur mise en pratique dans SAP, renforçant la compréhension des flux opérationnels et de leur intégration dans un ERP.",
            en: "Modeling of business processes and production strategies, combined with practical exercises in SAP, strengthening understanding of operational flows and their integration into an ERP."
        },
        technologies: ["SAP S/4HANA", "SAP Fiori", "SAP GUI", "BPMN", "IDoc"],
        image: ["assets/images/sap/garde.jpeg","assets/images/sap/SD.png"],
        github: "",
        report: "",
        video: ""
    },

    {
        id: "mes-productys",
        main: true,
        category: ["erp", "industrial"],
        title: {
            fr: "Configuration et paramétrage d'un système MES - Productys Manager",
            en: "MES Configuration and Setup - Productys Manager"
        },
        description: {
            fr: "Mise en place académique et paramétrage d'un système MES (Manufacturing Execution System) pour structurer les données et les opérations d'un environnement de production.",
            en: "Academic setup and configuration of a Manufacturing Execution System (MES) to structure data and operations in a production environment."
        },
        objective: {
            fr: "Configurer un environnement de production et structurer les équipements, les données et les opérations nécessaires au suivi de fabrication.",
            en: "Configure a production environment and structure the equipment, data and operations required for manufacturing management."
        },
        work: {
            fr: [
                "Modélisation du site, du bâtiment, de l'atelier et de trois lignes de production.",
                "Configuration des équipements, paramètres de suivi, micro-arrêts et causes d'arrêt.",
                "Définition du produit fini, des unités de conditionnement, des packs et des palettes.",
                "Configuration du flux d'assemblage, de sa cadence cible et de la gestion des lots.",
                "Structuration des opérations de préparation des matières, d'assemblage et de contrôle.",
                "Création, planification et lancement d'un ordre de fabrication jusqu'au démarrage de la production."
            ],
            en: [
                "Modeling of the site, building, workshop and three production lines.",
                "Configuration of equipment, monitoring parameters, micro-stoppages and stoppage causes.",
                "Definition of the finished product, packaging units, packs and pallets.",
                "Configuration of the assembly flow, target rate and lot management.",
                "Structuring of material preparation, assembly and inspection operations.",
                "Creation, planning and launch of a manufacturing order up to production start."
            ]
        },
        result: {
            fr: "Mise en place d'un environnement MES structuré permettant de formaliser les données de production, d'organiser les opérations de fabrication et de préparer le lancement des ordres de fabrication.",
            en: "Setup of a structured MES environment to formalize production data, organize manufacturing operations and prepare the launch of manufacturing orders."
        },
        technologies: ["Productys Manager", "MES", "TRS/OEE"],
        image: ["assets/images/mes/1.png","assets/images/mes/2.png","assets/images/mes/3.png","assets/images/mes/4.png","assets/images/mes/5.png","assets/images/mes/6.png","assets/images/mes/7.png","assets/images/mes/8.png","assets/images/mes/9.png"],
        github: "",
        report: "",
        video: ""
    },

    {
        id: "samp",
        main: true,
        category: ["data", "industrial"],
        title: {
            fr: "SAMP - Maintenance prédictive et estimation de la durée de vie restante",
            en: "SAMP - Predictive Maintenance and Remaining Useful Life Estimation"
        },
        description: {
            fr: "Projet de maintenance prédictive basé sur l'analyse du jeu de données NASA C-MAPSS FD004, comprenant des données de fonctionnement de moteurs et plusieurs régimes opérationnels.",
            en: "Predictive maintenance project based on the NASA C-MAPSS FD004 dataset, containing engine operating data under multiple operating conditions."
        },
        objective: {
            fr: "Analyser les données issues des capteurs afin de détecter les anomalies et d'estimer la durée de vie restante des équipements.",
            en: "Analyze sensor data to detect anomalies and estimate the remaining useful life of equipment."
        },
        work: {
            fr: [
                "Exploration et préparation du jeu de données NASA C-MAPSS FD004.",
                "Analyse de 21 capteurs et de 6 régimes opérationnels.",
                "Création de variables temporelles et analyse des corrélations.",
                "Détection des anomalies avec Isolation Forest.",
                "Comparaison de modèles de classification et estimation de la durée de vie restante.",
                "Évaluation des modèles à l'aide d'indicateurs de performance.",
                "Présentation des résultats et indicateurs dans Excel et Power BI."
            ],
            en: [
                "Exploration and preparation of the NASA C-MAPSS FD004 dataset.",
                "Analysis of 21 sensors and 6 operating conditions.",
                "Creation of time-based features and correlation analysis.",
                "Anomaly detection using Isolation Forest.",
                "Comparison of classification models and remaining useful life estimation.",
                "Model evaluation using performance indicators.",
                "Presentation of results and indicators in Excel and Power BI."
            ]
        },
        result: {
            fr: "Obtention d'un indice de concordance de 0,685 et d'une MAE de 64 cycles.",
            en: "Achieved a concordance index of 0.685 and an MAE of 64 cycles."
        },
        technologies: ["Python", "Pandas", "Scikit-learn", "Excel", "Power BI"],
        image: ["assets/images/samp/samp1.png","assets/images/samp/samp2.png","assets/images/samp/samp3.png","assets/images/samp/samp4.png","assets/images/samp/samp5.png","assets/images/samp/samp6.png","assets/images/samp/samp7.png","assets/images/samp/samp8.png","assets/images/samp/samp9.png"],
        github: "https://github.com/Firdaous-EL-Ballouty/SAMP",
        report: "",
        video: ""
    },

    {
        id: "sisa",
        main: true,
        category: ["data"],
        title: {
            fr: "SISA - Système intelligent de suivi et d'analyse des présences",
            en: "SISA - Intelligent Attendance Monitoring and Analysis System"
        },
        description: {
            fr: "Développement d'une solution intelligente de supervision académique basée sur l'analyse de flux vidéo, combinant vision par ordinateur et Machine Learning pour suivre les présences, évaluer la concentration et détecter les fraudes.",
            en: "Development of an intelligent academic monitoring solution based on video stream analysis, combining computer vision and Machine Learning to track attendance, assess concentration and detect fraud."
        },
        objective: {
            fr: "Concevoir une application permettant d'automatiser le suivi des présences, de calculer des indicateurs de concentration et de détecter les fraudes à partir de l'analyse des flux vidéo.",
            en: "Design an application to automate attendance tracking, calculate concentration indicators and detect fraud through video stream analysis."
        },
        work: {
            fr: [
                "Développement d'une application desktop avec Python et PyQt6.",
                "Traitement des flux vidéo avec OpenCV et MediaPipe.",
                "Mise en place d'une chaîne d'analyse combinant YOLOv8, LSTM et Isolation Forest.",
                "Développement de fonctionnalités de suivi des présences et de calcul des taux de concentration.",
                "Analyse et détection des fraudes, avec signalement des événements nécessitant une vérification humaine.",
                "Conception d'une base de données SQLite.",
                "Création de tableaux de bord Power BI pour visualiser les présences, les indicateurs de concentration et les événements signalés."
            ],
            en: [
                "Development of a desktop application using Python and PyQt6.",
                "Video stream processing with OpenCV and MediaPipe.",
                "Implementation of an analysis pipeline combining YOLOv8, LSTM and Isolation Forest.",
                "Development of attendance tracking and concentration rate calculation features.",
                "Fraud analysis and detection, with events flagged for human review.",
                "Design of an SQLite database.",
                "Creation of Power BI dashboards to visualize attendance, concentration indicators and flagged events."
            ]
        },
        result: {
            fr: "Obtention de 90,2 % de précision en validation (157/174) et d'une vitesse de traitement de 20 à 30 images par seconde sur processeur. Réalisation d'un prototype intégrant le suivi des présences, le calcul des taux de concentration et la détection des fraudes.",
            en: "Achieved 90.2% validation accuracy (157/174) and processing speed of 20 to 30 frames per second on CPU. Developed a prototype integrating attendance tracking, concentration rate calculation and fraud detection."
        },
        technologies: ["Python", "PyQt6", "YOLOv8", "LSTM", "MediaPipe", "OpenCV", "Isolation Forest", "SQLite", "Power BI"],
        image: ["assets/images/sisa/SISA.png","assets/images/sisa/Console 1.png","assets/images/sisa/Console 2.png","assets/images/sisa/choix sisa.png","assets/images/sisa/concentration-Alice.jpeg"],
        github: "https://github.com/Firdaous-EL-Ballouty/SISA",
        report: "",
        video: ""
    },

    {
        id: "mmkp",
        main: true,
        category: ["optimization", "data"],
        title: {
            fr: "MMKP - Optimisation du chargement de plusieurs camions",
            en: "MMKP - Multi-Truck Loading Optimization"
        },
        description: {
            fr: "Résolution d'un problème d'affectation de produits à plusieurs camions sous contraintes de capacité, de poids, de volume et de disponibilité des stocks.",
            en: "Solving a product allocation problem across multiple trucks under capacity, weight, volume and stock availability constraints."
        },
        objective: {
            fr: "Maximiser la valeur des produits transportés tout en respectant les contraintes logistiques.",
            en: "Maximize the value of transported products while respecting logistical constraints."
        },
        work: {
            fr: [
                "Modélisation d'un problème portant sur 24 références de produits et 5 camions.",
                "Prise en compte des contraintes de stock, poids, volume et capacité en palettes.",
                "Comparaison de méthodes manuelles, heuristiques gloutonnes, programmation dynamique et algorithmes génétiques.",
                "Résolution exacte par programmation linéaire en nombres entiers avec PuLP et CBC.",
                "Développement d'une interface Streamlit pour l'importation, la comparaison et la visualisation des résultats."
            ],
            en: [
                "Modeling of a problem involving 24 product references and 5 trucks.",
                "Consideration of stock, weight, volume and pallet capacity constraints.",
                "Comparison of manual methods, greedy heuristics, dynamic programming and genetic algorithms.",
                "Exact solution using integer linear programming with PuLP and CBC.",
                "Development of a Streamlit interface for importing, comparing and visualizing results."
            ]
        },
        result: {
            fr: "Obtention d'une valeur transportée de 469 200 DH sur un potentiel de 514 200 DH, soit 91,25 %. L'application permet de comparer les approches et de préparer des plans de chargement.",
            en: "Achieved a transported value of MAD 469,200 out of a potential MAD 514,200, representing 91.25%. The application enables comparison of approaches and preparation of loading plans."
        },
        technologies: ["Python", "PuLP", "CBC", "Streamlit"],
        image: ["assets/images/mmkp/garde.jpeg","assets/images/mmkp/08_Figures_comparaison_methodes.png","assets/images/mmkp/08_Figures_strategies_ABC.png","assets/images/mmkp/08_Figures_comparaison_methodes.png",
                "assets/images/mmkp/08_Figures_convergence_GA.png","assets/images/mmkp/08_Figures_heatmap_scenario3.png","assets/images/mmkp/08_Figures_pareto_produits.png",
                "assets/images/mmkp/08_Figures_remplissage_camions.png","assets/images/mmkp/08_Figures_scatter_poids_valeur.png","assets/images/mmkp/08_Figures_scenario1_scalabilite.png",
                "assets/images/mmkp/08_Figures_strategies_ABC.png"],

        github: "https://github.com/Firdaous-EL-Ballouty/mmkp/tree/main",
        report: "",
        video: ""
    },

    {
        id: "f1",
        main: true,
        category: ["optimization", "business"],
        title: {
            fr: "Aide à la décision multicritère pour les stratégies de Formule 1",
            en: "Multi-Criteria Decision Support for Formula 1 Strategies"
        },
        description: {
            fr: "Étude comparative de stratégies de Formule 1 à l'aide de méthodes d'analyse multicritère et de pondération des critères.",
            en: "Comparative study of Formula 1 strategies using multi-criteria analysis and weighted decision criteria."
        },
        objective: {
            fr: "Comparer et classer différentes stratégies selon plusieurs critères pondérés.",
            en: "Compare and rank different strategies according to several weighted criteria."
        },
        work: {
            fr: [
                "Étude de 6 stratégies selon 7 critères.",
                "Détermination des pondérations avec la méthode AHP.",
                "Application des méthodes WSM, TOPSIS et PROMETHEE.",
                "Analyse de sensibilité et simulations Monte Carlo avec Python.",
                "Création de visualisations comparatives et d'un tableau de bord Excel."
            ],
            en: [
                "Study of 6 strategies based on 7 criteria.",
                "Determination of criteria weights using the AHP method.",
                "Application of WSM, TOPSIS and PROMETHEE methods.",
                "Sensitivity analysis and Monte Carlo simulations with Python.",
                "Creation of comparative visualizations and an Excel dashboard."
            ]
        },
        result: {
            fr: "Développement d'un outil d'aide à la décision permettant de comparer les classements des stratégies et d'étudier leur sensibilité aux pondérations.",
            en: "Development of a decision-support tool to compare strategy rankings and analyze their sensitivity to criteria weights."
        },
        technologies: ["Python", "Excel", "AHP", "TOPSIS", "PROMETHEE"],
        image: ["assets/images/f1/garde.jpeg","assets/images/f1/f1-000.png","assets/images/f1/00_ahp_weights.png","assets/images/f1/01_promethee.png","assets/images/f1/01_promethee_i.png","assets/images/f1/01_topsis.png",
                "assets/images/f1/01_wsm.png","assets/images/f1/02_montecarlo.png","assets/images/f1/02_sensitivity_w1.png","assets/images/f1/03_gaia.png","assets/images/f1/03_gaia_labeled.png",
                "assets/images/f1/03_radar_bottom3.png","assets/images/f1/03_radar_focusS2.png","assets/images/f1/03_radar_panels_1.png","assets/images/f1/03_radar_panels_2.png","assets/images/f1/03_radar_panels_3.png",
                "assets/images/f1/03_radar_top3.png","assets/images/f1/04_scenarios.png","assets/images/f1/05_heatmap.png","assets/images/f1/06_compensation_table.png","assets/images/f1/06_concept_map.png",
                "assets/images/f1/06_divergence_4_6.png","assets/images/f1/07_uml_activite.png","assets/images/f1/07_uml_cas_utilisation.png","assets/images/f1/07_uml_composants.png","assets/images/f1/08_rank_frequency.png",
                "assets/images/f1/08_rankings_side_by_side.png"],
        github: "https://github.com/Firdaous-EL-Ballouty/F1",
        report: "",
        video: ""
    },

    {
        id: "nbta",
        main: true,
        category: ["optimization", "business"],
        title: {
            fr: "NBTA - Next-generation Botanical Technology Assistant",
            en: "NBTA - Next-generation Botanical Technology Assistant"
        },
        description: {
            fr: "Concept de solution intelligente dédiée à l'entretien et au suivi des plantes, structuré autour de l'analyse fonctionnelle et de l'ingénierie de la valeur.",
            en: "Smart plant care and monitoring solution concept structured around functional analysis and value engineering."
        },
        objective: {
            fr: "Concevoir un système intelligent proposant l'arrosage, le suivi et l'assistance à l'entretien des plantes.",
            en: "Design an intelligent system providing watering, monitoring and plant care assistance."
        },
        work: {
            fr: [
                "Analyse fonctionnelle des besoins, fonctions et contraintes.",
                "Étude des fonctions d'arrosage intelligent, de détection et d'alerte.",
                "Étude de l'analyse de la structure des plantes et du guidage Safe Cut.",
                "Analyse de faisabilité et benchmarking.",
                "Analyse SWOT et priorisation des fonctions et contraintes.",
                "Application des principes de l'ingénierie de la valeur."
            ],
            en: [
                "Functional analysis of needs, functions and constraints.",
                "Study of smart watering, detection and alert functions.",
                "Study of plant structure analysis and Safe Cut guidance.",
                "Feasibility analysis and benchmarking.",
                "SWOT analysis and prioritization of functions and constraints.",
                "Application of value engineering principles."
            ]
        },
        result: {
            fr: "Élaboration d'un concept de solution structuré autour des fonctions, des contraintes, de la faisabilité et de l'analyse de la valeur.",
            en: "Development of a solution concept structured around functions, constraints, feasibility and value analysis."
        },
        technologies: ["Analyse fonctionnelle", "SWOT", "Benchmarking", "Ingénierie de la valeur"],
        image: "assets/images/nbta/garde.jpeg",
        github: "",
        report: "",
        video: ""
    },

    // --------------------------------------
    // AUTRES PROJETS
    // --------------------------------------

    {
        id: "jira-scrum",
        main: false,
        category: ["industrial"],
        title: {
            fr: "Suivi en temps réel des arrêts de ligne de production",
            en: "Real-Time Monitoring of Production Line Downtime"
        },
        description: {
            fr: "Étude de gestion de projet en équipe de cinq personnes, avec huit User Stories, deux sprints de deux semaines et simulation du premier sprint.",
            en: "Team project management study involving five members, eight user stories, two two-week sprints and a simulation of the first sprint."
        },
        result: {
            fr: "Structuration d'un backlog de huit User Stories et d'un plan en deux sprints. Le premier sprint a été simulé à 13 Story Points.",
            en: "Structured an eight-user-story backlog and a two-sprint plan. The first sprint was simulated at 13 Story Points."
        },
        technologies: ["Jira", "Scrum", "Agile", "User Stories", "Planning Poker"]
    },

    {
        id: "problem-solving",
        main: false,
        category: ["industrial", "optimization"],
        title: {
            fr: "Étude comparative des méthodes de résolution de problèmes",
            en: "Comparative Study of Problem-Solving Methods"
        },
        description: {
            fr: "Étude comparative des méthodes QRQC, 8D, A3, Kepner-Tregoe et DMAIC, ainsi que d'outils tels que Gemba, SIPOC, MSA et DOE.",
            en: "Comparative study of QRQC, 8D, A3, Kepner-Tregoe and DMAIC methods, along with tools such as Gemba, SIPOC, MSA and DOE."
        },
        result: {
            fr: "Élaboration d'une analyse comparative des forces, limites et domaines d'application afin de faciliter le choix d'une méthode adaptée à chaque situation.",
            en: "Development of a comparative analysis of strengths, limitations and application areas to help select an appropriate method for each situation."
        },
        technologies: ["QRQC", "8D", "A3", "DMAIC", "SIPOC", "MSA", "DOE"]
    },

    {
        id: "optimization-algorithms",
        main: false,
        category: ["optimization", "data"],
        title: {
            fr: "Étude comparative d'algorithmes d'optimisation",
            en: "Comparative Study of Optimization Algorithms"
        },
        description: {
            fr: "Étude de méthodes de Newton, de gradient à pas fixe et variable, de gradient projeté et de pénalisation, avec une interface interactive sous Mathematica.",
            en: "Study of Newton, fixed- and variable-step gradient, projected gradient and penalty methods, with an interactive Mathematica interface."
        },
        result: {
            fr: "Comparaison des méthodes selon le temps de convergence, la sensibilité et leur applicabilité aux problèmes avec contraintes.",
            en: "Comparison of methods based on convergence time, sensitivity and applicability to constrained problems."
        },
        technologies: ["Mathematica", "Optimisation numérique", "Méthodes de gradient"]
    },

    {
        id: "arena",
        main: false,
        category: ["industrial", "optimization"],
        title: {
            fr: "Simulation d'une ligne de production et conception d'un tableau de bord",
            en: "Production Line Simulation and Dashboard Design"
        },
        description: {
            fr: "Simulation d'une ligne de production avec Arena et conception d'un tableau de bord de performance à partir des données de simulation.",
            en: "Simulation of a production line using Arena and design of a performance dashboard based on simulation data."
        },
        result: {
            fr: "Conception d'un tableau de bord interactif pour visualiser le Takt Time, Lead Time, WIP, les activités à valeur ajoutée et sans valeur ajoutée, ainsi que l'utilisation des ressources.",
            en: "Design of an interactive dashboard to visualize Takt Time, Lead Time, WIP, value-added and non-value-added activities, and resource utilization."
        },
        technologies: ["Arena", "Excel", "Power Query", "Power BI"]
    },

    {
        id: "iiot",
        main: false,
        category: ["data", "industrial"],
        title: {
            fr: "Conception d'une architecture IIoT pour la maintenance prédictive",
            en: "IIoT Architecture Design for Predictive Maintenance"
        },
        description: {
            fr: "Étude et conception d'une architecture IIoT dédiée à la maintenance prédictive de convoyeurs industriels. Identification de capteurs de vibration, température, courant, pression et émissions acoustiques, ainsi que des moyens de communication et de traitement.",
            en: "Study and design of an IIoT architecture for predictive maintenance of industrial conveyors. Identification of vibration, temperature, current, pressure and acoustic sensors, as well as communication and data processing components."
        },
        result: {
            fr: "Proposition d'une architecture structurée intégrant collecte et traitement des données, apprentissage automatique, tableau de bord de supervision et alertes vers la GMAO.",
            en: "Proposal of a structured architecture integrating data collection and processing, machine learning, a monitoring dashboard and alerts to the CMMS."
        },
        technologies: ["IIoT", "IoT Edge", "Azure", "MQTT", "OPC-UA", "Modbus TCP", "LoRaWAN"]
    },

    {
        id: "scor",
        main: false,
        category: ["business", "industrial"],
        title: {
            fr: "Analyse des processus Supply Chain et conception d'un tableau de bord",
            en: "Supply Chain Process Analysis and Dashboard Design"
        },
        description: {
            fr: "Étude de cas portant sur une entreprise d'assemblage automobile, avec analyse des processus Supply Chain selon le modèle SCOR et définition d'indicateurs clés de performance.",
            en: "Case study of an automotive assembly company, analyzing Supply Chain processes using the SCOR model and defining key performance indicators."
        },
        result: {
            fr: "Élaboration d'une Balanced Scorecard et conception d'un tableau de bord Excel permettant de suivre et d'analyser les indicateurs des différents processus Supply Chain.",
            en: "Development of a Balanced Scorecard and an Excel dashboard to monitor and analyze indicators across Supply Chain processes."
        },
        technologies: ["SCOR", "Balanced Scorecard", "Excel"]
    },

    {
        id: "gnn",
        main: false,
        category: ["data"],
        title: {
            fr: "Étude comparative des réseaux de neurones sur graphes",
            en: "Comparative Study of Graph Neural Networks"
        },
        description: {
            fr: "Étude comparative de plusieurs architectures de réseaux de neurones sur graphes : GCN, GraphSAGE, GAT et GGNN, sur différents jeux de données de référence.",
            en: "Comparative study of several graph neural network architectures: GCN, GraphSAGE, GAT and GGNN, using benchmark datasets."
        },
        result: {
            fr: "Obtention de 83,1 % de précision en test avec GAT sur Cora. Étude de GraphSAGE pour la prédiction de résultats de matchs de football de La Liga.",
            en: "Achieved 83.1% test accuracy with GAT on Cora. Studied GraphSAGE for predicting La Liga football match outcomes."
        },
        technologies: ["Python", "PyTorch Geometric", "GCN", "GraphSAGE", "GAT", "GGNN"]
    },

    {
        id: "carwash",
        main: false,
        category: ["industrial"],
        title: {
            fr: "Automatisation d'une station de lavage automobile",
            en: "Car Wash Station Automation"
        },
        description: {
            fr: "Étude et automatisation d'une station de lavage à l'aide d'un automate Siemens S7-1200, avec modélisation des étapes du cycle et définition de la logique de commande.",
            en: "Study and automation of a car wash station using a Siemens S7-1200 PLC, including cycle modeling and control logic definition."
        },
        result: {
            fr: "Modélisation du cycle avec GRAFCET et programmation LADDER simulée dans TIA Portal afin de formaliser et tester la séquence automatisée.",
            en: "Modeled the cycle using GRAFCET and programmed LADDER logic simulated in TIA Portal to formalize and test the automated sequence."
        },
        technologies: ["Siemens TIA Portal", "S7-1200", "GRAFCET", "LADDER"]
    },

    {
        id: "freefall",
        main: false,
        category: ["industrial", "data"],
        title: {
            fr: "Simulation numérique de la chute libre",
            en: "Numerical Free-Fall Simulation"
        },
        description: {
            fr: "Modélisation numérique de la chute libre à partir d'équations différentielles et comparaison entre la solution analytique et l'approximation numérique d'Euler.",
            en: "Numerical modeling of free fall using differential equations and comparison between the analytical solution and Euler's numerical approximation."
        },
        result: {
            fr: "Développement d'une application Python permettant de calculer et visualiser le mouvement, avec une interface graphique pour explorer la simulation.",
            en: "Development of a Python application to calculate and visualize motion, with a graphical interface to explore the simulation."
        },
        technologies: ["Python", "NumPy", "Matplotlib", "Tkinter", "Euler method"]
    },

    {
        id: "ecodea",
        main: false,
        category: ["business"],
        title: {
            fr: "ECODEA - Projet entrepreneurial de fournitures écologiques",
            en: "ECODEA - Eco-friendly School Supplies Business Project"
        },
        description: {
            fr: "Projet entrepreneurial autour d'une entreprise marocaine fictive proposant des fournitures scolaires écologiques fabriquées à partir de papier recyclé, avec collecte de papier et ateliers de sensibilisation.",
            en: "Entrepreneurial project based on a fictional Moroccan company offering eco-friendly school supplies made from recycled paper, with paper collection and awareness workshops."
        },
        result: {
            fr: "Structuration d'un projet entrepreneurial comprenant une étude de marché, une analyse SWOT, un positionnement, un plan marketing 4P et un budget prévisionnel de lancement.",
            en: "Structured an entrepreneurial project including market research, SWOT analysis, positioning, a 4Ps marketing plan and a launch budget forecast."
        },
        technologies: ["Étude de marché", "SWOT", "Marketing mix 4P", "Entrepreneuriat", "Économie circulaire"]
    },

    {
        id: "genxz",
        main: false,
        category: ["business"],
        title: {
            fr: "Étude du comportement d'achat : générations X et Z au Maroc",
            en: "Consumer Buying Behavior Study: Generations X and Z in Morocco"
        },
        description: {
            fr: "Étude comparative des habitudes d'achat des générations X et Z au Maroc : facteurs d'achat, canaux de distribution, moyens de paiement, comportements digitaux et fidélité.",
            en: "Comparative study of purchasing habits among Generations X and Z in Morocco, including purchase factors, distribution channels, payment methods, digital behavior and loyalty."
        },
        result: {
            fr: "Exploitation et analyse des données d'enquête afin d'identifier les différences générationnelles et de formuler des recommandations marketing.",
            en: "Analysis of survey data to identify generational differences and develop marketing recommendations."
        },
        technologies: ["Étude de marché", "Comportement du consommateur", "Excel", "SPSS"]
    }
];

// ==========================================
// EXPÉRIENCES PROFESSIONNELLES
// ==========================================

const experiencesData = [
    {
        id: "smart-automation",
        company: "Smart Automation Technologies",
        location: {
            fr: "Tanger, Maroc",
            en: "Tangier, Morocco"
        },
        period: {
            fr: "Juillet - Septembre 2026",
            en: "July - September 2026"
        },
        position: {
            fr: "Stagiaire en Recherche et Développement - Simulation et analyse",
            en: "Research and Development Intern - Simulation and Analysis"
        },
        category: {
            fr: "Recherche et Développement",
            en: "Research and Development"
        },
        summary: {
            fr: "Conception et développement d'un système de simulation et d'analyse de scénarios d'accidents automobiles.",
            en: "Design and development of a system for simulating and analysing road accident scenarios."
        },
        missions: {
            fr: [
                "Développement d'un prototype en Python avec PyBullet pour simuler en 3D les trajectoires de véhicules, le freinage, les frottements et les collisions.",
                "Modélisation de phénomènes physiques à partir de principes de cinématique, de dynamique et de conservation de la quantité de mouvement.",
                "Développement d'un moteur de règles paramétrable pour estimer la contribution relative de différents facteurs.",
                "Mise en place d'une analyse probabiliste Monte Carlo pour explorer l'incertitude des estimations.",
                "Création de visualisations avec Matplotlib et d'une interface interactive d'exploration des scénarios avec Streamlit."
            ],
            en: [
                "Development of a Python prototype using PyBullet to simulate vehicle trajectories, braking, friction and collisions in 3D.",
                "Modelling of physical phenomena based on kinematics, dynamics and conservation of momentum.",
                "Development of a configurable rule-based engine to estimate the relative contribution of different factors.",
                "Implementation of Monte Carlo probabilistic analysis to explore estimation uncertainty.",
                "Creation of visualisations with Matplotlib and an interactive scenario exploration interface with Streamlit."
            ]
        },
        result: {
            fr: "Réalisation d'un prototype fonctionnel permettant de simuler plusieurs configurations d'accidents, de comparer les conditions de circulation et d'explorer l'incertitude des estimations.",
            en: "Delivery of a functional prototype capable of simulating different accident configurations, comparing traffic conditions and exploring estimation uncertainty."
        },
        technologies: [
            "Python",
            "PyBullet",
            "Matplotlib",
            "Streamlit",
            "Monte Carlo",
            "Simulation physique"
        ],
        github: "https://github.com/Firdaous-EL-Ballouty/analyse-accidents",
    },

    {
        id: "real-estate",
        company: {
            fr: "Entreprise immobilière",
            en: "Real Estate Company"
        },
        location: {
            fr: "Tanger, Maroc",
            en: "Tangier, Morocco"
        },
        period: {
            fr: "Été 2026",
            en: "Summer 2026"
        },
        position: {
            fr: "Stagiaire - Commercialisation et marketing immobilier",
            en: "Intern - Real Estate Marketing and Sales"
        },
        category: {
            fr: "Marketing et commercialisation",
            en: "Marketing and Sales"
        },
        summary: {
            fr: "Participation aux activités de commercialisation immobilière, de présentation des biens et de relation client.",
            en: "Participation in real estate marketing activities, property presentation and customer relations."
        },
        missions: {
            fr: [
                "Participation aux activités liées à la commercialisation des biens immobiliers.",
                "Contribution aux activités de présentation et de valorisation des offres immobilières.",
                "Participation aux interactions avec les clients et à la découverte de leurs besoins.",
                "Découverte des pratiques de communication commerciale et de suivi des prospects.",
                "Observation des interactions entre les activités marketing et commerciales dans le processus de commercialisation."
            ],
            en: [
                "Participation in activities related to the marketing and sale of real estate properties.",
                "Contribution to property presentation and the promotion of real estate offers.",
                "Participation in customer interactions and identification of customer needs.",
                "Exposure to sales communication practices and prospect follow-up.",
                "Understanding the interaction between marketing and sales activities throughout the commercialisation process."
            ]
        },
        result: {
            fr: "Développement d'une meilleure compréhension du processus de commercialisation immobilière et des interactions entre marketing, vente et relation client.",
            en: "Gained a better understanding of the real estate marketing process and the interactions between marketing, sales and customer relations."
        },
        technologies: {
            fr: [
                "Commercialisation immobilière",
                "Marketing",
                "Relation client",
                "Communication commerciale",
                "Suivi des prospects"
            ],
            en: [
                "Real Estate Marketing",
                "Marketing",
                "Customer Relations",
                "Sales Communication",
                "Prospect Follow-up"
            ]
        }
    },

    {
        id: "lear",
        company: "Lear Corporation",
        location: {
            fr: "Tanger, Maroc",
            en: "Tangier, Morocco"
        },
        period: {
            fr: "Août - Septembre 2025",
            en: "August - September 2025"
        },
        position: {
            fr: "Stagiaire d'observation - Département Engineering",
            en: "Engineering Department Intern"
        },
        category: {
            fr: "Automatisation et traitement des données",
            en: "Automation and Data Processing"
        },
        summary: {
            fr: "Automatisation du traitement et de l'analyse des données techniques à travers le développement d'un outil Python intégré à Excel.",
            en: "Automation of technical data processing and analysis through the development of a Python tool integrated with Excel."
        },
        missions: {
            fr: [
                "Développement d'un outil Python intégré à Excel sous forme de macro pour convertir des fichiers UCS en Cutting Sheets structurées.",
                "Extraction, nettoyage, transformation et validation des données techniques.",
                "Automatisation de la comparaison entre les fichiers UCS, les Cutting Sheets et les références Part Numbers.",
                "Mise en place de contrôles pour détecter les erreurs et les incohérences dans les données.",
                "Génération automatique de fichiers Excel de résultats et de rapports synthétiques."
            ],
            en: [
                "Development of a Python tool integrated with Excel as a macro to convert UCS files into structured Cutting Sheets.",
                "Extraction, cleaning, transformation and validation of technical data.",
                "Automation of comparisons between UCS files, Cutting Sheets and Part Number references.",
                "Implementation of checks to detect data errors and inconsistencies.",
                "Automatic generation of Excel result files and summary reports."
            ]
        },
        result: {
            fr: "Création d'un outil facilitant le contrôle, la vérification et l'exploitation des données techniques grâce à la génération automatique de fichiers de résultats et de rapports.",
            en: "Development of a tool that facilitates the checking, verification and use of technical data through automatic generation of result files and reports."
        },
        technologies: [
            "Python",
            "Pandas",
            "Excel",
            "VBA",
            "Data Processing",
            "Reporting"
        ],
        github:"https://github.com/Firdaous-EL-Ballouty/automatisation-traitement-donnees"
    }
];




// ==========================================
// ENGAGEMENTS ET ACTIVITÉS EXTRASCOLAIRES
// ==========================================

const engagementsData = [
    {
        id: "digigirlz",
        title: "DigiGirlz",
        period: "2019 - 2021",
        roles: {
            fr: [
                "2019 et 2020 : Mentorée",
                "2021 : Mentore"
            ],
            en: [
                "2019 and 2020: Mentee",
                "2021: Mentor"
            ]
        },
        description: {
            fr: "Participation au programme DigiGirlz d'abord en tant que mentorée, puis en tant que mentore.",
            en: "Participation in the DigiGirlz program, first as a mentee and later as a mentor."
        },
        tags: {
            fr: ["Mentorat", "Accompagnement", "Transmission"],
            en: ["Mentoring", "Guidance", "Knowledge sharing"]
        }
    },
    {
        id: "maskoden-2022",
        title: "MASKODEN",
        period: "2022",
        roles: {
            fr: ["Actrice"],
            en: ["Actress"]
        },
        description: {
            fr: "Participation en tant qu'actrice à l'édition 2022 de MASKODEN.",
            en: "Participation as an actress in the 2022 edition of MASKODEN."
        },
        tags: {
            fr: ["Expression artistique", "Interprétation"],
            en: ["Performing arts", "Acting"]
        }
    },
    {
        id: "maskoden-2023",
        title: "MASKODEN",
        period: "2023",
        roles: {
            fr: ["Organisation logistique et rédaction"],
            en: ["Logistics and writing team"]
        },
        description: {
            fr: "Participation à l'équipe d'organisation de l'édition 2023, avec des responsabilités en logistique et en rédaction.",
            en: "Participation in the organizing team of the 2023 edition, contributing to logistics and writing."
        },
        tags: {
            fr: ["Organisation", "Logistique", "Rédaction"],
            en: ["Event organization", "Logistics", "Writing"]
        }
    },
    {
        id: "itday",
        title: "ITDAY",
        period: "2023",
        roles: {
            fr: ["Organisation logistique"],
            en: ["Logistics team"]
        },
        description: {
            fr: "Participation à l'organisation logistique de l'événement ITDAY.",
            en: "Participation in the logistics organization of ITDAY."
        },
        tags: {
            fr: ["Organisation", "Logistique"],
            en: ["Organization", "Logistics"]
        }
    },
    {
        id: "tangier-film-festival",
        title: "Tangier Film Festival",
        period: "2025",
        roles: {
            fr: ["Animation"],
            en: ["Event hosting"]
        },
        description: {
            fr: "Participation à l'animation de l'événement et aux échanges avec les participants.",
            en: "Participation in event hosting and interaction with attendees."
        },
        tags: {
            fr: ["Animation", "Communication", "Relationnel"],
            en: ["Event hosting", "Communication", "Interpersonal skills"]
        }
    },
    {
        id: "northsec",
        title: "Northsec",
        period: "2026",
        roles: {
            fr: ["Animation"],
            en: ["Event hosting"]
        },
        description: {
            fr: "Participation à l'animation de l'événement et aux échanges avec les participants.",
            en: "Participation in event hosting and interaction with attendees."
        },
        tags: {
            fr: ["Animation", "Communication", "Relationnel"],
            en: ["Event hosting", "Communication", "Interpersonal skills"]
        }
    },
    {
        id: "art-for-change",
        title: "Art for Change - Erasmus",
        period: "2026",
        roles: {
            fr: ["Membre de l'équipe marocaine"],
            en: ["Member of the Moroccan team"]
        },
        description: {
            fr: "Participation au sein de l'équipe marocaine dans le cadre d'une semaine artistique et interculturelle au Maroc, accueillant un groupe espagnol.",
            en: "Participation as a member of the Moroccan team in a week-long artistic and intercultural program in Morocco, welcoming a group from Spain."
        },
        tags: {
            fr: ["Échange interculturel", "Collaboration", "Art"],
            en: ["Intercultural exchange", "Collaboration", "Art"]
        }
    }
];



function displayEngagements(language = currentLanguage) {
    const container = document.getElementById("engagements-content");

    if (!container) return;

    container.innerHTML = engagementsData.map((item, index) => `
        <article class="engagement-card">
            <div class="engagement-card-top">
                <span class="engagement-number">
                    0${index + 1}
                </span>
                <span class="engagement-period">
                    ${item.period}
                </span>
            </div>

            <div class="engagement-card-content">
                <h3>${item.title}</h3>

                <p class="engagement-role">
                    ${item.roles[language].join(" · ")}
                </p>

                <p class="engagement-description">
                    ${item.description[language]}
                </p>

                <div class="engagement-tags">
                    ${item.tags[language].map(tag => `
                        <span>${tag}</span>
                    `).join("")}
                </div>
            </div>
        </article>
    `).join("");
}

// ==========================================
// AFFICHAGE DES EXPÉRIENCES
// ==========================================


function displayExperiences(language = currentLanguage) {
    const container = document.getElementById("experiences-content");

    if (!container) return;

    container.innerHTML = experiencesData.map((experience, index) => {
        const company = typeof experience.company === "string"
            ? experience.company
            : experience.company[language];

        const technologies = Array.isArray(experience.technologies)
            ? experience.technologies
            : experience.technologies[language];

        return `
            <article class="experience-card">
                <div class="experience-card-top">
                    <span class="experience-number">
                        0${index + 1}
                    </span>
                    <span class="experience-period">
                        ${experience.period[language]}
                    </span>
                </div>

                <div class="experience-card-content">
                    <span class="experience-category">
                        ${experience.category[language]}
                    </span>

                    <h3>${company}</h3>

                    <p class="experience-position">
                        ${experience.position[language]}
                    </p>

                    <p class="experience-summary">
                        ${experience.summary[language]}
                    </p>

                    <div class="experience-tags">
                        ${technologies.slice(0, 4).map(tech => `
                            <span>${tech}</span>
                        `).join("")}
                    </div>

                    <button
                        class="experience-details-btn"
                        data-experience-id="${experience.id}"
                        type="button">
                        ${language === "fr" ? "Voir les détails" : "View details"}
                        <span aria-hidden="true">→</span>
                    </button>
                </div>
            </article>
        `;
    }).join("");

    container.querySelectorAll(".experience-details-btn").forEach(button => {
        button.addEventListener("click", () => {
            openExperienceDetails(button.dataset.experienceId, language);
        });
    });
}


// ==========================================
// FENÊTRE DÉTAILLÉE D'UNE EXPÉRIENCE
// ==========================================


function openExperienceDetails(experienceId, language = currentLanguage) {
    const experience = experiencesData.find(item => item.id === experienceId);

    if (!experience) return;

    const company = typeof experience.company === "string"
        ? experience.company
        : experience.company[language];

    const technologies = Array.isArray(experience.technologies)
        ? experience.technologies
        : experience.technologies[language];

    const oldModal = document.getElementById("experience-modal");
    if (oldModal) oldModal.remove();

    const modal = document.createElement("div");
    modal.id = "experience-modal";
    modal.className = "experience-modal";

    modal.innerHTML = `
        <div class="experience-modal-content" role="dialog" aria-modal="true">

            <button class="experience-modal-close" type="button"
                aria-label="${language === "fr" ? "Fermer" : "Close"}">
                &times;
            </button>

            <span class="experience-category">
                ${experience.category[language]}
            </span>

            <h2>${company}</h2>

            <p class="experience-modal-position">
                ${experience.position[language]}
            </p>

            <div class="experience-modal-meta">
                <span>📍 ${experience.location[language]}</span>
                <span>▣ ${experience.period[language]}</span>
            </div>

            <div class="experience-detail-section">
                <h3>${language === "fr" ? "Présentation" : "Overview"}</h3>
                <p>${experience.summary[language]}</p>
            </div>

            <div class="experience-detail-section">
                <h3>${language === "fr" ? "Missions et réalisations" : "Responsibilities and achievements"}</h3>
                <ul>
                    ${experience.missions[language].map(mission => `
                        <li>${mission}</li>
                    `).join("")}
                </ul>
            </div>

            <div class="experience-detail-section experience-result">
                <h3>${language === "fr" ? "Résultat et apport" : "Outcome and contribution"}</h3>
                <p>${experience.result[language]}</p>
            </div>

            <div class="experience-detail-section">
                <h3>${language === "fr" ? "Environnement et compétences" : "Tools and skills"}</h3>
                <div class="experience-tags">
                    ${technologies.map(tech => `<span>${tech}</span>`).join("")}
                </div>
            </div>

            ${experience.github ? `
                <div class="experience-detail-section experience-github-section">
                    <a class="experience-github-link"
                       href="${experience.github}"
                       target="_blank"
                       rel="noopener noreferrer">
                        ${language === "fr" ? "Voir le code sur GitHub" : "View source code on GitHub"} ↗
                    </a>
                </div>
            ` : ""}

        </div>
    `;

    document.body.appendChild(modal);
    document.body.classList.add("modal-open");

    const closeModal = () => {
        modal.remove();
        document.body.classList.remove("modal-open");
        document.removeEventListener("keydown", handleEscape);
    };

    const handleEscape = (event) => {
        if (event.key === "Escape") closeModal();
    };

    modal.querySelector(".experience-modal-close")
        .addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", handleEscape);
}


// ==========================================
// AFFICHAGE DES COMPÉTENCES
// ==========================================


// ==========================================
// CONFIGURATION ET ÉTAT
// ==========================================

let currentLanguage = "fr";
let activeProjectFilter = "all";

const languageButton = document.getElementById("language-toggle");

const projectCategories = [
    "all",
    "erp",
    "data",
    "optimization",
    "industrial",
    "business"
];


// ==========================================
// OUTILS
// ==========================================

function getProjectImages(project) {
    if (!project.image) return [];
    return Array.isArray(project.image)
        ? project.image
        : [project.image];
}

function getProjectGithub(project) {
    if (!project.github) return "";

    // Accepte aussi les anciennes URLs écrites en Markdown.
    const markdownMatch = project.github.match(/\((https?:\/\/[^)]+)\)/);
    return markdownMatch ? markdownMatch[1] : project.github;
}


// ==========================================
// AFFICHAGE DES COMPÉTENCES
// ==========================================


// Visuels associés aux compétences :
// Les logos Devicon sont utilisés lorsqu'ils existent.
// Les autres compétences utilisent des initiales ou des symboles.

// ==========================================
// DONNÉES ET AFFICHAGE DES COMPÉTENCES
// ==========================================



const skillsData = [
    {
        title: {
            fr: "Conseil SI et processus métiers",
            en: "Information Systems Consulting & Business Processes"
        },
        items: [
            {label: { fr: "Bizagi Modeler", en: "Bizagi Modeler" },
             logo: "https://img.utdstc.com/icon/4c9/33c/4c933cb96d4d64170e0c5e0e07e8e6fbc0ad8c2602728b6454f09ac1340e5f64:200",
             logoBg: "#E8EEF7"},
            { label: { fr: "Analyse des besoins", en: "Requirements Analysis" }, tag: true },
            { label: { fr: "Analyse fonctionnelle", en: "Functional Analysis" }, tag: true },
            { label: { fr: "Étude Fit-Gap", en: "Fit-Gap Analysis" }, tag: true },
            { label: { fr: "Modélisation BPMN", en: "BPMN Modeling" }, tag: true },
            { label: { fr: "Optimisation des processus", en: "Process Optimization" }, tag: true },
            { label: { fr: "P2P / O2C", en: "P2P / O2C" }, tag: true },
            { label: { fr: "MTO / MTS", en: "MTO / MTS" }, tag: true },
            { label: { fr: "Digitalisation", en: "Digitalization" }, tag: true }
        ]
    },
    {
        title: {
            fr: "ERP et transformation digitale",
            en: "ERP & Digital Transformation"
        },
        items: [
            {label: { fr: "Odoo 18 Community", en: "Odoo 18 Community" },
             logo: "https://cdn.simpleicons.org/odoo",
             logoBg: "#FCE8E4"},
            { label: { fr: "Odoo 20", en: "Odoo 20" },
             logo: "https://cdn.simpleicons.org/odoo",
             logoBg: "#FCE8E4"},
            { label: { fr: "Modules OCA", en: "OCA Modules" },
             logo: "https://cdn.simpleicons.org/odoo",
             logoBg: "#FCE8E4"},
            { label: { fr: "SAP S/4HANA", en: "SAP S/4HANA" },
             logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL1Dj1rzp47HHr0mFEe-m9nZfge9mcdmKJpXS1RR-2Fw&s=10", logoBg: "#E2F0FA" },
            { label: { fr: "SAP Fiori", en: "SAP Fiori" },
             logo: "https://media.licdn.com/dms/image/v2/D4E12AQHR0XOlYnGGFQ/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1702456840574?e=2147483647&v=beta&t=MgqM318fM8nQCAmZ-6iXpMz13tzUJLOhbfpUFaCbFsU", logoBg: "#E2F0FA" },
            { label: { fr: "SAP GUI", en: "SAP GUI" },
             logo: "https://toppng.com/uploads/preview/sap-logo-vector-11573942505cqxaqpwu0h.png", logoBg: "#E2F0FA" },
            { label: { fr: "Productys Manager", en: "Productys Manager" },
             logo: "https://productys.com/wp-content/uploads/2026/08/logo-MANAGER-1.webp", logoBg: "#E8EEF7" },
            { label: { fr: "MES", en: "MES" },tag: true },
            { label: { fr: "Agents IA dans Odoo", en: "AI Agents in Odoo" },tag: true},
            { label: { fr: "Développements spécifiques", en: "Custom Developments" },tag: true},
            { label: { fr: "Migration de données", en: "Data Migration" }, tag: true },
            { label: { fr: "Reprise de données", en: "Data Takeover" }, tag: true },
            { label: { fr: "Échanges IDoc", en: "IDoc Exchanges" }, tag: true }
        ]
    },
    {
        title: {
            fr: "Data Analytics, BI et programmation",
            en: "Data Analytics, BI & Programming"
        },
        items: [
            {label: { fr: "Python", en: "Python" },
             logo: "https://similarpng.com/_next/image/?url=https%3A%2F%2Fimage.similarpng.com%2Ffile%2Fsimilarpng%2Fvery-thumbnail%2F2021%2F12%2FPython-programming-logo-on-transparent-background-PNG.png&w=3840&q=75",
             logoBg: "#E8F1FA"},
            { label: { fr: "SQL", en: "SQL" }, devicon: "devicon-azuresqldatabase-plain colored" },
            { label: { fr: "MySQL", en: "MySQL" },
             logo: "https://cdn.simpleicons.org/mysql", logoBg: "#E3F2F8" },
            { label: { fr: "SQLite", en: "SQLite" },
             logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzi9irf1MmIt8Xcvt31Ra2sY0IHU0xRNLA3ubUrx-RXA&s=10", logoBg: "#E8F1FA" },
            { label: { fr: "C", en: "C" },
             logo: "https://www.pngfind.com/pngs/m/280-2802676_c-language-global-or-external-variables-with-examples.png", logoBg: "#E8EEF7" },
            { label: { fr: "HTML", en: "HTML" },
             logo: "https://cdn.simpleicons.org/html5", logoBg: "#FCE9E2" },
            { label: { fr: "PostgreSQL", en: "PostgreSQL" },
             logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrfTk_KbMLyRjIG-IcuHiGp8OBl-AYJnnLpAAoOZegXw&s=10", logoBg: "#FCE9E2" },
            

{ label: { fr: "Pandas", en: "Pandas" },
  logo: "https://cdn.simpleicons.org/pandas", logoBg: "#EEE9FA" },

{ label: { fr: "NumPy", en: "NumPy" },
  logo: "https://cdn.simpleicons.org/numpy", logoBg: "#E4F1F8" },

{ label: { fr: "Power BI", en: "Power BI" },
  logo: "https://zonalogo.com/assets/microsoft-power-bi-logo-png-svg.webp", logoBg: "#FFF4D6" },

{ label: { fr: "Power Query", en: "Power Query" },
  logo: "https://www.ted.com.my/wp-content/uploads/2022/01/power-query-level-2.png", logoBg: "#E8EEF7" },


{ label: { fr: "Excel avancé", en: "Advanced Excel" },
  logo: "https://png.pngtree.com/element_our/sm/20180627/sm_5b33460f04516.jpg", logoBg: "#E2F2E9" },

{ label: { fr: "VBA", en: "VBA" },
  logo: "https://www.svgrepo.com/show/374159/vba.svg", logoBg: "#E2F2E9" },

{ label: { fr: "SPSS", en: "SPSS" },
  logo: "https://icon2.cleanpng.com/20180523/ets/avqc736zy.webp", logoBg: "#E8EEF7" },
            { label: { fr: "Nettoyage et transformation des données", en: "Data Cleaning & Transformation" }, tag: true },
            { label: { fr: "Statistiques et visualisation", en: "Statistics & Visualization" }, tag: true },
            { label: { fr: "DAX", en: "DAX" },tag : true },
        ]
    },
    {
        title: {
            fr: "Intelligence artificielle",
            en: "Artificial Intelligence"
        },
        items: [
            
           

{ label: { fr: "YOLOv8", en: "YOLOv8" },
  logo: "https://www.tuplio.com/tuplio/assets/images/brands-integrations/ml/yolo.svg", logoBg: "#FCE9E2" },

{ label: { fr: "LSTM", en: "LSTM" },
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqSbz-2u04aPLwFY4GPwStcbTL8aVZYTAGPSpPXyo8Gg&s", logoBg: "#EEE9FA" },


{ label: { fr: "MediaPipe", en: "MediaPipe" },
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4lcbp-XXK_bO_K9i3rNtXg5D5bYRVf01LEOA_k3Q7fksgLdpfgXoAmaU&s=10", logoBg: "#E5EFF8" },

{ label: { fr: "OpenCV", en: "OpenCV" },
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG7YcJQxw1UkK8tnBfMu5vILgDX6ZQ44jMOGUCRZi9cQ&s=10", logoBg: "#FCE9E2" },

{ label: { fr: "PyTorch Geometric / GNN", en: "PyTorch Geometric / GNN" },
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7TWEKfv_LiplqI9sAfh3ksp9WlS3pK8-ATB1kD7R0reIvy2FSHgI1HCQl&s=10", logoBg: "#FCE9E2" },
            { label: { fr: "Agents intelligents et LLM", en: "Intelligent Agents & LLMs" }, tag : true },
            { label: { fr: "Analyse prédictive", en: "Predictive Analytics" }, tag: true },
            { label: { fr: "Computer Vision", en: "Computer Vision" },tag : true},
            { label: { fr: "Machine Learning", en: "Machine Learning" }, tag : true },
            { label: { fr: "Deep Learning", en: "Deep Learning" },tag : true },
            { label: { fr: "Isolation Forest", en: "Isolation Forest" },tag : true },
            { label: { fr: "Simulation probabiliste et Monte Carlo", en: "Probabilistic & Monte Carlo Simulation" }, tag: true }
        ]
    },
    {
        title: {
            fr: "Génie industriel et amélioration continue",
            en: "Industrial Engineering & Continuous Improvement"
        },
        items: [
            { label: { fr: "GMAO", en: "CMMS" },tag: true },
            { label: { fr: "Lean Management", en: "Lean Management" }, tag: true },
            { label: { fr: "Six Sigma", en: "Six Sigma" }, tag: true },
            { label: { fr: "5S", en: "5S" }, tag: true },
            { label: { fr: "VSM", en: "VSM" }, tag: true },
            { label: { fr: "Kaizen", en: "Kaizen" }, tag: true },
            { label: { fr: "AMDEC", en: "FMEA" }, tag: true },
            { label: { fr: "QRQC, 8D et A3", en: "QRQC, 8D & A3" }, tag: true },
            { label: { fr: "DMAIC et SIPOC", en: "DMAIC & SIPOC" }, tag: true },
            { label: { fr: "Gemba et MSA", en: "Gemba & MSA" }, tag: true },
            { label: { fr: "Cp / Cpk et DPMO", en: "Cp / Cpk & DPMO" }, tag: true },
            

{ label: { fr: "TIA Portal", en: "TIA Portal" },
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCqyL7SMkftNJnf01TNvuyssJ-BPQmfWwG_Z88-c_N8g&s=10", logoBg: "#E8EEF7" },

{ label: { fr: "LabVIEW", en: "LabVIEW" },
  logo: "https://toppng.com/uploads/preview/lv-labview-logo-115631769700oerl2vxr1.png", logoBg: "#E8EEF7" },

{ label: { fr: "Arduino", en: "Arduino" },
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRogftjT834281N8av6RMoEIVk0f2nLpnbzbO563nHcHA&s=10", logoBg: "#DFF3F5" },
        ]
    },
    {
        title: {
            fr: "Optimisation, simulation et outils techniques",
            en: "Optimization, Simulation & Technical Tools"
        },
        items: [
            { label: { fr: "Programmation linéaire en nombres entiers", en: "Integer Linear Programming" }, tag: true },
            { label: { fr: "Algorithmes génétiques", en: "Genetic Algorithms" }, tag: true },
            { label: { fr: "Méthodes gloutonnes et programmation dynamique", en: "Greedy Algorithms & Dynamic Programming" }, tag: true },
            { label: { fr: "AHP, TOPSIS et PROMETHEE", en: "AHP, TOPSIS & PROMETHEE" }, tag: true },
            
            { label: { fr: "Arena", en: "Arena" },
             logo: "https://img-c.udemycdn.com/course/480x270/6588071_0797_4.jpg?w=3840&q=75", logoBg: "#E8EEF7" },
            { label: { fr: "PyBullet", en: "PyBullet" },
             logo: "https://pybullet-industrial.readthedocs.io/en/latest/_static/header_logo.png", logoBg: "#E8EEF7" },
            { label: { fr: "MATLAB", en: "MATLAB" },
             logo: "https://w7.pngwing.com/pngs/710/577/png-transparent-matlab-symbol-thumbnail.png", logoBg: "#FCE9E2" },
            { label: { fr: "Mathematica", en: "Mathematica" },
             logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVipKMzCn0J1Rrxky4ZVryKJJp1N54LwyKDpgxA8NyxW397sQFb1diODg&s=10", logoBg: "#E8EEF7" },
            { label: { fr: "CATIA V5", en: "CATIA V5" },
             logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL51Ouu8Pq25UPF4LPTxd6lDTghd6TECTjbBGuGhpFKQ&s=10", logoBg: "#E8EEF7" },
            { label: { fr: "FreeCAD", en: "FreeCAD" },
             logo: "https://repository-images.githubusercontent.com/5736080/982c5fba-1a6f-4547-a430-96fbb275e6d0", logoBg: "#E8EEF7" },
            { label: { fr: "Impact10", en: "Impact10" },
             logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNjg-GcyNB3oyK9BuFnD7YOQgUQ2dECJtQ7L6QMUs9_w&s=10", logoBg: "#E8EEF7" },
            { label: { fr: "Matplotlib", en: "Matplotlib" },
             logo: "https://miro.medium.com/1*I0t-fLjyUZ3XnJLRW1B-uQ.png", logoBg: "#E5EFF8" },
            { label: { fr: "Streamlit", en: "Streamlit" },
             logo: "https://cdn.simpleicons.org/streamlit", logoBg: "#FCE9E2" },
            { label: { fr: "PyQt6", en: "PyQt6" },
             logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTf8e1Pqx8iRF1Kb9MImgEC2Ie-KFcnj3n_te1qzHvDB3lCXI_M8ech5M&s=10", logoBg: "#E8EEF7" },
            { label: { fr: "Tkinter", en: "Tkinter" },
             logo: "https://w7.pngwing.com/pngs/679/344/png-transparent-wing-ide-integrated-development-environment-python-computer-software-eric-raspberry-miscellaneous-monochrome-computer-program-thumbnail.png", logoBg: "#E8EEF7" },
        ]
    },
    {
        title: {
            fr: "Gestion de projet et outils collaboratifs",
            en: "Project Management & Collaboration Tools"
        },
        items: [
            { label: { fr: "Scrum", en: "Scrum" }, tag: true },
            { label: { fr: "Méthodes agiles", en: "Agile Methods" }, tag: true },
            { label: { fr: "User Stories", en: "User Stories" }, tag: true },
            { label: { fr: "Critères d'acceptation", en: "Acceptance Criteria" }, tag: true },
            { label: { fr: "Planning Poker", en: "Planning Poker" }, tag: true },
            { label: { fr: "Sprint Planning", en: "Sprint Planning" }, tag: true },
            { label: { fr: "Burndown Chart", en: "Burndown Chart" }, tag: true },
            { label: { fr: "Jira", en: "Jira" },
  logo: "https://cdn.simpleicons.org/jira", logoBg: "#E5EFF8" },

{ label: { fr: "Microsoft Project", en: "Microsoft Project" },
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6nxFohQQIA1T9esyEizB5ol4dMkoD3Lb6MgBHIBokYQ&s=10", logoBg: "#E5EFF8" },

{ label: { fr: "PowerPoint", en: "PowerPoint" },
  logo: "https://static.vecteezy.com/system/resources/thumbnails/038/600/538/small/powerpoint-icon-microsoft-logo-office-app-presentation-computer-file-program-symbol-work-application-concept-document-free-vector.jpg", logoBg: "#FCE9E2" },

{ label: { fr: "Word", en: "Word" },
  logo: "https://static.vecteezy.com/system/resources/thumbnails/017/396/823/small/microsoft-word-mobile-apps-logo-free-png.png", logoBg: "#E5EFF8" },

{ label: { fr: "Access", en: "Access" },
  logo: "https://www.logo.wine/a/logo/Microsoft_Access/Microsoft_Access-Logo.wine.svg", logoBg: "#F8E5E8" },

        ]
    },
    {
        title: {
            fr: "Communication, business et management",
            en: "Communication, Business & Management"
        },
        items: [
            { label: { fr: "Communication professionnelle", en: "Professional Communication" }, tag: true },
            { label: { fr: "Prise de parole en public", en: "Public Speaking" }, tag: true },
            { label: { fr: "Animation et présentation", en: "Event Hosting & Presentation" }, tag: true },
            { label: { fr: "Coordination", en: "Coordination" }, tag: true },
            { label: { fr: "Commerce international", en: "International Business" }, tag: true },
            { label: { fr: "Marketing", en: "Marketing" }, tag: true },
            { label: { fr: "Négociation commerciale", en: "Business Negotiation" }, tag: true },
            { label: { fr: "Analyse de marché", en: "Market Analysis" }, tag: true },
            { label: { fr: "Comptabilité générale", en: "Financial Accounting" }, tag: true },
            { label: { fr: "Notions de finance", en: "Finance Fundamentals" }, tag: true },
            { label: { fr: "Management", en: "Management" }, tag: true }
        ]
    }
];




function displaySkills(language) {
    const container = document.getElementById("skills-content");
    if (!container) return;

    const sectionLabels = [
        { fr: "Compétences fonctionnelles", en: "Functional Skills" },
        { fr: "Intégration et échanges", en: "Integration & Data Exchange" },
        { fr: "Compétences analytiques", en: "Analytical Skills" },
        { fr: "Domaines et techniques", en: "Domains & Techniques" },
        { fr: "Méthodes et outils", en: "Methods & Tools" },
        { fr: "Méthodes d'optimisation", en: "Optimization Methods" },
        { fr: "Méthodes agiles", en: "Agile Methods" },
        { fr: "Compétences transversales", en: "Transferable Skills" }
    ];

    container.innerHTML = skillsData.map((category, categoryIndex) => {
        const softwareItems = category.items.filter(item => !item.tag);
        const methodItems = category.items.filter(item => item.tag);

        const softwareHTML = softwareItems.length ? `
            <div class="skill-carousel">
                <button
                    class="skill-arrow skill-arrow-left"
                    type="button"
                    aria-label="${language === "fr" ? "Défiler vers la gauche" : "Scroll left"}"
                    data-direction="-1">
                    <
                </button>

                <div class="skill-items-track"
                     id="skill-track-${categoryIndex}"
                     tabindex="0">
                    ${softwareItems.map(item => {
                        const label = item.label[language];

                        const visual = item.logo
                            ? `<img src="${item.logo}" alt="" class="skill-logo" loading="lazy">`
                            : item.devicon
                            ? `<i class="${item.devicon}" aria-hidden="true"></i>`
                            : `<span class="skill-icon-fallback" aria-hidden="true">✦</span>`;

                        return `
                            <div class="skill-item">
                                <div class="skill-icon" style="--icon-bg: ${item.logoBg || '#E8EEF7'}">
                                ${visual}
                                </div>
                                <span class="skill-label">${label}</span>
                            </div>
                        `;
                    }).join("")}
                </div>

                <button
                    class="skill-arrow skill-arrow-right"
                    type="button"
                    aria-label="${language === "fr" ? "Défiler vers la droite" : "Scroll right"}"
                    data-direction="1">
                    >
                </button>
            </div>
        ` : "";

        const methodsHTML = methodItems.length ? `
            <div class="skill-methods">
                <h4 class="skill-methods-title">
                    ${sectionLabels[categoryIndex][language]}
                </h4>

                <div class="skill-methods-list">
                    ${methodItems.map(item => `
                        <span class="skill-method-tag">
                            ${item.label[language]}
                        </span>
                    `).join("")}
                </div>
            </div>
        ` : "";

        return `
            <article class="skill-category">
                <h3 class="skill-category-title">
                    <span class="skill-category-number">
                        ${String(categoryIndex + 1).padStart(2, "0")}.
                    </span>
                    ${category.title[language]}
                </h3>

                ${softwareHTML}
                ${methodsHTML}
            </article>
        `;
    }).join("");

    container.querySelectorAll(".skill-arrow").forEach(button => {
        button.addEventListener("click", () => {
            const track = button.parentElement.querySelector(".skill-items-track");
            if (!track) return;

            const direction = Number(button.dataset.direction);

            track.scrollBy({
                left: direction * 300,
                behavior: "smooth"
            });
        });
    });
}



// ==========================================
// AFFICHAGE DE LA FORMATION
// ==========================================

function displayEducation(language) {
    const t = translations[language];
    const container = document.getElementById("education-content");
    if (!container) return;

    container.innerHTML = `
        <article class="education-card">
            <span class="education-date">2022 - 2027</span>
            <h3>${t.educationENSA}</h3>
            <p>${t.educationENSADegree}</p>
            <p>${t.educationENSAOption}</p>
        </article>

        <article class="education-card">
            <span class="education-date">2023 - 2028</span>
            <h3>${t.educationENCG}</h3>
            <p>${t.educationENCGDegree}</p>
            <p>${t.educationENCGLevel}</p>
        </article>
    `;
}


// ==========================================
// LIBELLÉS DES FILTRES
// ==========================================

function getFilterLabels(language) {
    const t = translations[language];

    return {
        all: t.allProjects,
        erp: t.erp,
        data: t.data,
        optimization: t.optimization,
        industrial: t.industrial,
        business: t.business
    };
}


// ==========================================
// AFFICHAGE DES FILTRES
// ==========================================

function displayProjectFilters(language) {
    const container = document.getElementById("project-filters");
    if (!container) return;

    const labels = getFilterLabels(language);

    container.innerHTML = projectCategories.map(category => `
        <button
            class="project-filter ${activeProjectFilter === category ? "active" : ""}"
            data-filter="${category}"
            type="button"
            aria-pressed="${activeProjectFilter === category}">
            ${labels[category]}
        </button>
    `).join("");

    container.querySelectorAll(".project-filter").forEach(button => {
        button.addEventListener("click", () => {
            activeProjectFilter = button.dataset.filter;
            displayProjectFilters(currentLanguage);
            displayFeaturedProjects(currentLanguage);
            displayProjects(currentLanguage);
        });
    });
}


// ==========================================
// CARTE D'UN PROJET PRINCIPAL
// ==========================================

function createFeaturedProjectCard(project, language) {
    const t = translations[language];
    const images = getProjectImages(project);
    const image = images[0];

    const title = project.title[language];
    const description = project.description[language];
    const technologies = project.technologies || [];

    return `
        <article class="featured-project-card">

            <div class="featured-project-visual">
                ${image ? `
                    <img
                        src="${image}"
                        alt="${title}"
                        loading="lazy">
                ` : `
                    <div class="project-placeholder">
                        <span>ACADEMIC PROJECT</span>
                        <strong>${project.id.toUpperCase()}</strong>
                    </div>
                `}

                <span class="featured-number">
                    ${String(projectsData.filter(p => p.main).indexOf(project) + 1).padStart(2, "0")}
                </span>
            </div>

            <div class="featured-project-content">

                <span class="project-label">
                    ${language === "fr" ? "PROJET PRINCIPAL" : "FEATURED PROJECT"}
                </span>

                <h3>${title}</h3>

                <p class="project-description">${description}</p>

                <div class="project-tags">
                    ${technologies.map(tech => `
                        <span>${tech}</span>
                    `).join("")}
                </div>

                <div class="featured-project-footer">
                    <span class="project-domain">
                        ${getFilterLabels(language)[project.category[0]] || ""}
                    </span>

                    <button
                        class="project-details-button"
                        type="button"
                        data-project="${project.id}">
                        ${t.viewDetails}
                        <span aria-hidden="true">↗</span>
                    </button>
                </div>

            </div>
        </article>
    `;
}


// ==========================================
// AFFICHAGE DES PROJETS PRINCIPAUX
// ==========================================

function displayFeaturedProjects(language) {
    const container = document.getElementById("featured-projects-content");
    if (!container) return;

    const featuredProjects = projectsData.filter(project =>
        project.main &&
        (
            activeProjectFilter === "all" ||
            project.category.includes(activeProjectFilter)
        )
    );

    if (featuredProjects.length === 0) {
        container.innerHTML = `
            <p class="no-projects">
                ${language === "fr"
                    ? "Aucun projet principal dans cette catégorie."
                    : "No featured projects in this category."}
            </p>
        `;
        return;
    }

    container.innerHTML = `
        <div class="featured-projects-grid">
            ${featuredProjects.map(project =>
                createFeaturedProjectCard(project, language)
            ).join("")}
        </div>
    `;

    attachProjectDetailEvents(container, language);
}


// ==========================================
// CARTE D'UN PROJET COMPLÉMENTAIRE
// ==========================================

function createSecondaryProjectCard(project, language) {
    const t = translations[language];
    const technologies = project.technologies || [];
    const images = getProjectImages(project);
    const image = images[0];

    return `
        <article class="secondary-project-card">

            ${image ? `
                <div class="secondary-project-image">
                    <img
                        src="${image}"
                        alt="${project.title[language]}"
                        loading="lazy">
                </div>
            ` : ""}

            <div class="secondary-project-content">

                <span class="secondary-project-label">
                    ${language === "fr" ? "PROJET COMPLÉMENTAIRE" : "ADDITIONAL PROJECT"}
                </span>

                <h3>${project.title[language]}</h3>

                <p>${project.description[language]}</p>

                ${project.result ? `
                    <div class="secondary-project-result">
                        <strong>${t.results}</strong>
                        <p>${project.result[language]}</p>
                    </div>
                ` : ""}

                <div class="project-tags">
                    ${technologies.map(tech => `
                        <span>${tech}</span>
                    `).join("")}
                </div>

            </div>
        </article>
    `;
}


// ==========================================
// AFFICHAGE DES PROJETS COMPLÉMENTAIRES
// ==========================================

function displayProjects(language) {
    const container = document.getElementById("projects-content");
    if (!container) return;

    const secondaryProjects = projectsData.filter(project =>
        !project.main &&
        (
            activeProjectFilter === "all" ||
            project.category.includes(activeProjectFilter)
        )
    );

    if (secondaryProjects.length === 0) {
        container.innerHTML = `
            <p class="no-projects">
                ${language === "fr"
                    ? "Aucun projet complémentaire dans cette catégorie."
                    : "No additional projects in this category."}
            </p>
        `;
        return;
    }

    container.innerHTML = `
        <div class="secondary-projects-grid">
            ${secondaryProjects.map(project =>
                createSecondaryProjectCard(project, language)
            ).join("")}
        </div>
    `;
}


// ==========================================
// ÉVÉNEMENTS DES FICHES DÉTAILLÉES
// ==========================================

function attachProjectDetailEvents(container, language) {
    container.querySelectorAll(".project-details-button").forEach(button => {
        button.addEventListener("click", () => {
            const project = projectsData.find(
                item => item.id === button.dataset.project
            );

            if (project) {
                openProjectDetails(project, language);
            }
        });
    });
}


// ==========================================
// FICHE DÉTAILLÉE D'UN PROJET
// ==========================================

function openProjectDetails(project, language) {
    const t = translations[language];

    const oldModal = document.getElementById("project-modal");
    if (oldModal) oldModal.remove();

    const images = getProjectImages(project);
    const github = getProjectGithub(project);

    const resources = [];

    if (github) {
        resources.push(`
            <a href="${github}" target="_blank" rel="noopener noreferrer">
                GitHub - ${language === "fr" ? "Code source" : "Source code"}
                <span aria-hidden="true">↗</span>
            </a>
        `);
    }

    if (project.report) {
        resources.push(`
            <a href="${project.report}" target="_blank" rel="noopener noreferrer">
                PDF - ${language === "fr" ? "Rapport" : "Report"}
                <span aria-hidden="true">↗</span>
            </a>
        `);
    }

    if (project.video) {
        resources.push(`
            <a href="${project.video}" target="_blank" rel="noopener noreferrer">
                ${language === "fr" ? "Voir la démonstration" : "Watch demonstration"}
                <span aria-hidden="true">↗</span>
            </a>
        `);
    }

    const modal = document.createElement("div");
    modal.id = "project-modal";
    modal.className = "project-modal";

    modal.innerHTML = `
        <div class="project-modal-content" role="dialog" aria-modal="true">

            <button class="modal-close" type="button"
                    aria-label="${language === "fr" ? "Fermer" : "Close"}">
                &times;
            </button>

            <div class="modal-header">
                <span class="project-label">
                    ${language === "fr" ? "PROJET PRINCIPAL" : "FEATURED PROJECT"}
                </span>
                <h2>${project.title[language]}</h2>
                <p>${project.description[language]}</p>
            </div>

            ${images.length ? `
                <div class="modal-project-gallery">
                    ${images.map(image => `
                        <img
                            src="${image}"
                            alt="${project.title[language]}"
                            loading="lazy">
                    `).join("")}
                </div>
            ` : ""}

            ${project.objective ? `
                <section class="modal-project-section">
                    <h3>${t.objective}</h3>
                    <p>${project.objective[language]}</p>
                </section>
            ` : ""}

            ${project.work && project.work[language] ? `
                <section class="modal-project-section">
                    <h3>${t.work}</h3>
                    <ul>
                        ${project.work[language].map(item => `
                            <li>${item}</li>
                        `).join("")}
                    </ul>
                </section>
            ` : ""}

            ${project.result ? `
                <section class="modal-project-section modal-result">
                    <h3>${t.results}</h3>
                    <p>${project.result[language]}</p>
                </section>
            ` : ""}

            <section class="modal-project-section">
                <h3>${t.technologies}</h3>
                <div class="project-tags">
                    ${(project.technologies || []).map(tech => `
                        <span>${tech}</span>
                    `).join("")}
                </div>
            </section>

            ${resources.length ? `
                <section class="modal-project-section">
                    <h3>${language === "fr" ? "Ressources du projet" : "Project resources"}</h3>
                    <div class="project-resources">
                        ${resources.join("")}
                    </div>
                </section>
            ` : ""}

        </div>
    `;

    document.body.appendChild(modal);
    document.body.classList.add("modal-open");

    const closeButton = modal.querySelector(".modal-close");

    function closeModal() {
        modal.remove();
        document.body.classList.remove("modal-open");
        document.removeEventListener("keydown", handleEscape);
    }

    function handleEscape(event) {
        if (event.key === "Escape") closeModal();
    }

    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", handleEscape);
}


// ==========================================
// CHANGEMENT DE LANGUE
// ==========================================

function updateLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (translations[language][key] !== undefined) {
            element.textContent = translations[language][key];
        }
    });

    displaySkills(language);
    displayEducation(language);
    displayProjectFilters(language);
    displayFeaturedProjects(language);
    displayProjects(language);
    displayExperiences(language);
    displayCertifications(language);
    displayEngagements(language);
    
    document.documentElement.lang = language;

    if (languageButton) {
        languageButton.textContent = language === "fr" ? "EN" : "FR";
    }
}


const certificationsData = [
    {
        id: "sap-activate",
        title: "SAP Certified - Project Manager - SAP Activate",
        titleEn: "SAP Certified - Project Manager - SAP Activate",
        domain: "SAP Activate",
        domainEn: "SAP Activate",
        status: "En préparation",
        statusEn: "In preparation"
    },
    {
        id: "sap-business-processes",
        title: "SAP Certified - Implementation Consultant - End-to-End Business Processes in SAP",
        titleEn: "SAP Certified - Implementation Consultant - End-to-End Business Processes in SAP",
        domain: "SAP S/4HANA - Processus métiers",
        domainEn: "SAP S/4HANA - Business Processes",
        status: "En préparation",
        statusEn: "In preparation"
    }
];

function displayCertifications(language = currentLanguage) {
    const container = document.getElementById("certifications-content");

    if (!container) return;

    container.innerHTML = certificationsData.map(certification => `
        <article class="certification-card">
            <div class="certification-icon">
                <span>SAP</span>
            </div>

            <div class="certification-info">
                <span class="certification-domain">
                    ${language === "fr" ? certification.domain : certification.domainEn}
                </span>

                <h3>
                    ${language === "fr" ? certification.title : certification.titleEn}
                </h3>

                <span class="certification-status">
                    <span class="status-dot"></span>
                    ${language === "fr" ? certification.status : certification.statusEn}
                </span>
            </div>
        </article>
    `).join("");
}

// ==========================================
// INITIALISATION
// ==========================================

if (languageButton) {
    languageButton.addEventListener("click", () => {
        const newLanguage = currentLanguage === "fr" ? "en" : "fr";
        updateLanguage(newLanguage);
    });
}

updateLanguage("fr");


/* ==========================================
   CURSEUR PERSONNALISÉ
========================================== */

(function initCustomCursor() {

    // Désactiver sur les appareils tactiles
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    const dot = document.querySelector(".cursor-dot");
    const outline = document.querySelector(".cursor-outline");

    if (!dot || !outline) return;

    document.body.classList.add("custom-cursor-enabled");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let outlineX = mouseX;
    let outlineY = mouseY;

    // Position instantanée du petit point
    document.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
    });

    // Cercle fluide qui suit le point
    function animateCursor() {

        outlineX += (mouseX - outlineX) * 0.13;
        outlineY += (mouseY - outlineY) * 0.13;

        outline.style.left = `${outlineX}px`;
        outline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Agrandir le cercle sur les éléments interactifs
    const interactiveSelector = `
        a,
        button,
        .project-card,
        .featured-project-card,
        .skill-card,
        input,
        textarea,
        select
    `;

    document.addEventListener("mouseover", (event) => {
        if (event.target.closest(interactiveSelector)) {
            outline.classList.add("is-hovering");
        }
    });

    document.addEventListener("mouseout", (event) => {
        if (
            event.target.closest(interactiveSelector) &&
            !event.relatedTarget?.closest(interactiveSelector)
        ) {
            outline.classList.remove("is-hovering");
        }
    });

})();


(function initNetworkBackground() {

    const canvas = document.getElementById("network-background");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let particles = [];
    let animationId;

    const mouse = {
        x: null,
        y: null,
        radius: 140
    };

    const colors = {
        navy: "23, 54, 93",
        gold: "182, 154, 112"
    };

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
        drawNetwork();
    }

    function createParticles() {
        particles = [];

        const count = Math.min(
            Math.floor((width * height) / 11000),
            110
        );

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                radius: Math.random() * 1.5 + 1
            });
        }
    }

    function drawNetwork() {
        ctx.clearRect(0, 0, width, height);

        // Déplacement doux des particules
        particles.forEach(p => {

            if (!reduceMotion) {
                p.x += p.vx;
                p.y += p.vy;
            }

            // Réapparition de l'autre côté de l'écran
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            // Interaction avec la souris
            if (mouse.x !== null && !reduceMotion) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius && distance > 0) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    p.x += (dx / distance) * force * 1.2;
                    p.y += (dy / distance) * force * 1.2;
                }
            }
        });

        // Dessiner les lignes entre les particules proches
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {

                const p1 = particles[i];
                const p2 = particles[j];

                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 130) {
                    const opacity = (1 - distance / 130) * 0.22;

                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(${colors.navy}, ${opacity})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }

        // Dessiner les points
        particles.forEach((p, index) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

            const color = index % 5 === 0
                ? colors.gold
                : colors.navy;

            ctx.fillStyle = `rgba(${color}, 0.38)`;
            ctx.fill();
        });
    }

    function animate() {
        drawNetwork();
        animationId = requestAnimationFrame(animate);
    }

    document.addEventListener("mousemove", event => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    document.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    if (!reduceMotion) {
        animate();
    }

})();
