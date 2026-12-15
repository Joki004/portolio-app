import _asset1 from "../../assets/images/moneyMinde1.webp";
import _asset2 from "../../assets/images/moneyMinde2.webp";
import _asset3 from "../../assets/images/moneyMinde3.webp";
import _asset4 from "../../assets/images/moneyMinde4.webp";
import _asset5 from "../../assets/images/portfolio1.webp";
import _asset6 from "../../assets/images/portfolio2.webp";
import _asset7 from "../../assets/images/portfolio3.webp";
import _asset8 from "../../assets/images/portfolio4.webp";
import _asset9 from "../../assets/images/portfolio5.webp";
import _asset10 from "../../assets/images/portfolio6.webp";
import _asset11 from "../../assets/images/portfolio7.webp";
import _asset12 from "../../assets/images/portfolio8.webp";
import _asset13 from "../../assets/images/webpage.webp";
import _asset14 from "../../assets/images/webpage2.webp";
import _asset15 from "../../assets/images/webpage3.webp";
import _asset16 from "../../assets/images/webpage4.webp";
import _asset17 from "../../assets/images/webapp5.webp";
import _asset18 from "../../assets/images/webapp6.webp";
import _asset19 from "../../assets/images/webapp7.webp";
import _asset20 from "../../assets/images/InfoScreenShot.webp";
import _asset21 from "../../assets/images/Gameplay-screenShot.webp";
import _asset22 from "../../assets/images/todoList (1).webp";
import _asset23 from "../../assets/images/todoList (2).webp";
import _asset24 from "../../assets/images/todoList (3).webp";
import _asset25 from "../../assets/images/todoList (4).webp";
import _asset26 from "../../assets/images/todoList (5).webp";
import _asset27 from "../../assets/images/todoList (6).webp";
import _asset28 from "../../assets/images/todoList (7).webp";
import _asset29 from "../../assets/images/todoList (8).webp";
import _asset30 from "../../assets/images/todoList (9).webp";
import _asset31 from "../../assets/images/todoList (10).webp";
import _asset32 from "../../assets/images/todoList (11).webp";
import _asset33 from "../../assets/images/todoList (12).webp";
import _asset34 from "../../assets/images/todoList (13).webp";
import _asset35 from "../../assets/images/todoList (14).webp";
import _asset36 from "../../assets/images/bsb/BSBImages (1).png";
import _asset37 from "../../assets/images/bsb/BSBImages (2).png";
import _asset38 from "../../assets/images/bsb/BSBImages (3).png";
import _asset39 from "../../assets/images/bsb/BSBImages (4).png";
import _asset40 from "../../assets/images/bsb/BSBImages (5).png";
import _asset41 from "../../assets/images/floodish/Floodish (1).png";
import _asset42 from "../../assets/images/floodish/Floodish (2).png";
import _asset43 from "../../assets/images/floodish/Floodish (3).png";
import _asset44 from "../../assets/images/floodish/Floodish (4).png";
import _asset45 from "../../assets/images/floodish/Floodish (5).png";
import _asset46 from "../../assets/images/floodish/Floodish (6).png";
import { arrayImagesTournamentBlazorDescription } from "../imagesArrays";

import { imageArrayLendAHandDescription } from "./lendAHand";

import { imageArrayPolifansDescription } from "./polifans";

import { arrayImagesTabliceMaturalne } from "./kartyMaturalne";

const moneyMinderImages = [
  _asset1,
  _asset2,
  _asset3,
  _asset4,
];

const arrayOfImagesPortfolio = [
  _asset5,
  _asset6,
  _asset7,
  _asset8,
  _asset9,
  _asset10,
  _asset11,
  _asset12,
];

const arrayOfImagesWebApp = [
  _asset13,
  _asset14,
  _asset15,
  _asset16,
  _asset17,
  _asset18,
  _asset19,
];

const arrayOfImagesBlackJack = [
  _asset20,
  _asset21,
];

const arrayImagesTodoList = [
  _asset22,
  _asset23,
  _asset24,
  _asset25,
  _asset26,
  _asset27,
  _asset28,
  _asset29,
  _asset30,
  _asset31,
  _asset32,
  _asset33,
  _asset34,
  _asset35,
];

const bsbImages = [
  _asset36,
  _asset37,
  _asset38,
  _asset39,
  _asset40,
];

const flooDishImages = [
  _asset41,
  _asset42,
  _asset43,
  _asset44,
  _asset45,
  _asset46,
];

