export type BootcampPhase = {
  title: string;
  weeksLabel: string;
  description: string;
  topics: string[];
};

export type BootcampFormCopy = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  submit: string;
  submitting: string;
  success: string;
  error: string;
  required: string;
  emailInvalid: string;
  phoneInvalid: string;
};

export type Bootcamp = {
  year: string;
  brandName: string;
  cohortLabel: string;
  title: string;
  summary: string;
  facts: { label: string; value: string; note?: string }[];
  enrollCta: string;
  programCta: string;
  programTitle: string;
  programDescription: string;
  phases: BootcampPhase[];
  enrollTitle: string;
  enrollBody: string;
  form: BootcampFormCopy;
  seoTitle: string;
  seoDescription: string;
};

const bootcampEn: Bootcamp = {
  year: "2027",
  brandName: "OPTIO Bootcamp",
  cohortLabel: "Jan – 31 Mar 2027",
  title: "Full-stack web development bootcamp",
  summary:
    "A three-month online program, from January to 31 March 2027, where you learn to build a complete web application with React, Express, and PostgreSQL. Weekly sessions led by senior engineer Enes Shala, from the fundamentals to a finished, deployed project.",
  facts: [
    { label: "Format", value: "Online" },
    { label: "Duration", value: "3 months" },
    { label: "Starts", value: "January 2027" },
    { label: "Price", value: "€300", note: "Payable in up to 3 installments" },
  ],
  enrollCta: "Enroll now",
  programCta: "View the program",
  programTitle: "Program",
  programDescription:
    "Twelve weeks in six phases, each building toward one complete project.",
  phases: [
    {
      title: "Foundations",
      weeksLabel: "Weeks 1–2",
      description:
        "Programming mindset, the web platform, Git, and the habits that keep a project alive.",
      topics: [
        "JavaScript & TypeScript essentials",
        "How the web works (HTTP, browsers, APIs)",
        "Git, GitHub, and clean collaboration",
        "Dev environment & project structure",
      ],
    },
    {
      title: "Frontend",
      weeksLabel: "Weeks 3–4",
      description:
        "Build interfaces people actually use — React components, state, and app structure.",
      topics: [
        "React components & composition",
        "Hooks, state, and data fetching",
        "Forms, validation, and UX polish",
        "Responsive layouts & design systems basics",
      ],
    },
    {
      title: "Backend",
      weeksLabel: "Weeks 5–6",
      description:
        "Stand up an Express API with clear routes, middleware, and authentication patterns.",
      topics: [
        "Express architecture & routing",
        "Middleware, errors, and validation",
        "Auth fundamentals (sessions / JWT patterns)",
        "API design for real clients",
      ],
    },
    {
      title: "Database",
      weeksLabel: "Weeks 7–8",
      description:
        "Model data properly in PostgreSQL and connect it cleanly to your API.",
      topics: [
        "Relational modeling & migrations",
        "SQL queries that scale with clarity",
        "Connecting Express ↔ PostgreSQL",
        "Data integrity and security basics",
      ],
    },
    {
      title: "Full-stack project",
      weeksLabel: "Weeks 9–10",
      description:
        "Wire the stack into one product: React front, Express API, PostgreSQL data — end to end.",
      topics: [
        "Feature planning & milestones",
        "Integrating UI ↔ API ↔ DB",
        "Auth flows across the stack",
        "Weekly demos and iteration",
      ],
    },
    {
      title: "AI vibe coding & career",
      weeksLabel: "Weeks 11–12",
      description:
        "Ship faster with AI-assisted coding, polish the product, and present it on demo day — wrapping by 31 March.",
      topics: [
        "AI vibe coding — prompts, review, and shipping with copilots",
        "Performance, testing mindset, and QA",
        "Deploy, portfolio case study & demo day",
        "Career prep — CV, GitHub profile & interview basics",
      ],
    },
  ],
  enrollTitle: "Enroll",
  enrollBody:
    "Fill in your details and we will contact you with the next steps and payment information.",
  form: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    submit: "Enroll now",
    submitting: "Sending…",
    success: "Thank you — we will contact you shortly.",
    error: "Something went wrong. Please try again.",
    required: "This field is required.",
    emailInvalid: "Please enter a valid email address.",
    phoneInvalid: "Please enter a valid phone number.",
  },
  seoTitle:
    "OPTIO Bootcamp 2027 — React, Express & PostgreSQL | €300, 3 Months",
  seoDescription:
    "A three-month online program, from January to 31 March 2027, where you learn to build a complete web application with React, Express, and PostgreSQL. Weekly sessions led by senior engineer Enes Shala, from the fundamentals to a finished, deployed project.",
};

