const PM_CURRICULUM = {
  phases: [
    {
      id: "fundamentals",
      title: "Fondamentaux & cadres méthodologiques",
      range: "Jours 1 — 15",
      description:
        "Initiation aux cycles de vie projet, triangle contraintes, WBS, planning et gestion des risques. Base PRINCE2 et vocabulaire agile.",
    },
    {
      id: "tools",
      title: "Maîtrise des outils",
      range: "Jours 16 — 45",
      description:
        "Ateliers hands-on sur MS Project, Asana, Trello, Jira, Notion et Monday.com avec un projet fil rouge transversal.",
    },
    {
      id: "agile",
      title: "Agile, Scrum & delivery",
      range: "Jours 46 — 75",
      description:
        "Sprints, rôles Scrum, événements, artefacts, métriques (vélocité, burndown) et facilitation d'équipe.",
    },
    {
      id: "cert",
      title: "Préparation certifications",
      range: "Jours 76 — 90",
      description:
        "Révisions ciblées PRINCE2 Foundation, SFC, PSM I et CSM : quiz format examen et simulations chronométrées.",
    },
  ],

  tools: [
    {
      id: "msproject",
      name: "Microsoft Project",
      abbr: "MSP",
      color: "#217346",
      sessions: "Jours 16-20",
      focus: "Planification Gantt, ressources, chemin critique et suivi d'avancement.",
    },
    {
      id: "asana",
      name: "Asana",
      abbr: "AS",
      color: "#f06a6a",
      sessions: "Jours 21-25",
      focus: "Portfolios, timelines, dépendances et reporting équipe.",
    },
    {
      id: "trello",
      name: "Trello",
      abbr: "TR",
      color: "#0079bf",
      sessions: "Jours 26-30",
      focus: "Kanban, Power-Ups, automatisations Butler et tableaux multi-équipes.",
    },
    {
      id: "jira",
      name: "Jira",
      abbr: "JR",
      color: "#0052cc",
      sessions: "Jours 31-35",
      focus: "Backlog, sprints Scrum/Kanban, workflows et tableaux de bord.",
    },
    {
      id: "notion",
      name: "Notion",
      abbr: "NO",
      color: "#37352f",
      sessions: "Jours 36-40",
      focus: "Bases de données, vues multiples, wiki projet et templates.",
    },
    {
      id: "monday",
      name: "Monday.com",
      abbr: "MO",
      color: "#ff3d57",
      sessions: "Jours 41-45",
      focus: "Automatisations, dashboards exécutifs et intégrations.",
    },
  ],

  certifications: [
    {
      id: "prince2",
      name: "PRINCE2 Foundation",
      org: "PeopleCert / AXELOS",
      sessions: "Jours 76-80",
      tags: ["Méthodologie", "Gouvernance", "7 principes"],
      description:
        "Thèmes, processus et rôles PRINCE2. Études de cas et examens blancs 60 questions.",
    },
    {
      id: "sfc",
      name: "Scrum Fundamentals Certified",
      org: "SCRUMstudy",
      sessions: "Jours 81-83",
      tags: ["Scrum", "Fondamentaux", "Entry-level"],
      description:
        "Vocabulaire Scrum, rôles, artefacts et événements. Quiz progressifs type certification.",
    },
    {
      id: "psm1",
      name: "Professional Scrum Master I",
      org: "Scrum.org",
      sessions: "Jours 84-86",
      tags: ["Scrum.org", "PSM I", "80 questions"],
      description:
        "Scrum Guide 2020, empirisme et facilitation. Simulations chronométrées 60 minutes.",
    },
    {
      id: "csm",
      name: "Certified ScrumMaster",
      org: "Scrum Alliance",
      sessions: "Jours 87-90",
      tags: ["CSM", "Facilitation", "Coaching"],
      description:
        "Rôle du SM, résolution d'impediments et dynamiques d'équipe. Préparation format CSM.",
    },
  ],
};

