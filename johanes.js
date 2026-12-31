"use strict";

// Secours : utilisé seulement si images/projet/index.json ne peut pas être lu
// (ex. ouverture directe du site en file:// sur un navigateur strict).
// La source de vérité des projets est images/projet/index.json.
const PROJETS_DATA_SECOURS = [
  {
    id: "ramp",
    nom: "RAMP",
    categorie: "WEB",
    openSource: true,
    description: {
      fr: "Outil web pour générer des numéros au hasard au format Malagasy, copier des caractères UTF-8 et sélecteur de couleur.",
      en: "Web tool to generate random numbers in Malagasy format, copy UTF-8 characters and a color picker.",
    },
    technologies: "HTML5, CSS3, JavaScript",
    vignette: "iconramp",
    vignetteExt: "png",
    prefixe: "ramp",
    lien: "https://johanes-mg.github.io/Outils-Ramp/ramp.html",
  },
  {
    id: "jojohexpress",
    nom: "JojohExpress",
    categorie: "WEB",
    openSource: true,
    description: {
      fr: "Site web de réservation et de gestion de colis, d'ajouter, modifier ou effacer des conducteurs et les véhicules de transport.",
      en: "Website for booking and managing parcels, adding, editing or deleting drivers and transport vehicles.",
    },
    technologies: "HTML5, CSS3, JavaScript, PHP",
    vignette: "iconjojohexpress",
    vignetteExt: "png",
    prefixe: "jojohexpress",
    lien: "https://github.com/Johanes-mg/JojohExpress",
  },
  {
    id: "schoolar",
    nom: "Schoolar",
    categorie: "WEB",
    openSource: true,
    description: {
      fr: "Plateforme web qui permet de faire la gestion des enseignants d'un établissement scolaire avec graphiques interactifs.",
      en: "Web platform to manage teachers of a school with interactive charts.",
    },
    technologies: "React, PHP, Vue.js",
    vignette: "iconschoolar",
    vignetteExt: "jpg",
    prefixe: "schoolar",
    lien: "https://github.com/Johanes-mg/Schoolar",
  },
  {
    id: "copyboost",
    nom: "CopyBoost",
    categorie: "DESKTOP:WINDOWS",
    openSource: true,
    description: {
      fr: "Utilitaire de copie rapide des fichiers basé sur le programme Robocopy.",
      en: "Fast file copy utility based on the Robocopy program.",
    },
    technologies: "C#, .NET 8.0, Robocopy",
    vignette: "iconcopyboost",
    vignetteExt: "jpg",
    prefixe: "copyboostcsharp",
    lien: "https://github.com/Johanes-mg/CopyBoost",
  },
  {
    id: "jbacc",
    nom: "JBacc",
    categorie: "MOBILE",
    openSource: true,
    description: {
      fr: "Application mobile d'aide à la préparation du baccalauréat avec sujets et exercices intégrés.",
      en: "Mobile app to help prepare for the baccalaureate with integrated past papers and exercises.",
    },
    technologies: "Kotlin, Android",
    vignette: "iconjbacc",
    vignetteEn: "iconjbacc-en.jpg",
    vignetteFr: "iconjbacc-fr.png",
    prefixe: "jbacckotlin",
    lien: "https://github.com/Johanes-mg/JBacc",
  },
  {
    id: "jnotes",
    nom: "JNotes",
    categorie: "MOBILE",
    openSource: true,
    description: {
      fr: "Application de calcul de notes avec leurs catégories.",
      en: "Grade calculation app with categories.",
    },
    technologies: "Kotlin, Android",
    vignette: "iconjnotes",
    vignetteEn: "iconjnotes-en.jpg",
    vignetteFr: "iconjnotes-fr.png",
    prefixe: "jnoteskotlin",
    lien: "https://github.com/Johanes-mg/JNotes",
  },
  {
    id: "marv",
    nom: "Marv",
    categorie: "WEB",
    openSource: true,
    description: {
      fr: "Site vitrine pour un jeune producteur musical. Présentation de l'artiste, de ses services et de son univers musical.",
      en: "Showcase website for a young music producer. Presentation of the artist, his services and his musical universe.",
    },
    technologies: "HTML5, CSS3, JavaScript",
    vignette: "iconmarv",
    vignetteExt: "jpg",
    prefixe: "marv",
    lien: "https://marvnathanael-4kgx.vercel.app",
  },
  {
    id: "julieanna",
    nom: "Julieanna",
    categorie: "WEB",
    openSource: true,
    description: {
      fr: "Site vitrine présentant le parcours, les formations et les compétences d'une consultante en administration des affaires.",
      en: "Showcase website presenting the career, training and skills of a business administration consultant.",
    },
    technologies: "HTML5, CSS3, JavaScript",
    vignette: "iconjulieanna",
    vignetteExt: "jpg",
    prefixe: "julieanna",
    lien: "https://julieanna.vercel.app/",
  },
  {
    id: "olympia",
    nom: "Olympia",
    categorie: "DESKTOP:WINDOWS",
    openSource: true,
    description: {
      fr: "Quiz immersif sur la mythologie grecque : 360 questions, 3 niveaux de difficulté et 4 chapitres à conquérir.",
      en: "Immersive quiz about Greek mythology: 360 questions, 3 difficulty levels and 4 chapters to conquer.",
    },
    technologies: "C#, WPF, .NET 8.0, NAudio",
    vignette: "iconolympia",
    vignetteExt: "jpg",
    prefixe: "olympia",
    lien: "https://github.com/Johanes-mg/Olympia",
  },
  {
    id: "tradevelvet",
    nom: "TradeVelvet",
    categorie: "WEB",
    openSource: true,
    description: {
      fr: "Le marketplace où chaque compte devient une boutique. Publie, vends, suis tes vendeurs préférés.",
      en: "The marketplace where every account becomes a shop. Post, sell, follow your favorite sellers.",
    },
    technologies: "React, Node.js, Express, MySQL",
    vignette: "icontradevelvet",
    vignetteEn: "icontradevelvet-en.jpg",
    vignetteFr: "icontradevelvet-fr.png",
    prefixe: "tradevelvet",
    lien: "https://github.com/Johanes-mg/TradeVelvet",
  },
  {
    id: "mangachrono",
    nom: "Manga Chrono",
    categorie: "MOBILE",
    openSource: true,
    description: {
      fr: "Quiz sur la culture manga et anime : 100 niveaux à débloquer, 100 questions, top chrono.",
      en: "Quiz about manga and anime culture: 100 levels to unlock, 100 questions, against the clock.",
    },
    technologies: "Kotlin, Android",
    vignette: "iconmangachrono",
    vignetteExt: "jpg",
    prefixe: "mangachrono",
    lien: "https://github.com/Johanes-mg/MangaChrono",
  },
  {
    id: "edt",
    nom: "EDT",
    categorie: "WEB",
    openSource: true,
    description: {
      fr: "Éditeur visuel d'emploi du temps scolaire. Créez votre semaine, colorez chaque matière.",
      en: "Visual school timetable editor. Create your week, color each subject.",
    },
    technologies: "HTML5, CSS3, JavaScript",
    vignette: "iconedt",
    vignetteEn: "iconedt-en.jpg",
    vignetteFr: "iconedt-fr.png",
    prefixe: "edt",
    lien: "https://johanes-mg.github.io/EDT",
  },
  {
    id: "pointage_sharp",
    nom: "Pointage_sharp",
    categorie: "DESKTOP:WINDOWS",
    openSource: true,
    description: {
      fr: "Application Desktop pour gérer la présence de votre personnel, sans complication.",
      en: "Desktop app to manage your staff attendance, without complications.",
    },
    technologies: "C#, SQLite",
    vignette: "iconpointagesharp",
    vignetteEn: "iconpointagesharp-en.jpg",
    vignetteFr: "iconpointagesharp-fr.png",
    prefixe: "pointagesharp",
    lien: "https://github.com/Johanes-mg/Pointage_sharp",
  },
  {
    id: "pointage_rust",
    nom: "Pointage_rust",
    categorie: "DESKTOP:WINDOWS",
    openSource: true,
    description: {
      fr: "Application Desktop pour gérer la présence de votre personnel, sans complication refaite en pure Rust.",
      en: "Desktop app to manage your staff attendance, without complications, rewritten in pure Rust.",
    },
    technologies: "Rust, SQLite",
    vignette: "iconpointagerust",
    vignetteEn: "iconpointagerust-en.jpg",
    vignetteFr: "iconpointagerust-fr.png",
    prefixe: "pointagerust",
    lien: "https://github.com/Johanes-mg/Pointage_rust",
  },
  {
    id: "lechapes",
    nom: "Lechapes",
    categorie: "DESKTOP:WINDOWS",
    openSource: true,
    description: {
      fr: "Éditeur de texte multi-onglets combinant explorateur de fichiers, gestion des encodages, recherche avec double thème et interface multilingue.",
      en: "Multi-tab text editor combining a file explorer, encoding management, search with dual theme and multilingual interface",
    },
    technologies: "Rust",
    vignette: "iconlechapes",
    vignetteEn: "iconlechapes-en.jpg",
    vignetteFr: "iconlechapes-fr.png",
    prefixe: "lechapes",
    lien: "https://github.com/Johanes-mg/Lechapes",
  },
  {
    id: "joinus",
    nom: "Joinus",
    categorie: "DESKTOP:WINDOWS",
    openSource: true,
    description: {
      fr: "Messagerie locale pour réseaux partagés permettant la découverte automatique des personnes connectées et l'échange de messages instantanés.",
      en: "Local messaging for shared networks with automatic discovery of connected people and instant message exchange.",
    },
    technologies: "Rust",
    vignette: "iconjoinus",
    vignetteEn: "iconjoinus-en.jpg",
    vignetteFr: "iconjoinus-fr.jpg",
    prefixe: "joinus",
    lien: "https://github.com/Johanes-mg/Joinus",
  },
  {
    id: "eden",
    nom: "Eden",
    categorie: "WEB",
    openSource: true,
    description: {
      fr: "Sélection exigeante de logiciels libres, gratuits ou payants, choisis pour leur sobriété et leur absence de suivi.",
      en: "Curated selection of free, open-source or paid software, chosen for their lightness and lack of tracking.",
    },
    technologies: "HTML5, TailwindCSS, JavaScript",
    vignette: "iconeden",
    vignetteEn: "iconeden-en.jpg",
    vignetteFr: "iconeden-fr.jpg",
    prefixe: "eden",
    lien: "https://johanes-mg.github.io/Eden",
  },
  {
    id: "jhoteldesktop",
    nom: "JHotel Desktop",
    categorie: "DESKTOP:WINDOWS",
    openSource: true,
    description: {
      fr: "Application desktop de gestion hôtelière: chambres, clients, réservations et occupations dans une interface fluide et moderne.",
      en: "Rust desktop app for hotel management: rooms, guests, bookings and occupancy in a smooth, modern interface.",
    },
    technologies: "Rust",
    vignette: "iconjhoteldesktop",
    vignetteEn: "iconjhoteldesktop-en.jpg",
    vignetteFr: "iconjhoteldesktop-fr.jpg",
    prefixe: "jhoteldesktop",
    lien: "https://github.com/Johanes-mg/JHotelDesktop",
  },
  {
    id: "sumi",
    nom: "Sumi",
    categorie: "MOBILE",
    openSource: true,
    description: {
      fr: "Gestion de calendriers personnels et synchronisation multi-appareils sur Android.",
      en: "Personal calendar management and multi-device sync for Android.",
    },
    technologies: "Kotlin, Android",
    vignette: "iconsumi",
    vignetteEn: "iconsumi-en.jpg",
    vignetteFr: "iconsumi-fr.jpg",
    prefixe: "sumikotlin",
    lien: "https://github.com/Johanes-mg/Sumi",
  },
  {
    id: "omniprint",
    nom: "OmniPrint",
    categorie: "DESKTOP:WINDOWS",
    openSource: true,
    description: {
      fr: "Serveur d'impression local pour Windows, depuis n'importe quel navigateur du réseau local.",
      en: "A local Windows print server, accessible from any browser on your LAN.",
    },
    technologies: "Rust, SQLite",
    vignette: "iconomniprint",
    vignetteExt: "jpg",
    prefixe: "omniprint",
    lien: "https://github.com/Johanes-mg/OmniPrint",
  },
  {
    id: "tsiamba",
    nom: "Tsiamba",
    categorie: "MOBILE",
    openSource: true,
    description: {
      fr: "Application de Gestionnaire de Mot de passe sécurisé et chiffrés.",
      en: "Secure and Encrypted Password Manager App.",
    },
    technologies: "Kotlin, Android",
    vignette: "icontsiamba",
    vignetteEn: "icontsiamba-en.jpg",
    vignetteFr: "icontsiamba-fr.jpg",
    vignetteExt: "jpg",
    prefixe: "tsiamba",
    lien: "https://github.com/Johanes-mg/Tsiamba",
  },
  {
    id: "lulladeck",
    nom: "LullaDesk",
    categorie: "DESKTOP:WINDOWS",
    openSource: false,
    description: {
      fr: "Utilitaire qui nettoie, répare, optimise et diagnostique votre Windows simplement.",
      en: "Windows tility that cleans, repairs, optimizes, and diagnoses your PC effortlessly.",
    },
    technologies: "Rust",
    vignette: "iconlulladeck",
    vignetteExt: "jpg",
    prefixe: "lulladeck",
    lien: "https://github.com/Johanes-mg/LullaDeck",
  },
  {
    id: "lullabyapps",
    nom: "LullabyApps",
    categorie: "MOBILE",
    openSource: false,
    description: {
      fr: "Une suite d'applications modernes, intuitives et ultra-légères, pensée pour s'enrichir au fil de vos besoins.",
      en: "A suite of modern, intuitive, and ultra-lightweight apps, designed to grow with your needs.",
    },
    technologies: "Kotlin, Android",
    vignette: "iconlullabyapps",
    vignetteExt: "jpg",
    prefixe: "lullabyapps",
    lien: "https://lullabyapps.vercel.app/",
  },
  {
    id: "lullabywin",
    nom: "LullabyWin",
    categorie: "DESKTOP:WINDOWS",
    openSource: false,
    description: {
          fr: "Une suite d'applications desktop natives légères, conçue pour remplacer les bloatwares lourds de Windows.",
          en: "A suite of lightweight native desktop apps, built to replace heavy Windows bloatware.",
        },
    technologies: "C++",
    vignette: "iconlullabywin",
    vignetteExt: "jpg",
    prefixe: "lullabywin",
    lien: "https://lullabywin.vercel.app/",
  },
  {
    id: "mdviewer",
    nom: "MDViewer",
    categorie: "DESKTOP:LINUX",
    openSource: true,
    description: {
      fr: "Éditeur Markdown léger avec aperçu rendu en direct pour Linux : vue partagée, thèmes clair et sombre, interface multilingue et export HTML.",
      en: "Lightweight Markdown editor with live rendered preview for Linux: split view, light and dark themes, multilingual interface and HTML export.",
    },
    technologies: "C++",
    vignette: "iconmdviewer",
    vignetteExt: "jpg",
    prefixe: "mdviewer",
    lien: "https://github.com/Johanes-mg/MDViewer",
  }
];