const bootcampSq: Bootcamp = {
  year: "2027",
  brandName: "OPTIO Bootcamp",
  cohortLabel: "Janar – 31 Mars 2027",
  title: "Bootcamp për zhvillim web full-stack",
  summary:
    "Program online tre-mujor, nga janari deri më 31 mars 2027, ku mëson të ndërtosh një aplikacion të plotë web me React, Express dhe PostgreSQL. Sesione javore me inxhinierin senior Enes Shala — nga bazat deri te një projekt i përfunduar dhe i publikuar.",
  facts: [
    { label: "Formati", value: "Online" },
    { label: "Kohëzgjatja", value: "3 muaj" },
    { label: "Fillon", value: "Janar 2027" },
    { label: "Çmimi", value: "300 €", note: "Pagesa deri në tre këste" },
  ],
  enrollCta: "Regjistrohu tani",
  programCta: "Shiko planprogramin",
  programTitle: "Planprogrami",
  programDescription:
    "Dymbëdhjetë javë në gjashtë faza, secila duke ndërtuar drejt një projekti të plotë.",
  phases: [
    {
      title: "Themelet",
      weeksLabel: "Javët 1–2",
      description:
        "Si mendon një programues, si funksionon webi, Git dhe zakonet që e mbajnë gjallë një projekt.",
      topics: [
        "JavaScript dhe TypeScript — bazat",
        "Si funksionon webi (HTTP, shfletuesi, API)",
        "Git, GitHub dhe bashkëpunimi në ekip",
        "Ambienti i zhvillimit dhe struktura e projektit",
      ],
    },
    {
      title: "Frontend",
      weeksLabel: "Javët 3–4",
      description:
        "Ndërtoni ndërfaqe që njerëzit i përdorin me të vërtetë — komponente React, state dhe struktura e aplikacionit.",
      topics: [
        "Komponente React dhe kompozimi",
        "Hooks, state dhe marrja e të dhënave",
        "Forma, validim dhe përvojë e mirë e përdoruesit",
        "Layout responsiv dhe bazat e design system",
      ],
    },
    {
      title: "Backend",
      weeksLabel: "Javët 5–6",
      description:
        "Ndërtoni një API me Express: route të qarta, middleware dhe autentifikim.",
      topics: [
        "Arkitektura Express dhe routing",
        "Middleware, gabimet dhe validimi",
        "Autentifikimi (session / JWT)",
        "Si dizajnohet një API për klientë reale",
      ],
    },
    {
      title: "Baza e të dhënave",
      weeksLabel: "Javët 7–8",
      description:
        "Modeloni të dhënat siç duhet në PostgreSQL dhe lidhini pastër me API-në.",
      topics: [
        "Modelimi i të dhënave dhe migrimet",
        "Query SQL të qarta dhe të qëndrueshme",
        "Lidhja Express ↔ PostgreSQL",
        "Integriteti i të dhënave dhe bazat e sigurisë",
      ],
    },
    {
      title: "Projekti full-stack",
      weeksLabel: "Javët 9–10",
      description:
        "Bashkoni gjithçka në një produkt: React, Express dhe PostgreSQL — nga fillimi deri në fund.",
      topics: [
        "Planifikimi i veçorive dhe fazat e projektit",
        "Integrimi UI ↔ API ↔ baza e të dhënave",
        "Autentifikimi në të gjithë stack-un",
        "Demo javore dhe përmirësim i vazhdueshëm",
      ],
    },
    {
      title: "AI vibe coding dhe karriera",
      weeksLabel: "Javët 11–12",
      description:
        "Punoni më shpejt me ndihmën e AI, përmirësoni produktin dhe prezantojeni në ditën e demonstrimit — deri më 31 mars.",
      topics: [
        "AI vibe coding — si të shkruash, kontrollosh dhe dorëzosh me copilots",
        "Performanca, testimi dhe kontrolli i cilësisë",
        "Deploy, portfolio dhe dita e demonstrimit",
        "Përgatitja për karrierë — CV, profili GitHub dhe bazat e intervistës",
      ],
    },
  ],
  enrollTitle: "Regjistrimi",
  enrollBody:
    "Plotëso të dhënat dhe do të të kontaktojmë me hapat e ardhshëm dhe informacionin për pagesën.",
  form: {
    firstName: "Emri",
    lastName: "Mbiemri",
    email: "Email",
    phone: "Telefoni",
    submit: "Regjistrohu tani",
    submitting: "Duke dërguar…",
    success: "Faleminderit — do t'ju kontaktojmë së shpejti.",
    error: "Diçka shkoi keq. Ju lutemi provoni përsëri.",
    required: "Kjo fushë është e detyrueshme.",
    emailInvalid: "Shkruani një adresë email të vlefshme.",
    phoneInvalid: "Shkruani një numër telefoni të vlefshëm.",
  },
  seoTitle:
    "OPTIO Bootcamp 2027 — React, Express & PostgreSQL | 300 €, 3 Muaj",
  seoDescription:
    "Program online tre-mujor, nga janari deri më 31 mars 2027, ku mëson të ndërtosh një aplikacion të plotë web me React, Express dhe PostgreSQL. Sesione javore me inxhinierin senior Enes Shala — nga bazat deri te një projekt i përfunduar dhe i publikuar.",
};