export const projectsData = [
  {
    name: "BSB",

    featured: true,
    featuredOrder: 4,

    category: "Production Digital Commerce Platform",
    role: "Full-Stack Developer & Product Builder",
    state: "Live in production",

    summary:
      "A payments-enabled gift-card platform that helps customers who rely on mobile money access digital products without requiring a bank card.",

    caseStudy: {
      challenge:
        "Many customers who use mobile money are excluded from digital services that require a bank account or payment card, even when they have the funds to make a purchase.",

      solution:
        "BSB connects mobile-money payment notifications with a customer balance and a digital gift-card catalogue. An Android companion application records incoming payment notifications, authorized staff verify the payment and credit the customer account, and the customer can then complete purchases through the web platform.",

      contribution:
        "I designed and developed the customer-facing experience, authentication and account workflows, API integrations, transaction flow, product catalogue and dynamic content system. I also contributed to role-protected operational tools, which are intentionally excluded from the public case study.",

      architecture:
        "The customer-facing application uses React, TypeScript, React Router and Material UI. It communicates with a separate Next.js API and uses Firebase Authentication and Firebase Realtime Database. Postman and Swagger support API testing and documentation.",

      outcome:
        "BSB is currently live in production and validates the complete journey from mobile-money account funding to digital gift-card purchasing. It will eventually be superseded by Tanganyika, a redesigned successor with automated payments and a SQL-based backend.",
    },

    highlights: [
      "Provides an alternative purchasing flow for customers who use mobile money instead of payment cards.",
      "Supports customer accounts, balances, gift-card purchases and order history.",
      "Provides dynamically managed products, text and media.",
      "Separates the public customer experience from confidential administrative tooling.",
    ],

    confidential: true,

    confidentialityNote:
      "Only customer-facing functionality is presented publicly. Administrative screens, internal reports and operational workflows are omitted for confidentiality and security.",

    githublink: "",
    weblink: "https://bsblshi.com/",

    technologies: [
      "React",
      "TypeScript",
      "Material UI",
      "Next.js API",
      "Firebase Authentication",
      "Firebase Realtime Database",
      "Postman",
      "Swagger",
    ],

    images: [bsbImages],
  },
  {
    name: "LoRa Mesh + Azure Digital Twin",

    featured: true,
    featuredOrder: 1,

    category: "IoT Data Platform",
    role: "Software Lead (IT/CS), two-person team",
    state: "In active development",

    summary:
      "Software lead in a two-person team building an IoT data platform: a custom LoRa mesh feeding a Raspberry Pi gateway, designed to forward telemetry to Azure.",

    caseStudy: {
      challenge:
        "Environmental sensors often sit where Wi-Fi or cellular is unavailable, and single-hop radio fails when a node is out of range.",

      solution:
        "Three Heltec V3 (ESP32-S3 + SX1262) boards form a custom EU868 LoRa mesh with route fallback (A→B→C, direct A→C), feeding a Raspberry Pi gateway that will forward telemetry to Azure (IoT Hub, Functions, Cosmos DB, Digital Twins) and a Next.js dashboard.",

      contribution:
        "Software lead in a two-person team. I designed the end-to-end architecture and ADR, and the versioned telemetry contract (JSON Schema, binary radio frame, golden vectors). I built Python simulators with fault injection (duplicates, stale data, sequence gaps, out-of-order delivery) and deterministic mesh routing, with 85 tests, and set up GitHub Actions CI (contract validation, tests, ruff, history-wide secret scanning). My partner owns hardware, firmware and radio.",

      architecture:
        "Three Heltec V3 (ESP32-S3 + SX1262) boards form a custom EU868 LoRa mesh with route fallback (A→B→C, direct A→C), feeding a Raspberry Pi gateway. The gateway and Azure parts (IoT Hub, Functions, Cosmos DB, Digital Twins, Next.js dashboard) are designed, not yet deployed.",

      outcome:
        "Phase 1 is complete (contracts, simulators, CI, first hardware bench tests). Radio, firmware and the cloud pipeline are in progress.",
    },

    highlights: [
      "Versioned telemetry contract: JSON Schema, binary radio frame, golden vectors.",
      "Python simulators with fault injection (duplicates, stale data, sequence gaps, out-of-order delivery) and deterministic mesh routing, 85 tests.",
      "GitHub Actions CI: contract validation, tests, ruff, history-wide secret scanning.",
      "Gateway and Azure parts are designed, not yet deployed.",
    ],

    githublink: "",
    weblink: "",

    technologies: [
      "Python",
      "JSON Schema",
      "GitHub Actions",
      "ruff",
      "C++ (firmware, partner)",
      "Azure IoT Hub",
      "Azure Functions",
      "Cosmos DB",
      "Azure Digital Twins",
      "Next.js",
    ],

    images: [],
  },
  {
    name: "HackerRank Orchestrate: AI Agent Challenge",

    featured: true,
    featuredOrder: 2,

    category: "AI Agent Challenge • Top 10%",
    role: "Solo participant",
    state: "Completed",

    summary:
      "A 3-stage system, with deterministic code around a tool-using LLM stage, that plans ad-budget allocations for 500 marketing requests. Finished #409 of 4,448 (top 10%).",

    caseStudy: {
      challenge:
        "In 24 hours, plan ad-budget allocations for 500 marketing requests (which ads to fund, where, and how to split the budget), using only evidence available at each request's decision date and leaving money unallocated when the evidence doesn't support it.",

      solution:
        "A 3-stage pipeline with deterministic code around a tool-using LLM stage: ETL (data joins, date filtering, precomputed metrics), a Gemini agent (creative, A/B test and video analysis) and validation (budget, caps, limits). Failing plans are returned with structured errors, and a validated fallback plan is available.",

      contribution:
        "I designed and built the whole system, plus a custom evaluator (code checks + AI judge, per-case traces) and a token usage report.",

      architecture:
        "ETL stage (data joins, date filtering, precomputed metrics) → Gemini agent (creative, A/B test and video analysis) → validation stage (budget, caps, limits). Plans that fail validation go back to the agent with structured errors, and a validated fallback plan is the safety net.",

      outcome:
        "Ranked #409 of 4,448 participants (top 10%) with a final score of 72/100, and 36/37 on the worked samples. Evaluator-confirmed failures dropped from 9 to 0 over three runs. Lesson: measure accuracy against hand-checked answers early, not only against my own checks.",
    },

    highlights: [
      "#409 of 4,448 participants (top 10%), final score 72/100; 36/37 on the worked samples.",
      "Pipeline: ETL → Gemini agent → validation of budget, caps and limits.",
      "Failing plans returned with structured errors, plus a validated fallback plan.",
      "Custom evaluator (code checks + AI judge, per-case traces); evaluator-confirmed failures reduced from 9 to 0 over three runs.",
    ],

    githublink: "https://github.com/Joki004/hackerrank-orchestrate-december26",
    weblink: "",

    technologies: ["Python", "SQL", "Gemini API", "Claude Code", "Git"],

    images: [],
  },
  {
    name: "Tanganyika",
    featured: true,
    featuredOrder: 3,
    category: "Automated Digital Commerce Platform",
    role: "Full-Stack Developer",
    state: "In active development",

    summary:
      "An automated evolution of BSB, integrating Stripe payments, mobile-money aggregators and a PostgreSQL-based backend.",

    description: [
      "Tanganyika is an automated evolution of BSB, designed to support Stripe payments, mobile-money aggregator integrations and SQL-based transaction management.",
    ],

    githublink: "",
    weblink: "",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "Stripe",
      "Firebase Authentication",
      "Flyway",
      "OpenAPI",
    ],

    images: [],
  },
  {
    name: "FlooDish",

    featured: true,
    featuredOrder: 5,

    category: "Bachelor’s Thesis • Intelligent Food Management",
    role: "Full-Stack Developer & Researcher",
    state: "Completed",

    summary:
      "An intelligent household food-management system that tracks stored products and uses fuzzy logic to generate expiry-aware recipes, shopping suggestions and food-storage guidance.",

    caseStudy: {
      challenge:
        "Household products are often forgotten, purchased unnecessarily or used after their optimal date because storage, shopping and meal planning are managed separately.",

      solution:
        "FlooDish combines household inventory, expiration tracking, shopping lists, recipes and user preferences. A fuzzy-logic service prioritizes expiring products and generates personalized recipe and shopping suggestions.",

      contribution:
        "Designed and implemented the system as my bachelor’s thesis, including the mobile application, relational data model, secured REST API and Python-based fuzzy-logic services.",

      architecture:
        "A React Native and Expo mobile client communicates with a Java Spring Boot API secured through Spring Security and JWT. SQL Server provides relational persistence, while a Python Flask service performs fuzzy-logic analysis for recommendations and dynamic storage tips.",

      outcome:
        "The completed project demonstrates full-stack mobile development, relational database design and the integration of Java and Python services into an intelligent decision-support system.",
    },

    highlights: [
      "Generates recipe suggestions using available ingredients, expiry dates and user preferences.",
      "Recommends shopping-list items using inventory levels and previous purchasing behaviour.",
      "Provides urgency-based guidance for products approaching expiration.",
      "Combines a secured Java API with a separate Python fuzzy-logic service.",
    ],

    githublink:
      "https://github.com/Joki004/Intelligent-management-system-for-home-stored-food-products",

    weblink: "",

    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Java",
      "Spring Boot",
      "Python",
      "Flask",
      "SQL Server",
      "Fuzzy Logic",
      "Spring Security",
      "JWT",
      "OpenAPI",
    ],

    images: [flooDishImages],
  },
  {
    name: "LendAHand",

    featured: false,
    featuredOrder: 6,

    category: "Full-Stack Mobile Platform",
    role: "Full-Stack Developer",
    state: "Completed",

    summary:
      "A crisis-support platform that connects people requesting assistance with volunteers who can respond based on need and location.",

    caseStudy: {
      challenge:
        "During a crisis, requests for food, medicine, cleanup, repairs and other essential support can be difficult to coordinate through disconnected communication channels.",

      solution:
        "LendAHand gives users a structured way to publish assistance requests, discover relevant needs and offer help across several emergency categories.",

      architecture:
        "The mobile experience is built with React Native, supported by a Spring Boot API and PostgreSQL persistence. Location data and real-time updates support coordination between participants.",

      outcome:
        "The completed project demonstrates end-to-end mobile development, backend integration and relational data management around a socially relevant use case.",
    },

    highlights: [
      "Supports multiple assistance categories and location-aware coordination.",
      "Connects a cross-platform mobile client to a Java backend and relational database.",
      "Uses structured requests and status updates to improve crisis-response visibility.",
    ],

    githublink: "",
    weblink: "",

    technologies: ["React Native", "Spring Boot", "PostgreSQL"],

    images: [imageArrayLendAHandDescription],
  },

  {
    name: "MuriseGames",

    featured: false,

    category: "Event Platform",
    role: "Co-developer (team of two)",
    state: "Live, V2 planned",

    summary:
      "An app for organising themed game nights: events, teams, schedules, live game screens and leaderboards. V1 was used live at For the Plot (28 Nov 2026, about 20 players); V2 is planned.",

    caseStudy: {
      challenge:
        "Running a multi-game event night where hosts, players, referees and judges each need the right screen at the right time.",

      solution:
        "A web app with role-based screens (host, TV, players, referees, judges) driven by a host-controlled run of show, plus a live leaderboard and paper-score backups.",

      contribution:
        "Co-built the app as a team of two (frontend and backend).",

      architecture:
        "Next.js frontend, Spring Boot API, Supabase PostgreSQL and Auth, Flyway migrations, frontend on Vercel, backend on Railway, with separate local and prod environments.",

      outcome:
        "Used live at a real event with about 20 players. The main lesson: people still had to ask the organiser what to do next. V2 targets a self-guiding night: a \"Now / Next\" home per role, every action within 2–3 taps, notifications with sound when it's someone's turn, and joining by QR code or event code without an account.",
    },

    highlights: [
      "Balanced schedule: each team plays each game once.",
      "Run of show: the host starts each time slot and every screen switches with it.",
      "Screens per role: host, TV, players (phones), referees and judges.",
      "Referee desk with live trackers, score entry, and a hidden/public/frozen leaderboard.",
    ],

    githublink: "https://github.com/Joki004/MuriseGames",
    weblink: "https://murise-games.vercel.app",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Java 21",
      "Spring Boot",
      "Supabase (PostgreSQL, Auth)",
      "Flyway",
      "Vercel (frontend)",
      "Railway (backend)",
    ],

    images: [],
  },

  {
    name: "Polifans",

    featured: false,
    featuredOrder: 7,

    category: "Marketplace Platform",
    role: "Full-Stack Developer",
    state: "Completed",

    summary:
      "A community marketplace for publishing products and services for sale, exchange or donation across mobile and web experiences.",

    caseStudy: {
      challenge:
        "Community marketplaces need to support different transaction intentions while keeping listings, conversations and account activity consistent across devices.",

      solution:
        "Polifans allows users to publish listings for sale, exchange or donation, interact through comments and improve listing visibility through paid promotion features.",

      architecture:
        "React Native provides the client experience, while Spring Boot and PostgreSQL handle business logic, authentication, listings, interactions and persistent data.",

      outcome:
        "The completed application demonstrates marketplace modelling, cross-platform synchronization and integration of authentication and promotional payment workflows.",
    },

    highlights: [
      "Supports sales, exchanges and donations in one listing model.",
      "Includes comments and promoted-listing functionality.",
      "Synchronizes marketplace data across mobile and web experiences.",
    ],

    githublink: "",
    weblink: "",

    technologies: ["React Native", "Spring Boot", "PostgreSQL"],

    images: [imageArrayPolifansDescription],
  },

  {
    name: "Karty Maturalne",

    category: "Education & Accessibility",
    role: "Mobile Developer",
    state: "Completed",

    summary:
      "An accessible, offline-first React Native study application that helps Polish secondary-school students prepare for the matura examination.",

    caseStudy: {
      challenge:
        "Students need a convenient way to review subject formulas, explanations and study materials without depending on a permanent internet connection.",

      solution:
        "Karty Maturalne organizes revision content for mathematics, physics, chemistry and English and supplements chapters with explanations and contextual hints.",

      architecture:
        "The application uses React Native to provide a shared mobile experience for Android and iOS, with study content available offline.",

      outcome:
        "The completed project combines mobile development, offline content delivery and accessibility considerations aligned with WCAG 2.1.",
    },

    highlights: [
      "Makes core revision content available offline.",
      "Covers several matura examination subjects in one application.",
      "Applies accessibility and user-friendly navigation principles.",
    ],

    githublink: "https://github.com/Verionn/karty-maturalne",

    weblink: "",

    technologies: ["React Native"],

    images: [arrayImagesTabliceMaturalne],
  },

  {
    name: "Tournament Manager",

    category: "Full-Stack Web Application",
    role: "Full-Stack Developer",
    state: "Completed",

    summary:
      "A Blazor WebAssembly platform for creating and managing bracket or round-robin tournaments with controlled participant access.",

    caseStudy: {
      challenge:
        "Tournament organizers need one place to manage teams, matches, scores, rounds and access rules without relying on spreadsheets or fragmented tools.",

      solution:
        "The platform supports tournament creation, dynamic team and match management, score tracking, multiple competition formats and public or private events.",

      architecture:
        "Blazor WebAssembly provides the interactive client, while ASP.NET Core, Entity Framework Core and SQL Server support authentication, authorization and persistent tournament data.",

      outcome:
        "The completed application demonstrates role-based access, relational modelling and full-stack development within the .NET ecosystem.",
    },

    highlights: [
      "Supports bracket and round-robin competition formats.",
      "Uses ASP.NET Core Identity for role-based access.",
      "Manages teams, matches, rounds and scores through persistent relational data.",
    ],

    githublink: "https://github.com/Joki004/tournament_blazor",

    weblink: "",

    technologies: [
      "Blazor WebAssembly",
      "ASP.NET Core",
      "Entity Framework Core",
      "SQL Server",
      "C#",
    ],

    images: [arrayImagesTournamentBlazorDescription],
  },

  {
    name: "MoneyMinder",

    featured: false,
    featuredOrder: 8,

    category: "Personal Finance Application",
    role: "Full-Stack Developer",
    state: "In development",

    summary:
      "A full-stack shopping and budget-management application that connects planned purchases with real-time spending visibility.",

    caseStudy: {
      challenge:
        "Shopping lists and budget tracking are often separated, making it harder for users to understand how planned purchases affect their available budget.",

      solution:
        "MoneyMinder combines multiple shopping lists, item categorization, task progress and budget monitoring in one responsive application.",

      architecture:
        "A React frontend communicates with a Spring Boot backend backed by PostgreSQL. Authentication and persistent list data support a consistent experience across devices.",

      outcome:
        "The project is in active development and currently demonstrates the core full-stack workflow for list management, progress tracking and budget awareness.",
    },

    highlights: [
      "Connects shopping-list planning with budget monitoring.",
      "Supports multiple lists, categories and progress indicators.",
      "Includes responsive presentation and dark-mode support.",
    ],

    githublink: "https://github.com/Verionn/MoneyMinder",

    weblink: "",

    technologies: ["React", "Spring Boot", "PostgreSQL"],

    images: [moneyMinderImages],
  },

  {
    name: "Android Task Manager",

    category: "Android Application",
    role: "Android Developer",
    state: "Completed",

    summary:
      "A native Android task-management application with attachments, notifications, status filtering and offline persistence.",

    caseStudy: {
      challenge:
        "A useful mobile task manager must preserve data locally while supporting reminders, attachments and different task states without making the workflow complex.",

      solution:
        "The application supports creating, updating, deleting and filtering tasks, with file attachments and notifications for upcoming work.",

      architecture:
        "The Android application is written in Kotlin and uses Room for local persistence, with ViewModel and LiveData separating interface state from stored data.",

      outcome:
        "The completed project demonstrates native Android development, lifecycle-aware state management and offline-first data handling.",
    },

    highlights: [
      "Supports task creation, editing, deletion and status filtering.",
      "Includes file attachments and notifications.",
      "Uses Room, ViewModel and LiveData for maintainable local state.",
    ],

    githublink: "https://github.com/Joki004/TodoList",

    weblink: "",

    technologies: ["Kotlin", "Android", "Room", "ViewModel", "LiveData"],

    images: [arrayImagesTodoList],
  },

  {
    name: "My Portfolio",

    category: "Portfolio Platform",
    role: "Frontend Developer",
    state: "Actively maintained",

    summary:
      "A responsive React portfolio designed to present my development experience, technical capabilities and projects through reusable content-driven components.",

    caseStudy: {
      challenge:
        "A growing professional profile needs to communicate technical work, business awareness and continuous development without becoming a static online CV.",

      solution:
        "The portfolio combines responsive sections, theme customization, project case studies, experience timelines and interactive navigation in one content-driven interface.",

      architecture:
        "The application uses reusable React components, shared context for visual preferences and structured data objects to separate portfolio content from presentation.",

      outcome:
        "The portfolio is actively maintained and evolves alongside my professional experience, education and software projects.",
    },

    highlights: [
      "Uses reusable components and centralized project data.",
      "Supports responsive layouts, theme customization and interactive navigation.",
      "Deployed as a continuously evolving professional portfolio.",
    ],

    githublink: "",

    weblink: "https://teal-gnome-5728ca.netlify.app/",

    technologies: ["React", "Material UI", "Framer Motion"],

    images: [arrayOfImagesPortfolio],
  },

  {
    name: "Service Business Website",

    category: "Client Website",
    role: "Frontend Developer",
    state: "Delivered",

    summary:
      "A responsive service-business website created for a client to communicate offerings, pricing and contact information through a clear public presence.",

    caseStudy: {
      challenge:
        "The client needed a straightforward online presence where prospective customers could understand the available services and quickly find pricing and contact information.",

      solution:
        "The website provides clear navigation, service and pricing sections, detailed descriptions, inviting visuals and an accessible contact flow.",

      architecture:
        "The website was implemented with semantic HTML, CSS and JavaScript and deployed as a lightweight static site through GitHub Pages.",

      outcome:
        "The delivered project demonstrates translating a client request into a focused, responsive and publicly accessible web experience.",
    },

    highlights: [
      "Translated client requirements into a structured public website.",
      "Created responsive service, pricing and contact sections.",
      "Deployed a lightweight static implementation through GitHub Pages.",
    ],

    githublink: "https://github.com/Joki004/webpage_frontend",

    weblink: "https://joki004.github.io/webpage_frontend/",

    technologies: ["HTML", "CSS", "JavaScript"],

    images: [arrayOfImagesWebApp],
  },

  {
    name: "Multiplayer Blackjack",

    category: "Desktop Game",
    role: "Java Developer",
    state: "Completed",

    summary:
      "A Java desktop implementation of multiplayer Blackjack with betting, turn management and a JavaFX interface.",

    caseStudy: {
      challenge:
        "A multiplayer card game requires consistent rule enforcement and state management across several players, the dealer, bets and changing hands.",

      solution:
        "The application manages a four-player Blackjack round, including starting balances, bets, player decisions, dealer behaviour and win-condition evaluation.",

      architecture:
        "Java implements the game rules and state transitions, while JavaFX and FXML provide the desktop interface and screen structure.",

      outcome:
        "The completed project demonstrates object-oriented modelling, event-driven interfaces and rule-based application logic.",
    },

    highlights: [
      "Models turns, bets, hands and dealer behaviour.",
      "Supports four players in a shared game session.",
      "Separates Java game logic from the JavaFX/FXML interface.",
    ],

    githublink: "https://github.com/Joki004/blackjack",

    weblink: "",

    technologies: ["Java", "JavaFX", "FXML"],

    images: [arrayOfImagesBlackJack],
  },
];