let PROJETS_DATA = PROJETS_DATA_SECOURS;
let PROJETS_BY_ID = new Map(PROJETS_DATA.map((p) => [p.id, p]));

function definirProjets(projets) {
  if (!Array.isArray(projets) || projets.length === 0) return;
  PROJETS_DATA = projets;
  PROJETS_BY_ID = new Map(projets.map((p) => [p.id, p]));
}


const TRADUCTIONS = {
  en: {
    skip_to_content: "Skip to main content",
    role_developer: "Developer",
    role_allrounder: "All-rounder",
    show_contacts: "Show contacts",
    contact_email: "Email",
    contact_phone: "Phone",
    contact_birthday: "Birthday",
    contact_birthday_value: "July 13, 2006",
    contact_location: "Location",
    contact_location_value: "Fianarantsoa, Madagascar",
    nav_about: "About",
    nav_career: "Career",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",
    about_title: "About me",
    about_p1:
      "I am RANAIVOJAONA Falitiana Johanès, a passionate developer based in Fianarantsoa, Madagascar. I work on various projects ranging from desktop and mobile development to the web, as well as multimedia creation. I enjoy turning complex problems into simple, functional and aesthetic solutions.",
    about_p2:
      "My goal is to create performant, ergonomic and visually appealing applications. I master several languages and technologies and adapt quickly to the needs of each project. I am also passionate about music, design and content creation.",
    services_title: "What I do",
    service_desktop_mobile_title: "Desktop & Mobile Development",
    service_desktop_mobile_text:
      "Design of desktop applications with C#, Python, Qt6 and Android mobile applications with Kotlin.",
    service_web_title: "Web Development",
    service_web_text:
      "Design of websites and web applications with HTML, CSS, JavaScript, PHP, React and databases.",
    service_multi_title: "Multimedia",
    service_multi_text:
      "Creation of visual and audio content: graphic design, music production and UI/UX Design.",
    service_office_title: "Office Suites",
    service_office_text:
      "Mastery of Microsoft Office (Word, Excel, PowerPoint, Access) for data management, analysis and presentation.",
    cv_title: "Resume",
    cv_description: "Download my resume for a summary",
    cv_download: "Download",
    career_title: "Career",
    career_academic: "Academic",
    career_l2: "Second year of Bachelor's degree",
    career_l2_text: "École Nationale d'Informatique de Fianarantsoa.",
    career_l1: "First year of Bachelor's degree",
    career_l1_text: "École Nationale d'Informatique de Fianarantsoa.",
    career_bac: "Baccalaureate",
    career_bac_text: "Baccalaureate series D.",
    career_bepc: "BEPC",
    career_bepc_text: "Brevet d'Études du Premier Cycle.",
    career_cepe: "CEPE",
    career_cepe_text: "Certificat d'Études Primaires Élémentaires.",
    career_training: "Training",
    career_fr: "French",
    career_fr_text: "Alliance Française de Fianarantsoa",
    career_en: "English",
    career_en_text: "International Tesol/TEFL Training Institute",
    career_office: "Office suite at CFEI",
    career_office_text:
      "Centre de Formation en Électronique et Informatique.",
    career_experience: "Experience",
    career_internship: "IT Internship",
    career_internship_text:
      "Regional Directorate of Budget and Finance (Direction Régionale du Budget et des Finances Fitovinany).",
    career_personal: "Personal Projects",
    career_personal_text:
      "Development of web, mobile and desktop applications presented in the Projects section.",
    skills_title: "My skills",
    skills_office: "Office Suites",
    skills_web: "Web Development",
    skills_desktop: "Desktop Development",
    skills_mobile: "Mobile Development",
    skills_db: "Databases",
    skills_os: "Operating Systems",
    skills_design: "Multimedia & Design",
    skills_languages: "Languages",
    skills_licenses: "Driving licenses",
    license_a: "License A",
    license_b: "License B",
    projects_title: "Projects",
    filter_all: "All",
    filter_web: "Web",
    filter_mobile: "Mobile",
    filter_desktop_windows: "Desktop Windows",
    filter_desktop_linux: "Desktop Linux",
    filter_open: "Open-Source",
    filter_closed: "Closed-Source",
    no_projects_found: "No projects match the selected filters.",
    contact_title: "Contact",
    contact_intro: "Choose your preferred contact method:",
    contact_button: "Contact",
    profile_picture: "Profile picture",
    link_label: "Link",
    view_project: "View project",
  },
  fr: {
    skip_to_content: "Aller au contenu principal",
    role_developer: "Développeur",
    role_allrounder: "All-rounder",
    show_contacts: "Afficher les contacts",
    contact_email: "Email",
    contact_phone: "Téléphone",
    contact_birthday: "Anniversaire",
    contact_birthday_value: "13 Juillet 2006",
    contact_location: "Localisation",
    contact_location_value: "Fianarantsoa, Madagascar",
    nav_about: "À propos",
    nav_career: "Parcours",
    nav_skills: "Compétences",
    nav_projects: "Projets",
    nav_contact: "Contact",
    about_title: "À propos de moi",
    about_p1:
      "Je suis RANAIVOJAONA Falitiana Johanès, un développeur passionné basé à Fianarantsoa, Madagascar. Je travaille sur divers projets allant du développement desktop et mobile au web, en passant par la création multimédia. J'aime transformer des problèmes complexes en solutions simples, fonctionnelles et esthétiques.",
    about_p2:
      "Mon objectif est de créer des applications performantes, ergonomiques et visuellement attrayantes. Je maîtrise plusieurs langages et technologies et je m'adapte rapidement aux besoins de chaque projet. Je suis également passionné par la musique, le design et la création de contenu.",
    services_title: "Ce que je fais",
    service_desktop_mobile_title: "Développement Desktop & Mobile",
    service_desktop_mobile_text:
      "Conception d'applications desktop avec C#, Python, Qt6 et d'applications mobiles Android avec Kotlin.",
    service_web_title: "Développement Web",
    service_web_text:
      "Conception de sites web et applications web avec HTML, CSS, JavaScript, PHP, React et bases de données.",
    service_multi_title: "Multimédia",
    service_multi_text:
      "Création de contenu visuel et audio : design graphique, production musicale et UI/UX Design.",
    service_office_title: "Bureautique",
    service_office_text:
      "Maîtrise de la suite Microsoft Office (Word, Excel, PowerPoint, Access) pour la gestion, l'analyse et la présentation de données.",
    cv_title: "Curriculum Vitæ",
    cv_description: "Télécharger mon CV pour avoir le résumé",
    cv_download: "Télécharger",
    career_title: "Parcours",
    career_academic: "Académique",
    career_l2: "Deuxième année de Licence",
    career_l2_text: "École Nationale d'Informatique de Fianarantsoa.",
    career_l1: "Première année de Licence",
    career_l1_text: "École Nationale d'Informatique de Fianarantsoa.",
    career_bac: "Baccalauréat",
    career_bac_text: "Baccalauréat série D.",
    career_bepc: "BEPC",
    career_bepc_text: "Brevet d'Études du Premier Cycle.",
    career_cepe: "CEPE",
    career_cepe_text: "Certificat d'Études Primaires Élémentaires.",
    career_training: "Formation",
    career_fr: "Français",
    career_fr_text: "Alliance Française de Fianarantsoa",
    career_en: "Anglais",
    career_en_text: "International Tesol/TEFL Training Institute",
    career_office: "Bureautique à CFEI",
    career_office_text:
      "Centre de Formation en Électronique et Informatique.",
    career_experience: "Expérience",
    career_internship: "Stage en Informatique",
    career_internship_text:
      "Direction Régionale du Budget et des Finances Fitovinany.",
    career_personal: "Projets Personnels",
    career_personal_text:
      "Développement d'applications web, mobiles et desktop présentées dans la section Projets.",
    skills_title: "Mes compétences",
    skills_office: "Bureautiques",
    skills_web: "Développement Web",
    skills_desktop: "Développement Desktop",
    skills_mobile: "Développement Mobile",
    skills_db: "Bases de données",
    skills_os: "Systèmes d'exploitation",
    skills_design: "Multimédia & Design",
    skills_languages: "Langues",
    skills_licenses: "Permis de conduire",
    license_a: "Permis A",
    license_b: "Permis B",
    projects_title: "Projets",
    filter_all: "Tous",
    filter_web: "Web",
    filter_mobile: "Mobile",
    filter_desktop_windows: "Desktop Windows",
    filter_desktop_linux: "Desktop Linux",
    filter_open: "Open-Source",
    filter_closed: "Closed-Source",
    no_projects_found: "Aucun projet ne correspond aux filtres sélectionnés.",
    contact_title: "Contact",
    contact_intro: "Choisissez votre méthode de contact préférée :",
    contact_button: "Contacter",
    profile_picture: "Photo de profil",
    link_label: "Lien",
    view_project: "Voir le projet",
  },
};