const bootcampDe: Bootcamp = {
  year: "2027",
  brandName: "OPTIO Bootcamp",
  cohortLabel: "Jan – 31. Mär 2027",
  title: "Full-Stack-Webentwicklung Bootcamp",
  summary:
    "Ein dreimonatiges Online-Programm von Januar bis 31. März 2027, in dem du lernst, eine komplette Webanwendung mit React, Express und PostgreSQL zu bauen. Wöchentliche Sessions mit Senior Engineer Enes Shala — von den Grundlagen bis zum fertigen, veröffentlichten Projekt.",
  facts: [
    { label: "Format", value: "Online" },
    { label: "Dauer", value: "3 Monate" },
    { label: "Start", value: "Januar 2027" },
    { label: "Preis", value: "300 €", note: "Zahlbar in bis zu 3 Raten" },
  ],
  enrollCta: "Jetzt anmelden",
  programCta: "Lehrplan ansehen",
  programTitle: "Lehrplan",
  programDescription:
    "Zwölf Wochen in sechs Phasen — jede baut auf ein komplettes Projekt hin.",
  phases: [
    {
      title: "Grundlagen",
      weeksLabel: "Wochen 1–2",
      description:
        "Programmier-Mindset, die Web-Plattform, Git und die Gewohnheiten, die ein Projekt am Leben halten.",
      topics: [
        "JavaScript- & TypeScript-Grundlagen",
        "Wie das Web funktioniert (HTTP, Browser, APIs)",
        "Git, GitHub und saubere Zusammenarbeit",
        "Dev-Umgebung & Projektstruktur",
      ],
    },
    {
      title: "Frontend",
      weeksLabel: "Wochen 3–4",
      description:
        "Baue Interfaces, die Menschen wirklich nutzen — React-Komponenten, State und App-Struktur.",
      topics: [
        "React-Komponenten & Komposition",
        "Hooks, State und Datenabruf",
        "Formulare, Validierung und UX-Feinschliff",
        "Responsive Layouts & Design-System-Basics",
      ],
    },
    {
      title: "Backend",
      weeksLabel: "Wochen 5–6",
      description:
        "Stelle eine Express-API mit klaren Routes, Middleware und Authentifizierung auf.",
      topics: [
        "Express-Architektur & Routing",
        "Middleware, Fehler und Validierung",
        "Auth-Grundlagen (Sessions / JWT)",
        "API-Design für echte Clients",
      ],
    },
    {
      title: "Datenbank",
      weeksLabel: "Wochen 7–8",
      description:
        "Modelliere Daten richtig in PostgreSQL und verbinde sie sauber mit der API.",
      topics: [
        "Relationales Modellieren & Migrationen",
        "SQL-Queries, die klar skalieren",
        "Express ↔ PostgreSQL verbinden",
        "Datenintegrität und Sicherheitsbasics",
      ],
    },
    {
      title: "Full-Stack-Projekt",
      weeksLabel: "Wochen 9–10",
      description:
        "Verbinde den Stack zu einem Produkt: React-Frontend, Express-API, PostgreSQL — Ende zu Ende.",
      topics: [
        "Feature-Planung & Meilensteine",
        "UI ↔ API ↔ DB integrieren",
        "Auth-Flows über den Stack",
        "Wöchentliche Demos und Iteration",
      ],
    },
    {
      title: "AI vibe coding & Karriere",
      weeksLabel: "Wochen 11–12",
      description:
        "Shippe schneller mit KI-unterstütztem Coding, poliere das Produkt und präsentiere es am Demo Day — Abschluss bis 31. März.",
      topics: [
        "AI vibe coding — Prompten, Review und Shipping mit Copilots",
        "Performance, Testing-Mindset und QA",
        "Deploy, Portfolio-Case-Study & Demo Day",
        "Karriere-Vorbereitung — Lebenslauf, GitHub-Profil & Interview-Basics",
      ],
    },
  ],
  enrollTitle: "Anmeldung",
  enrollBody:
    "Gib deine Daten ein — wir melden uns mit den nächsten Schritten und den Zahlungsinformationen.",
  form: {
    firstName: "Vorname",
    lastName: "Nachname",
    email: "E-Mail",
    phone: "Telefon",
    submit: "Jetzt anmelden",
    submitting: "Wird gesendet…",
    success: "Danke — wir melden uns in Kürze.",
    error: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    required: "Dieses Feld ist erforderlich.",
    emailInvalid: "Bitte gib eine gültige E-Mail-Adresse ein.",
    phoneInvalid: "Bitte gib eine gültige Telefonnummer ein.",
  },
  seoTitle:
    "OPTIO Bootcamp 2027 — React, Express & PostgreSQL | 300 €, 3 Monate",
  seoDescription:
    "Ein dreimonatiges Online-Programm von Januar bis 31. März 2027, in dem du lernst, eine komplette Webanwendung mit React, Express und PostgreSQL zu bauen. Wöchentliche Sessions mit Senior Engineer Enes Shala — von den Grundlagen bis zum fertigen, veröffentlichten Projekt.",
};