function buildSessions() {
  const sessions = [];

  const fundamentals = [
    ["Panorama de la gestion de projet", "Définir projet, programme, portefeuille. Comparer prédictif, agile et hybride."],
    ["Le triangle des contraintes", "Scope, temps, coût, qualité. Arbitrages et registre des hypothèses."],
    ["Charte de projet & business case", "Rédiger une charte convaincante. ROI et critères de succès."],
    ["Parties prenantes & matrice RACI", "Cartographie stakeholders et plan d'engagement."],
    ["WBS — Work Breakdown Structure", "Décomposer le livrable. Règles du 100 % et packages de travail."],
    ["Estimation & planification", "Analogique, paramétrique, trois points. Buffer et marge de gestion."],
    ["Diagramme de Gantt & dépendances", "FS, SS, FF, SF. Jalons et chemin critique (introduction)."],
    ["Gestion des risques", "Registre des risques, probabilité/impact, réponses et revues."],
    ["Qualité & critères d'acceptation", "Plan qualité, Definition of Done, contrôles."],
    ["Communication projet", "Plan com', reporting statut, escalade."],
    ["Gestion des changements", "Demandes de changement, CCB, impact analysis."],
    ["Introduction PRINCE2", "7 principes, 7 thèmes, 7 processus — vue d'ensemble."],
    ["Introduction Agile & manifeste", "Valeurs et principes. Quand choisir l'agile."],
    ["Étude de cas — lancement projet", "Cas fil rouge « Digital Retail 2026 » : cadrage complet."],
    ["Atelier — plan directeur 15 jours", "Consolider fondamentaux. Livrable : plan de management v1."],
  ];

  fundamentals.forEach(([title, summary], i) => {
    sessions.push(makeSession(i + 1, "fundamentals", title, summary));
  });

  const toolBlocks = [
    { tool: "msproject", name: "MS Project", days: [
      ["Interface & création de projet", "Calendriers, tâches manuelles/auto, durées et contraintes."],
      ["Gantt avancé & liens", "Prédécesseurs, leads/lags, chemins critiques."],
      ["Ressources & nivellement", "Affectation, surallocation, nivellement automatique."],
      ["Baseline & suivi", "Comparer prévu/réel, % achevé, indicateurs SPI/CPI intro."],
      ["Reporting MS Project", "Exports, timelines visuelles, communication sponsor."],
    ]},
    { tool: "asana", name: "Asana", days: [
      ["Espaces, projets et sections", "Structurer le cas Digital Retail dans Asana."],
      ["Timeline & dépendances", "Planifier releases et jalons cross-équipes."],
      ["Portfolios & objectifs", "Alignement stratégique et priorisation."],
      ["Formulaires & règles", "Capturer demandes et automatiser assignations."],
      ["Dashboards Asana", "Reporting direction et suivi charge."],
    ]},
    { tool: "trello", name: "Trello", days: [
      ["Tableaux, listes, cartes", "Modèle Kanban pour l'équipe marketing du cas."],
      ["Labels, checklists, dates", "Organisation visuelle et priorisation."],
      ["Butler — automatisations", "Règles, boutons, calendrier automatisé."],
      ["Power-Ups essentiels", "Calendar, Custom Fields, intégrations."],
      ["Gouvernance multi-boards", "Standards et templates d'équipe."],
    ]},
    { tool: "jira", name: "Jira", days: [
      ["Projets Scrum & Kanban", "Créer le backlog Digital Retail."],
      ["Epics, stories, sub-tasks", "Hiérarchie et critères d'acceptation."],
      ["Sprints & cérémonies", "Planification, daily, review, retro dans Jira."],
      ["Workflows & champs", "Personnaliser statuts et transitions."],
      ["JQL & dashboards", "Requêtes, filtres, gadgets pour le PO et le SM."],
    ]},
    { tool: "notion", name: "Notion", days: [
      ["Architecture workspace", "Wiki, bases et permissions du projet."],
      ["Bases de données projet", "Tâches, risques, décisions en DB liées."],
      ["Vues — board, timeline, cal", "Adapter les vues aux rôles."],
      ["Templates & SOPs", "Modèles réutilisables et documentation vivante."],
      ["Intégrations Notion", "Sync avec Jira/Slack — flux de travail hybride."],
    ]},
    { tool: "monday", name: "Monday.com", days: [
      ["Boards & groupes", "Reproduire le plan de delivery sur monday."],
      ["Colonnes & formules", "Suivi budget, charge, statut RAG."],
      ["Automatisations & intégrations", "Zapier, email, notifications intelligentes."],
      ["Dashboards exécutifs", "Widgets KPI pour comité de pilotage."],
      ["Gouvernance & scaling", "Standards compte, duplication, permissions."],
    ]},
  ];

  let day = 16;
  toolBlocks.forEach((block) => {
    block.days.forEach(([title, summary]) => {
      sessions.push(
        makeSession(day, "tools", `${block.name} — ${title}`, summary, block.tool)
      );
      day++;
    });
  });

  const agile = [
    ["Scrum Guide — fondations", "Empirisme, auto-organisation, équipes cross-fonctionnelles."],
    ["Rôles : PO, SM, Developers", "Responsabilités et anti-patterns courants."],
    ["Product Backlog & refinement", "DEEP backlog, user stories INVEST, estimation."],
    ["Sprint Planning & Goal", "Capacité, forecast, engagement équipe."],
    ["Daily Scrum efficace", "Synchronisation vs statut meeting. Facilitation."],
    ["Sprint Review & démo", "Incrément, feedback stakeholders, adaptation produit."],
    ["Sprint Retrospective", "Formats retro, actions SMART, suivi amélioration."],
    ["Définition of Done & qualité", "Transparence, dette technique, critères release."],
    ["Métriques agile", "Vélocité, burndown/burnup, cycle time, lead time."],
    ["Scaling — Scrum of Scrums", "Multi-équipes, dépendances, PI Planning intro."],
    ["Kanban pour le delivery", "WIP limits, classes de service, métriques flux."],
    ["Facilitation & coaching", "Écoute active, questions puissantes, gestion conflits."],
    ["User stories avancées", "Story mapping, split patterns, acceptance tests."],
    ["Gestion des impediments", "Registre, escalade, SLAs de résolution."],
    ["Release planning agile", "Roadmap, MVP, cadence de release."],
    ["Hybride PRINCE2 + Agile", "Agiliser les processus, management stages."],
    ["Produit vs projet", "Mindset produit, discovery, lean startup loop."],
    ["OKR & alignement stratégique", "Objectives, key results, lien avec backlog."],
    ["Atelier — sprint complet", "Simuler 2 semaines de delivery sur le cas fil rouge."],
    ["Leadership servant", "Styles leadership, motivation équipe, sécurité psychologique."],
    ["Contracts & agile", "Time & materials, fixed price agile, DOD contractuelle."],
    ["Distributed teams", "Outils, fuseaux horaires, documentation asynchrone."],
    ["Agile coaching plan", "Construire votre plan de transformation agile."],
    ["Revue mi-parcours", "Bilan 75 jours, gaps et plan de rattrapage."],
    ["Projet capstone — présentation", "Présenter le cas Digital Retail aux pairs (format oral)."],
  ];

  agile.forEach(([title, summary], idx) => {
    sessions.push(makeSession(46 + idx, "agile", title, summary));
  });

  const certDays = [
    { cert: "prince2", title: "PRINCE2 — Principes & thèmes", summary: "Révision systématique. Flashcards et Q&R." },
    { cert: "prince2", title: "PRINCE2 — Processus & produits", summary: "Cartographier les 7 processus sur le cas." },
    { cert: "prince2", title: "PRINCE2 — Rôles & gouvernance", summary: "Project Board, équipe projet, exceptions." },
    { cert: "prince2", title: "PRINCE2 — Études de cas examen", summary: "3 mini-cas chronométrés type Foundation." },
    { cert: "prince2", title: "PRINCE2 — Examen blanc #1", summary: "60 questions, 60 min, correction détaillée." },
    { cert: "sfc", title: "SFC — Scrum vocabulary", summary: "Glossaire et quiz rapides 40 questions." },
    { cert: "sfc", title: "SFC — Rôles & artefacts", summary: "Cartes mentales et QCM progressifs." },
    { cert: "sfc", title: "SFC — Examen blanc", summary: "Simulation conditions réelles SCRUMstudy." },
    { cert: "psm1", title: "PSM I — Scrum Guide deep dive", summary: "Lecture annotée + questions pièges Scrum.org." },
    { cert: "psm1", title: "PSM I — Facilitation & situations", summary: "Scénarios SM, choix de la meilleure action." },
    { cert: "psm1", title: "PSM I — Examen blanc Open", summary: "Assessment type PSM I, debrief question par question." },
    { cert: "csm", title: "CSM — Rôle du Scrum Master", summary: "Coaching, protection équipe, service leadership." },
    { cert: "csm", title: "CSM — Facilitation événements", summary: "Ateliers pratiques rétro, planning, review." },
    { cert: "csm", title: "CSM — Servant leadership", summary: "Développement équipe, conflits, culture agile." },
    { cert: "csm", title: "CSM — Examen blanc & clôture", summary: "Simulation finale + feuille de route post-formation." },
  ];

  certDays.forEach((item, idx) => {
    sessions.push(
      makeSession(76 + idx, "cert", item.title, item.summary, null, item.cert)
    );
  });

  return sessions;
}