const INFOS_CONTACT = {
  whatsapp: {
    icone: "./images/whatsapp.png",
    methode: "WhatsApp",
    valeur: "+261 33 54 297 82",
    url: "https://wa.me/261335429782",
  },
  gmail: {
    icone: "./images/gmail.png",
    methode: "Gmail",
    valeur: "falitianajohanes@gmail.com",
    url: "mailto:falitianajohanes@gmail.com",
  },
  linkedin: {
    icone: "./images/linkedin.png",
    methode: "LinkedIn",
    valeur: "Johanès Falitiana",
    url: "https://www.linkedin.com/in/johan%C3%A8s-falitiana-335456431",
  },
};

const DOM = {
  barreLaterale: document.querySelector("[data-barre]"),
  boutonInfo: document.querySelector("[data-btn-info]"),
  avatar: document.querySelector(".cadre-avatar img"),
  themeToggle: document.getElementById("theme"),
  langueBtn: document.querySelector("[data-langue-btn]"),
  langueSelect: document.querySelector("[data-langue-select]"),
  langueDrapeau: document.querySelector("[data-langue-drapeau]"),
  langueNom: document.querySelector("[data-langue-nom]"),
  navListe: document.querySelector("[data-nav-liste]"),
  liensNavigation: document.querySelectorAll("[data-page-nav]"),
  pages: document.querySelectorAll("[data-page]"),
  i18nElements: document.querySelectorAll("[data-i18n]"),
  projetsSection: document.querySelector("[data-projets-section]"),
  listeProjets: document.getElementById("liste-projets"),
  messageAucunProjet: document.getElementById("message-aucun-projet"),
  indicateurFiltreActif: document.getElementById("indicateur-filtre-actif"),
  selectFiltre: document.querySelector("[data-select]"),
  valeurSelect: document.querySelector("[data-select-valeur]"),
  boutonsFiltre: document.querySelectorAll("[data-btn-filtre]"),
  boutonsSousFiltre: document.querySelectorAll("[data-btn-sous-filtre]"),
  switchContainer: document.querySelector("[data-switch-container]"),
  switchOptions: document.querySelectorAll("[data-switch]"),
  switchCurseur: document.querySelector("[data-switch-curseur]"),
  btnContact: document.querySelector("[data-btn-contact]"),
  contactSection: document.querySelector(".contact-section"),
  badgeIcon: document.getElementById("badge-icon"),
  badgeMethode: document.getElementById("badge-methode"),
  badgeValeur: document.getElementById("badge-valeur"),
  lightboxOverlay: document.getElementById("lightbox-overlay"),
  lightboxImage: document.getElementById("lightbox-image"),
  lightboxTitre: document.getElementById("lightbox-titre"),
  lightboxCounter: document.getElementById("lightbox-counter"),
  lightboxPrev: document.querySelector("[data-lightbox-prev]"),
  lightboxNext: document.querySelector("[data-lightbox-next]"),
};