const bootcampFr: Bootcamp = {
  year: "2027",
  brandName: "OPTIO Bootcamp",
  cohortLabel: "Janv – 31 mars 2027",
  title: "Bootcamp de développement web full-stack",
  summary:
    "Un programme en ligne de trois mois, de janvier au 31 mars 2027, pour apprendre à construire une application web complète avec React, Express et PostgreSQL. Des sessions hebdomadaires animées par l'ingénieur senior Enes Shala — des bases jusqu'à un projet terminé et déployé.",
  facts: [
    { label: "Format", value: "En ligne" },
    { label: "Durée", value: "3 mois" },
    { label: "Début", value: "Janvier 2027" },
    { label: "Prix", value: "300 €", note: "Payable en 3 versements maximum" },
  ],
  enrollCta: "S'inscrire",
  programCta: "Voir le programme",
  programTitle: "Programme",
  programDescription:
    "Douze semaines en six phases, chacune menant vers un projet complet.",
  phases: [
    {
      title: "Fondations",
      weeksLabel: "Semaines 1–2",
      description:
        "Mentalité de développeur, plateforme web, Git et les habitudes qui maintiennent un projet vivant.",
      topics: [
        "Essentiels JavaScript & TypeScript",
        "Comment fonctionne le web (HTTP, navigateurs, APIs)",
        "Git, GitHub et collaboration propre",
        "Environnement de dev & structure de projet",
      ],
    },
    {
      title: "Frontend",
      weeksLabel: "Semaines 3–4",
      description:
        "Construisez des interfaces que les gens utilisent vraiment — composants React, state et structure d'app.",
      topics: [
        "Composants React & composition",
        "Hooks, state et fetching de données",
        "Formulaires, validation et polish UX",
        "Layouts responsives & bases de design system",
      ],
    },
    {
      title: "Backend",
      weeksLabel: "Semaines 5–6",
      description:
        "Montez une API Express avec routes claires, middleware et authentification.",
      topics: [
        "Architecture Express & routing",
        "Middleware, erreurs et validation",
        "Bases de l'auth (sessions / JWT)",
        "Design d'API pour de vrais clients",
      ],
    },
    {
      title: "Base de données",
      weeksLabel: "Semaines 7–8",
      description:
        "Modélisez correctement les données dans PostgreSQL et reliez-les proprement à l'API.",
      topics: [
        "Modélisation relationnelle & migrations",
        "Requêtes SQL claires et scalables",
        "Connexion Express ↔ PostgreSQL",
        "Intégrité des données et bases de sécurité",
      ],
    },
    {
      title: "Projet full-stack",
      weeksLabel: "Semaines 9–10",
      description:
        "Assemblez le stack en un produit : front React, API Express, données PostgreSQL — de bout en bout.",
      topics: [
        "Planification des features & jalons",
        "Intégration UI ↔ API ↔ DB",
        "Flux d'auth à travers le stack",
        "Démos hebdomadaires et itération",
      ],
    },
    {
      title: "AI vibe coding & carrière",
      weeksLabel: "Semaines 11–12",
      description:
        "Livrez plus vite avec le coding assisté par IA, peaufinez le produit et présentez-le au jour de démo — fin le 31 mars.",
      topics: [
        "AI vibe coding — prompts, review et livraison avec copilots",
        "Performance, mindset de test et QA",
        "Deploy, étude de cas portfolio & jour de démo",
        "Préparation carrière — CV, profil GitHub & bases de l'entretien",
      ],
    },
  ],
  enrollTitle: "Inscription",
  enrollBody:
    "Remplissez vos coordonnées et nous vous contacterons avec les prochaines étapes et les informations de paiement.",
  form: {
    firstName: "Prénom",
    lastName: "Nom",
    email: "E-mail",
    phone: "Téléphone",
    submit: "S'inscrire",
    submitting: "Envoi…",
    success: "Merci — nous vous contacterons très bientôt.",
    error: "Une erreur s'est produite. Veuillez réessayer.",
    required: "Ce champ est obligatoire.",
    emailInvalid: "Veuillez saisir une adresse e-mail valide.",
    phoneInvalid: "Veuillez saisir un numéro de téléphone valide.",
  },
  seoTitle:
    "OPTIO Bootcamp 2027 — React, Express & PostgreSQL | 300 €, 3 mois",
  seoDescription:
    "Un programme en ligne de trois mois, de janvier au 31 mars 2027, pour apprendre à construire une application web complète avec React, Express et PostgreSQL. Des sessions hebdomadaires animées par l'ingénieur senior Enes Shala — des bases jusqu'à un projet terminé et déployé.",
};