function makeSession(day, category, title, summary, tool = null, cert = null) {
  const objectives = [
    `Comprendre les concepts clés de : ${title}`,
    "Appliquer sur le cas fil rouge Digital Retail 2026",
    "Produire un livrable validable en fin de séance",
  ];

  const exercise = tool
    ? `Configurer ${toolToLabel(tool)} selon les consignes du Prof. Mercer et exporter une capture ou lien partageable du livrable.`
    : cert
    ? `Compléter le quiz de révision ${cert.toUpperCase()} et noter votre score dans le journal de bord.`
    : `Rédiger le livrable de la séance (1 page max.) et l'archiver dans votre dossier projet.`;

  return {
    id: day,
    day,
    category,
    title,
    summary,
    duration: "45-60 min",
    tool,
    cert,
    objectives,
    content: [
      { heading: "Message du Professeur", text: `Bienvenue à la séance ${day}. Aujourd'hui nous abordons « ${title} ». Commencez par relire vos notes des séances précédentes, puis suivez le déroulé ci-dessous.` },
      { heading: "Contenu", text: summary },
      { heading: "Méthode Harvard — cas pratique", text: "Analysez la situation du cas Digital Retail, identifiez les options, choisissez une recommandation argumentée et préparez-vous à la discussion de la séance suivante." },
    ],
    exercise,
  };
}

function toolToLabel(tool) {
  const map = {
    msproject: "Microsoft Project",
    asana: "Asana",
    trello: "Trello",
    jira: "Jira",
    notion: "Notion",
    monday: "Monday.com",
  };
  return map[tool] || tool;
}

PM_CURRICULUM.sessions = buildSessions();