let langueActuelle = "en";
let categorieActive = "tous";
let licenceActive = null;
let projetsGeneres = false;
let indexCharge = null;
let cartesProjets = DOM.listeProjets
  ? Array.from(DOM.listeProjets.children)
  : [];
let lightboxImages = [];
let lightboxIndex = 0;
let focusAvantLightbox = null;

const IMAGES_MAP = new Map();

function chargerIndexImages() {
  if (indexCharge) return indexCharge;
  indexCharge = fetch("./images/projet/index.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      IMAGES_MAP.clear();
      if (!data) return;

      // Compatibilité : l'ancien format était un simple tableau de noms
      // d'images. Le nouveau format est un objet { projets, images }.
      const liste = Array.isArray(data) ? data : data.images;
      if (Array.isArray(liste)) {
        for (let i = 0; i < liste.length; i++) {
          const nom = liste[i];
          const point = nom.lastIndexOf(".");
          const base = point > 0 ? nom.slice(0, point) : nom;
          IMAGES_MAP.set(base, nom);
        }
      }

      if (!Array.isArray(data)) {
        definirProjets(data.projets);
      }
    })
    .catch(() => {
      IMAGES_MAP.clear();
    });
  return indexCharge;
}

function urlVignetteProjet(projet) {
  if (projet.vignetteEn || projet.vignetteFr) {
    if (langueActuelle === "en" && projet.vignetteEn) {
      return "./images/projet/" + projet.vignetteEn;
    }
    if (langueActuelle === "fr" && projet.vignetteFr) {
      return "./images/projet/" + projet.vignetteFr;
    }
    if (projet.vignetteEn) return "./images/projet/" + projet.vignetteEn;
    if (projet.vignetteFr) return "./images/projet/" + projet.vignetteFr;
  }

  if (projet.vignetteExt) {
    return "./images/projet/" + projet.vignette + "." + projet.vignetteExt;
  }

  const varianteLangue = IMAGES_MAP.get(projet.vignette + "-" + langueActuelle);
  if (varianteLangue) return "./images/projet/" + varianteLangue;

  const autreLangue = langueActuelle === "fr" ? "en" : "fr";
  const varianteAutre = IMAGES_MAP.get(projet.vignette + "-" + autreLangue);
  if (varianteAutre) return "./images/projet/" + varianteAutre;

  const fallback = IMAGES_MAP.get(projet.vignette);
  if (fallback) return "./images/projet/" + fallback;

  return "./images/projet/" + projet.vignette + ".jpg";
}