const bootcampSv: Bootcamp = {
  year: "2027",
  brandName: "OPTIO Bootcamp",
  cohortLabel: "Jan – 31 mar 2027",
  title: "Bootcamp i full-stack-webbutveckling",
  summary:
    "Ett tremånaders onlineprogram, från januari till 31 mars 2027, där du lär dig bygga en komplett webbapplikation med React, Express och PostgreSQL. Veckovisa sessioner med senior engineer Enes Shala — från grunderna till ett färdigt, publicerat projekt.",
  facts: [
    { label: "Format", value: "Online" },
    { label: "Längd", value: "3 månader" },
    { label: "Start", value: "Januari 2027" },
    { label: "Pris", value: "300 €", note: "Kan delas upp på upp till 3 delbetalningar" },
  ],
  enrollCta: "Anmäl dig nu",
  programCta: "Se kursplanen",
  programTitle: "Kursplan",
  programDescription:
    "Tolv veckor i sex faser, där varje fas bygger mot ett komplett projekt.",
  phases: [
    {
      title: "Grunder",
      weeksLabel: "Veckor 1–2",
      description:
        "Programmeringsmindset, webbplattformen, Git och vanorna som håller ett projekt vid liv.",
      topics: [
        "JavaScript- & TypeScript-grunder",
        "Hur webben fungerar (HTTP, webbläsare, API:er)",
        "Git, GitHub och rent samarbete",
        "Dev-miljö & projektstruktur",
      ],
    },
    {
      title: "Frontend",
      weeksLabel: "Veckor 3–4",
      description:
        "Bygg interfaces som folk faktiskt använder — React-komponenter, state och appstruktur.",
      topics: [
        "React-komponenter & komposition",
        "Hooks, state och datahämtning",
        "Formulär, validering och UX-finish",
        "Responsiva layouter & design system-grunder",
      ],
    },
    {
      title: "Backend",
      weeksLabel: "Veckor 5–6",
      description:
        "Sätt upp ett Express-API med tydliga routes, middleware och autentisering.",
      topics: [
        "Express-arkitektur & routing",
        "Middleware, fel och validering",
        "Auth-grunder (sessions / JWT)",
        "API-design för riktiga klienter",
      ],
    },
    {
      title: "Databas",
      weeksLabel: "Veckor 7–8",
      description:
        "Modellera data rätt i PostgreSQL och koppla det rent till API:t.",
      topics: [
        "Relationell modellering & migrationer",
        "SQL-queries som skalar med tydlighet",
        "Koppla Express ↔ PostgreSQL",
        "Dataintegritet och säkerhetsgrunder",
      ],
    },
    {
      title: "Full-stack-projekt",
      weeksLabel: "Veckor 9–10",
      description:
        "Koppla ihop stacken till en produkt: React-front, Express-API, PostgreSQL — från ände till ände.",
      topics: [
        "Feature-planering & milstolpar",
        "Integrera UI ↔ API ↔ DB",
        "Auth-flöden genom stacken",
        "Veckovisa demos och iteration",
      ],
    },
    {
      title: "AI vibe coding & karriär",
      weeksLabel: "Veckor 11–12",
      description:
        "Shippa snabbare med AI-assisterad kodning, putsa produkten och presentera den på demodagen — avslut senast 31 mars.",
      topics: [
        "AI vibe coding — prompts, review och shipping med copilots",
        "Prestanda, testmindset och QA",
        "Deploy, portfoliocase & demodag",
        "Karriärförberedelse — CV, GitHub-profil & intervjugrunder",
      ],
    },
  ],
  enrollTitle: "Anmälan",
  enrollBody:
    "Fyll i dina uppgifter så kontaktar vi dig med nästa steg och betalningsinformation.",
  form: {
    firstName: "Förnamn",
    lastName: "Efternamn",
    email: "E-post",
    phone: "Telefon",
    submit: "Anmäl dig nu",
    submitting: "Skickar…",
    success: "Tack — vi kontaktar dig inom kort.",
    error: "Något gick fel. Försök igen.",
    required: "Det här fältet är obligatoriskt.",
    emailInvalid: "Ange en giltig e-postadress.",
    phoneInvalid: "Ange ett giltigt telefonnummer.",
  },
  seoTitle:
    "OPTIO Bootcamp 2027 — React, Express & PostgreSQL | 300 €, 3 månader",
  seoDescription:
    "Ett tremånaders onlineprogram, från januari till 31 mars 2027, där du lär dig bygga en komplett webbapplikation med React, Express och PostgreSQL. Veckovisa sessioner med senior engineer Enes Shala — från grunderna till ett färdigt, publicerat projekt.",
};

const bootcampAr: Bootcamp = {
  year: "2027",
  brandName: "OPTIO Bootcamp",
  cohortLabel: "يناير – 31 مارس 2027",
  title: "معسكر تطوير الويب full-stack",
  summary:
    "برنامج عبر الإنترنت لمدة ثلاثة أشهر، من يناير حتى 31 مارس 2027، تتعلم فيه بناء تطبيق ويب متكامل باستخدام React وExpress وPostgreSQL. جلسات أسبوعية بإشراف المهندس الأول Enes Shala — من الأساسيات حتى مشروع مكتمل ومنشور.",
  facts: [
    { label: "الصيغة", value: "عبر الإنترنت" },
    { label: "المدة", value: "3 أشهر" },
    { label: "البداية", value: "يناير 2027" },
    { label: "السعر", value: "€300", note: "يمكن الدفع على 3 أقساط كحد أقصى" },
  ],
  enrollCta: "سجّل الآن",
  programCta: "عرض البرنامج",
  programTitle: "البرنامج",
  programDescription:
    "اثنا عشر أسبوعًا في ست مراحل، كل منها يقود إلى مشروع واحد متكامل.",
  phases: [
    {
      title: "الأساسيات",
      weeksLabel: "الأسابيع 1–2",
      description:
        "عقلية البرمجة ومنصة الويب وGit والعادات التي تبقي المشروع حيًا.",
      topics: [
        "أساسيات JavaScript وTypeScript",
        "كيف يعمل الويب (HTTP والمتصفحات وواجهات البرمجة)",
        "Git وGitHub والتعاون النظيف",
        "بيئة التطوير وهيكل المشروع",
      ],
    },
    {
      title: "الواجهة الأمامية",
      weeksLabel: "الأسابيع 3–4",
      description:
        "ابنِ واجهات يستخدمها الناس فعلاً — مكوّنات React والحالة وهيكل التطبيق.",
      topics: [
        "مكوّنات React والتركيب",
        "Hooks والحالة وجلب البيانات",
        "النماذج والتحقق وصقل تجربة المستخدم",
        "تخطيطات متجاوبة وأساسيات نظام التصميم",
      ],
    },
    {
      title: "الخادم",
      weeksLabel: "الأسابيع 5–6",
      description:
        "ابنِ واجهة Express بمسارات واضحة وmiddleware ومصادقة.",
      topics: [
        "هندسة Express والتوجيه",
        "Middleware والأخطاء والتحقق",
        "أساسيات المصادقة (sessions / JWT)",
        "تصميم واجهات برمجة لعملاء حقيقيين",
      ],
    },
    {
      title: "قاعدة البيانات",
      weeksLabel: "الأسابيع 7–8",
      description:
        "نمذج البيانات بشكل صحيح في PostgreSQL واربطها نظيفًا بالـ API.",
      topics: [
        "النمذجة العلائقية والهجرات",
        "استعلامات SQL واضحة وقابلة للتوسع",
        "ربط Express ↔ PostgreSQL",
        "سلامة البيانات وأساسيات الأمان",
      ],
    },
    {
      title: "مشروع full-stack",
      weeksLabel: "الأسابيع 9–10",
      description:
        "اجمع التقنيات في منتج واحد: واجهة React وAPI Express وبيانات PostgreSQL — من البداية للنهاية.",
      topics: [
        "تخطيط الميزات والمعالم",
        "دمج الواجهة ↔ API ↔ قاعدة البيانات",
        "تدفقات المصادقة عبر الـ stack",
        "عروض أسبوعية وتحسين مستمر",
      ],
    },
    {
      title: "AI vibe coding والمسيرة المهنية",
      weeksLabel: "الأسابيع 11–12",
      description:
        "سلّم أسرع بمساعدة الذكاء الاصطناعي، حسّن المنتج، واعرضه في يوم العرض — حتى 31 مارس.",
      topics: [
        "AI vibe coding — التوجيه والمراجعة والتسليم مع المساعدين",
        "الأداء وعقلية الاختبار وضمان الجودة",
        "النشر ودراسة حالة المحفظة ويوم العرض",
        "الاستعداد المهني — السيرة الذاتية وملف GitHub وأساسيات المقابلة",
      ],
    },
  ],
  enrollTitle: "التسجيل",
  enrollBody:
    "املأ بياناتك وسنتواصل معك بالخطوات التالية ومعلومات الدفع.",
  form: {
    firstName: "الاسم",
    lastName: "اسم العائلة",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    submit: "سجّل الآن",
    submitting: "جارٍ الإرسال…",
    success: "شكرًا — سنتواصل معك قريبًا.",
    error: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    required: "هذا الحقل مطلوب.",
    emailInvalid: "يرجى إدخال بريد إلكتروني صالح.",
    phoneInvalid: "يرجى إدخال رقم هاتف صالح.",
  },
  seoTitle:
    "OPTIO Bootcamp 2027 — React وExpress وPostgreSQL | €300، 3 أشهر",
  seoDescription:
    "برنامج عبر الإنترنت لمدة ثلاثة أشهر، من يناير حتى 31 مارس 2027، تتعلم فيه بناء تطبيق ويب متكامل باستخدام React وExpress وPostgreSQL. جلسات أسبوعية بإشراف المهندس الأول Enes Shala — من الأساسيات حتى مشروع مكتمل ومنشور.",
};