function descriptionProjet(projet) {
  if (typeof projet.description === "string") return projet.description;
  return projet.description[langueActuelle] || projet.description.en || "";
}

function echapperHtml(valeur) {
  return String(valeur == null ? "" : valeur).replace(/[&<>"']/g, (caractere) => {
    if (caractere === "&") return "&amp;";
    if (caractere === "<") return "&lt;";
    if (caractere === ">") return "&gt;";
    if (caractere === '"') return "&quot;";
    return "&#39;";
  });
}

function construireCartesProjets() {
  if (!DOM.listeProjets) return;
  const t = TRADUCTIONS[langueActuelle] || TRADUCTIONS.en;
  const html = new Array(PROJETS_DATA.length);

  for (let i = 0; i < PROJETS_DATA.length; i++) {
    const projet = PROJETS_DATA[i];
    const id = echapperHtml(projet.id);
    const nom = echapperHtml(projet.nom);
    const categorie = echapperHtml(projet.categorie);
    const technologies = echapperHtml(projet.technologies);
    const lien = echapperHtml(projet.lien);
    const vignette = echapperHtml(urlVignetteProjet(projet));
    const description = echapperHtml(descriptionProjet(projet));
    const estOpen = projet.openSource === true;
    const pointClasse = estOpen ? "point-open" : "point-closed";
    const licenceClasse = estOpen ? "badge-licence-open" : "badge-licence-closed";
    const licenceTexte = estOpen ? t.filter_open : t.filter_closed;

    html[i] =
      '<li class="item-projet actif" data-categorie="' +
      categorie +
      '" data-opensource="' +
      estOpen +
      '" data-projet-id="' +
      id +
      '">' +
      '<a href="' +
      lien +
      '" data-lightbox-projet="' +
      id +
      '" aria-label="' +
      echapperHtml(t.view_project + " " + projet.nom) +
      '">' +
      '<figure class="image-projet">' +
      '<div class="icone-oeil">' +
      '<img src="./images/search.png" alt="" aria-hidden="true" width="32" height="32" loading="lazy" decoding="async" />' +
      "</div>" +
      '<img src="' +
      vignette +
      '" alt="' +
      nom +
      '" loading="lazy" decoding="async" width="640" height="360" />' +
      "</figure>" +
      '<div class="entete-titre-projet">' +
      '<h3 class="titre-projet">' +
      '<span class="point-statut ' +
      pointClasse +
      '" title="' +
      licenceTexte +
      '"></span>' +
      "<span>" +
      nom +
      "</span>" +
      "</h3>" +
      '<span class="badge-licence ' +
      licenceClasse +
      '">' +
      licenceTexte +
      "</span>" +
      "</div>" +
      '<p class="categorie-projet">' +
      categorie +
      " - " +
      technologies +
      "</p>" +
      "</a>" +
      '<div class="description-projet"><p>' +
      description +
      "</p></div>" +
      '<div class="info-projet">' +
      '<a href="' +
      lien +
      '" target="_blank" rel="noopener noreferrer" class="lien-projet">' +
      t.link_label +
      "</a>" +
      "</div>" +
      "</li>";
  }

  DOM.listeProjets.innerHTML = html.join("");
  cartesProjets = Array.from(DOM.listeProjets.children);
}