const bootcampZh: Bootcamp = {
  year: "2027",
  brandName: "OPTIO Bootcamp",
  cohortLabel: "2027 年 1 月 – 3 月 31 日",
  title: "全栈 Web 开发训练营",
  summary:
    "为期三个月的线上课程（2027 年 1 月至 3 月 31 日），学习使用 React、Express 和 PostgreSQL 构建完整的 Web 应用。由资深工程师 Enes Shala 每周授课——从基础到完成并上线的项目。",
  facts: [
    { label: "形式", value: "线上" },
    { label: "时长", value: "3 个月" },
    { label: "开课", value: "2027 年 1 月" },
    { label: "费用", value: "€300", note: "可分最多 3 期付款" },
  ],
  enrollCta: "立即报名",
  programCta: "查看课程安排",
  programTitle: "课程安排",
  programDescription:
    "十二周、六个阶段，每个阶段都朝着一个完整项目推进。",
  phases: [
    {
      title: "基础",
      weeksLabel: "第 1–2 周",
      description:
        "编程思维、Web 平台、Git，以及让项目持续运转的习惯。",
      topics: [
        "JavaScript 与 TypeScript 基础",
        "Web 如何工作（HTTP、浏览器、API）",
        "Git、GitHub 与干净协作",
        "开发环境与项目结构",
      ],
    },
    {
      title: "前端",
      weeksLabel: "第 3–4 周",
      description:
        "构建人们真正使用的界面——React 组件、状态与应用结构。",
      topics: [
        "React 组件与组合",
        "Hooks、状态与数据获取",
        "表单、校验与体验打磨",
        "响应式布局与设计系统基础",
      ],
    },
    {
      title: "后端",
      weeksLabel: "第 5–6 周",
      description:
        "搭建带有清晰路由、中间件与认证的 Express API。",
      topics: [
        "Express 架构与路由",
        "中间件、错误与校验",
        "认证基础（session / JWT）",
        "面向真实客户端的 API 设计",
      ],
    },
    {
      title: "数据库",
      weeksLabel: "第 7–8 周",
      description:
        "在 PostgreSQL 中正确建模数据，并干净地连接到 API。",
      topics: [
        "关系建模与迁移",
        "清晰可扩展的 SQL 查询",
        "连接 Express ↔ PostgreSQL",
        "数据完整性与安全基础",
      ],
    },
    {
      title: "全栈项目",
      weeksLabel: "第 9–10 周",
      description:
        "把技术栈串成一个产品：React 前端、Express API、PostgreSQL——端到端。",
      topics: [
        "功能规划与里程碑",
        "集成 UI ↔ API ↔ 数据库",
        "跨栈认证流程",
        "每周演示与迭代",
      ],
    },
    {
      title: "AI vibe coding 与职业",
      weeksLabel: "第 11–12 周",
      description:
        "用 AI 辅助编码更快交付，打磨产品，并在演示日展示——在 3 月 31 日前收官。",
      topics: [
        "AI vibe coding——提示、审查与用 copilots 交付",
        "性能、测试思维与质量保障",
        "部署、作品集案例与演示日",
        "职业准备——简历、GitHub 主页与面试基础",
      ],
    },
  ],
  enrollTitle: "报名",
  enrollBody:
    "填写你的信息，我们会联系你告知后续步骤与付款信息。",
  form: {
    firstName: "名",
    lastName: "姓",
    email: "邮箱",
    phone: "电话",
    submit: "立即报名",
    submitting: "发送中…",
    success: "谢谢——我们会尽快与你联系。",
    error: "出现问题，请重试。",
    required: "此项为必填。",
    emailInvalid: "请输入有效的邮箱地址。",
    phoneInvalid: "请输入有效的电话号码。",
  },
  seoTitle:
    "OPTIO Bootcamp 2027 — React、Express 与 PostgreSQL | €300，3 个月",
  seoDescription:
    "为期三个月的线上课程（2027 年 1 月至 3 月 31 日），学习使用 React、Express 和 PostgreSQL 构建完整的 Web 应用。由资深工程师 Enes Shala 每周授课——从基础到完成并上线的项目。",
};

const bootcampsByLocale: Record<string, Bootcamp> = {
  en: bootcampEn,
  sq: bootcampSq,
  de: bootcampDe,
  fr: bootcampFr,
  sv: bootcampSv,
  ar: bootcampAr,
  zh: bootcampZh,
};

/** Language the bootcamp page shows when the URL has no language prefix. */
export const BOOTCAMP_DEFAULT_LOCALE = "sq";

/** The cohort currently open for enrollment. */
export const CURRENT_BOOTCAMP_YEAR = bootcampSq.year;

export function getBootcamp(year: string, lang: string): Bootcamp | undefined {
  const localeBootcamp = bootcampsByLocale[lang] || bootcampsByLocale[BOOTCAMP_DEFAULT_LOCALE];
  if (localeBootcamp.year !== year) return undefined;
  return localeBootcamp;
}

export function getBootcampYears(): string[] {
  return [CURRENT_BOOTCAMP_YEAR];
}