function genererProjetsSiBesoin() {
  if (projetsGeneres || !DOM.listeProjets) return;
  projetsGeneres = true;
  chargerIndexImages().then(() => {
    construireCartesProjets();
    appliquerFiltresCombines();
  });
}

function libelleCategorieActive() {
  const t = TRADUCTIONS[langueActuelle] || TRADUCTIONS.en;
  if (categorieActive === "WEB") return t.filter_web;
  if (categorieActive === "MOBILE") return t.filter_mobile;
  if (categorieActive === "DESKTOP:WINDOWS") return t.filter_desktop_windows;
  if (categorieActive === "DESKTOP:LINUX") return t.filter_desktop_linux;
  return t.filter_all;
}

function libelleLicenceActive() {
  const t = TRADUCTIONS[langueActuelle] || TRADUCTIONS.en;
  if (licenceActive === "OPEN_SOURCE") return t.filter_open;
  if (licenceActive === "CLOSED_SOURCE") return t.filter_closed;
  return "";
}

function mettreAJourIndicateurFiltre() {
  const catLabel = libelleCategorieActive();
  const licLabel = libelleLicenceActive();
  const texteFinal = licLabel ? catLabel + " - " + licLabel : catLabel;
  if (DOM.indicateurFiltreActif) {
    DOM.indicateurFiltreActif.textContent = texteFinal;
  }
  if (DOM.valeurSelect) {
    DOM.valeurSelect.textContent = texteFinal;
  }
}

function appliquerFiltresCombines() {
  let visibles = 0;
  for (let i = 0; i < cartesProjets.length; i++) {
    const carte = cartesProjets[i];
    const cat = carte.dataset.categorie;
    const isOpen = carte.dataset.opensource === "true";
    const matchCategorie =
      categorieActive === "tous" || categorieActive === cat;
    const matchLicence =
      licenceActive === null ||
      (licenceActive === "OPEN_SOURCE" && isOpen) ||
      (licenceActive === "CLOSED_SOURCE" && !isOpen);
    const actif = matchCategorie && matchLicence;
    carte.classList.toggle("actif", actif);
    if (actif) visibles++;
  }
  if (DOM.messageAucunProjet) {
    DOM.messageAucunProjet.hidden = !(
      projetsGeneres &&
      cartesProjets.length > 0 &&
      visibles === 0
    );
  }
  mettreAJourIndicateurFiltre();
}

function selectionnerCategorie(categorie) {
  categorieActive = categorie;
  for (let i = 0; i < DOM.boutonsFiltre.length; i++) {
    const btn = DOM.boutonsFiltre[i];
    const actif = (btn.dataset.categorie || "tous") === categorie;
    btn.classList.toggle("actif", actif);
    btn.setAttribute("aria-selected", actif ? "true" : "false");
  }
  appliquerFiltresCombines();
}

function basculerSousFiltre(licence) {
  licenceActive = licenceActive === licence ? null : licence;
  for (let i = 0; i < DOM.boutonsSousFiltre.length; i++) {
    const btn = DOM.boutonsSousFiltre[i];
    const actif = btn.dataset.licence === licenceActive;
    btn.classList.toggle("actif", actif);
    btn.setAttribute("aria-pressed", actif ? "true" : "false");
  }
  appliquerFiltresCombines();
}

function afficherLightbox(images, titre) {
  if (!DOM.lightboxOverlay || !DOM.lightboxImage) return;
  lightboxImages = images;
  lightboxIndex = 0;

  const hasMultiple = images.length > 1;
  if (DOM.lightboxPrev) DOM.lightboxPrev.style.display = hasMultiple ? "flex" : "none";
  if (DOM.lightboxNext) DOM.lightboxNext.style.display = hasMultiple ? "flex" : "none";

  DOM.lightboxImage.src = images[0];
  DOM.lightboxImage.alt = titre;
  if (DOM.lightboxTitre) DOM.lightboxTitre.textContent = titre;
  if (DOM.lightboxCounter) DOM.lightboxCounter.textContent = "1 / " + images.length;

  DOM.lightboxOverlay.hidden = false;
  DOM.lightboxOverlay.classList.add("actif");
  document.body.style.overflow = "hidden";

  focusAvantLightbox = document.activeElement;
  const boutonFermer = DOM.lightboxOverlay.querySelector("[data-lightbox-close]");
  if (boutonFermer) boutonFermer.focus();
}

function ouvrirLightboxProjet(projectId) {
  const projet = PROJETS_BY_ID.get(projectId);
  if (!projet) return;

  chargerIndexImages().then(() => {
    const images = [];
    for (let i = 1; i <= 50; i++) {
      const fichierLangue = IMAGES_MAP.get(
        projet.prefixe + "-" + langueActuelle + "_" + i,
      );
      if (fichierLangue) {
        images.push("./images/projet/" + fichierLangue);
        continue;
      }
      const fichier = IMAGES_MAP.get(projet.prefixe + "_" + i);
      if (!fichier) break;
      images.push("./images/projet/" + fichier);
    }

    if (images.length === 0) {
      images.push(urlVignetteProjet(projet));
    }

    afficherLightbox(images, projet.nom);
  });
}

function fermerLightbox() {
  if (!DOM.lightboxOverlay) return;
  DOM.lightboxOverlay.classList.remove("actif");
  DOM.lightboxOverlay.hidden = true;
  document.body.style.overflow = "";
  if (DOM.lightboxImage) DOM.lightboxImage.src = "";
  lightboxImages = [];
  lightboxIndex = 0;
  if (focusAvantLightbox && typeof focusAvantLightbox.focus === "function") {
    focusAvantLightbox.focus();
  }
  focusAvantLightbox = null;
}

function navLightbox(direction) {
  const total = lightboxImages.length;
  if (total <= 1 || !DOM.lightboxImage) return;

  lightboxIndex = (lightboxIndex + direction + total) % total;
  DOM.lightboxImage.src = lightboxImages[lightboxIndex];
  if (DOM.lightboxCounter) {
    DOM.lightboxCounter.textContent = lightboxIndex + 1 + " / " + total;
  }
}

function mettreAJourSwitch(methode) {
  const info = INFOS_CONTACT[methode];
  if (!info) return;

  for (let i = 0; i < DOM.switchOptions.length; i++) {
    const opt = DOM.switchOptions[i];
    opt.classList.toggle("actif", opt.dataset.switch === methode);
  }

  if (DOM.switchCurseur) {
    DOM.switchCurseur.classList.remove(
      "position-gauche",
      "position-centre",
      "position-droite",
    );
    if (methode === "gmail") DOM.switchCurseur.classList.add("position-gauche");
    else if (methode === "whatsapp") DOM.switchCurseur.classList.add("position-centre");
    else if (methode === "linkedin") DOM.switchCurseur.classList.add("position-droite");
  }

  if (DOM.btnContact) {
    DOM.btnContact.classList.remove(
      "methode-whatsapp",
      "methode-gmail",
      "methode-linkedin",
    );
    DOM.btnContact.classList.add("methode-" + methode);
    DOM.btnContact.href = info.url;
  }

  if (DOM.contactSection) {
    DOM.contactSection.classList.remove(
      "methode-whatsapp",
      "methode-gmail",
      "methode-linkedin",
    );
    DOM.contactSection.classList.add("methode-" + methode);
  }

  if (DOM.badgeIcon) DOM.badgeIcon.src = info.icone;
  if (DOM.badgeMethode) DOM.badgeMethode.textContent = info.methode;
  if (DOM.badgeValeur) DOM.badgeValeur.textContent = info.valeur;
}

function appliquerLangue(langue) {
  const trad = TRADUCTIONS[langue];
  if (!trad) return;
  langueActuelle = langue;

  for (let i = 0; i < DOM.i18nElements.length; i++) {
    const el = DOM.i18nElements[i];
    const cle = el.dataset.i18n;
    if (trad[cle] !== undefined) {
      el.textContent = trad[cle];
    }
  }

  if (DOM.boutonInfo) {
    DOM.boutonInfo.setAttribute("aria-label", trad.show_contacts);
  }

  if (DOM.langueDrapeau) {
    DOM.langueDrapeau.textContent = langue === "fr" ? "🇫🇷" : "🇬🇧";
  }
  if (DOM.langueNom) {
    DOM.langueNom.textContent = langue === "fr" ? "Français" : "English";
  }

  try {
    localStorage.setItem("langue", langue);
  } catch (_) {}

  document.documentElement.lang = langue;

  if (projetsGeneres) {
    construireCartesProjets();
  }
  appliquerFiltresCombines();
}

function appliquerTheme(sombre) {
  document.body.classList.toggle("theme-clair", !sombre);
  if (DOM.themeToggle && DOM.themeToggle.checked !== sombre) {
    DOM.themeToggle.checked = sombre;
  }
  try {
    localStorage.setItem("theme", sombre ? "sombre" : "clair");
  } catch (_) {}
}

function naviguerVersPage(cible, majHash) {
  if (cible === "projects") genererProjetsSiBesoin();

  for (let i = 0; i < DOM.pages.length; i++) {
    const page = DOM.pages[i];
    page.classList.toggle("actif", cible === page.dataset.page);
  }

  for (let i = 0; i < DOM.liensNavigation.length; i++) {
    const nav = DOM.liensNavigation[i];
    const estActif = nav.dataset.pageTarget === cible;
    nav.classList.toggle("actif", estActif);
    if (estActif) {
      nav.setAttribute("aria-current", "page");
    } else {
      nav.removeAttribute("aria-current");
    }
  }

  if (majHash && history.replaceState) {
    history.replaceState(null, "", cible === "about" ? "#" : "#" + cible);
  }

  window.scrollTo(0, 0);

  if (window.innerWidth < 1024 && DOM.barreLaterale) {
    DOM.barreLaterale.classList.remove("actif");
    if (DOM.boutonInfo) DOM.boutonInfo.setAttribute("aria-expanded", "false");
  }
}

if (DOM.boutonInfo && DOM.barreLaterale) {
  DOM.boutonInfo.addEventListener("click", () => {
    const ouvert = DOM.barreLaterale.classList.toggle("actif");
    DOM.boutonInfo.setAttribute("aria-expanded", ouvert ? "true" : "false");
  });
}

if (DOM.avatar) {
  DOM.avatar.addEventListener("click", (e) => {
    e.stopPropagation();
    const t = TRADUCTIONS[langueActuelle] || TRADUCTIONS.en;
    afficherLightbox([DOM.avatar.src], t.profile_picture);
  });
}

if (DOM.navListe) {
  DOM.navListe.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-page-nav]");
    if (!btn) return;
    naviguerVersPage(btn.dataset.pageTarget, true);
  });
}

if (DOM.projetsSection) {
  DOM.projetsSection.addEventListener("click", (e) => {
    const lightboxLien = e.target.closest("[data-lightbox-projet]");
    if (lightboxLien) {
      e.preventDefault();
      ouvrirLightboxProjet(lightboxLien.dataset.lightboxProjet);
      return;
    }

    const selectBtn = e.target.closest("[data-select]");
    if (selectBtn) {
      const ouvert = selectBtn.classList.toggle("actif");
      selectBtn.setAttribute("aria-expanded", ouvert ? "true" : "false");
      return;
    }

    const selectItem = e.target.closest("[data-select-item]");
    if (selectItem) {
      genererProjetsSiBesoin();
      if (DOM.selectFiltre) {
        DOM.selectFiltre.classList.remove("actif");
        DOM.selectFiltre.setAttribute("aria-expanded", "false");
      }
      selectionnerCategorie(selectItem.dataset.categorie || "tous");
      return;
    }

    const btnFiltre = e.target.closest("[data-btn-filtre]");
    if (btnFiltre) {
      genererProjetsSiBesoin();
      selectionnerCategorie(btnFiltre.dataset.categorie || "tous");
      return;
    }

    const btnSousFiltre = e.target.closest("[data-btn-sous-filtre]");
    if (btnSousFiltre) {
      genererProjetsSiBesoin();
      basculerSousFiltre(btnSousFiltre.dataset.licence);
    }
  });
}

document.addEventListener("click", (e) => {
  if (!DOM.selectFiltre || !(e.target instanceof Element)) return;
  if (e.target.closest(".boite-select-filtre")) return;
  DOM.selectFiltre.classList.remove("actif");
  DOM.selectFiltre.setAttribute("aria-expanded", "false");
});

if (DOM.switchContainer) {
  DOM.switchContainer.addEventListener("click", (e) => {
    const opt = e.target.closest("[data-switch]");
    if (!opt) return;
    mettreAJourSwitch(opt.dataset.switch);
  });
}

if (DOM.langueBtn && DOM.langueSelect) {
  DOM.langueBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const ouvert = DOM.langueSelect.classList.toggle("actif");
    DOM.langueBtn.setAttribute("aria-expanded", ouvert ? "true" : "false");
  });

  DOM.langueSelect.addEventListener("click", (e) => {
    const item = e.target.closest("[data-langue-item]");
    if (!item) return;
    appliquerLangue(item.dataset.langue);
    DOM.langueSelect.classList.remove("actif");
    DOM.langueBtn.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (e) => {
    if (!DOM.langueSelect.contains(e.target)) {
      DOM.langueSelect.classList.remove("actif");
      DOM.langueBtn.setAttribute("aria-expanded", "false");
    }
  });
}

if (DOM.themeToggle) {
  DOM.themeToggle.addEventListener("change", () => {
    appliquerTheme(DOM.themeToggle.checked);
  });
}

let touchStartX = 0;
let touchStartY = 0;

if (DOM.lightboxOverlay) {
  DOM.lightboxOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.lightboxOverlay || e.target.closest("[data-lightbox-close]")) {
      fermerLightbox();
      return;
    }
    if (e.target.closest("[data-lightbox-prev]")) {
      navLightbox(-1);
      return;
    }
    if (e.target.closest("[data-lightbox-next]")) {
      navLightbox(1);
    }
  });

  DOM.lightboxOverlay.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 0) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true },
  );

  DOM.lightboxOverlay.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches.length === 0) return;
      const diffX = touchStartX - e.changedTouches[0].clientX;
      const diffY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        navLightbox(diffX > 0 ? 1 : -1);
      }
      touchStartX = 0;
      touchStartY = 0;
    },
    { passive: true },
  );
}

document.addEventListener("keydown", (e) => {
  if (!DOM.lightboxOverlay || DOM.lightboxOverlay.hidden) return;
  if (e.key === "Escape") fermerLightbox();
  else if (e.key === "ArrowLeft") navLightbox(-1);
  else if (e.key === "ArrowRight") navLightbox(1);
});

mettreAJourSwitch("whatsapp");

try {
  const themeSauvegarde = localStorage.getItem("theme");
  appliquerTheme(themeSauvegarde !== "clair");
} catch (_) {
  appliquerTheme(true);
}

document.documentElement.classList.remove("theme-clair-preload");

try {
  const langueSauvegarde = localStorage.getItem("langue");
  appliquerLangue(langueSauvegarde === "fr" ? "fr" : "en");
} catch (_) {
  appliquerLangue("en");
}

const hashInitial = location.hash.replace("#", "").toLowerCase();
if (
  hashInitial === "career" ||
  hashInitial === "skills" ||
  hashInitial === "projects" ||
  hashInitial === "contact"
) {
  naviguerVersPage(hashInitial, false);
}
