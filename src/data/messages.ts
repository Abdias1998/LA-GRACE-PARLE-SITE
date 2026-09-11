export type Message = {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt?: string;
  categories: string[];
  series?: string;
  ytId: string;
};

export const MESSAGES: Message[] = [
  {
    slug: "la-faveur-d-en-haut-et-la-faveur-d-en-bas",
    title: "La Faveur d'en Haut et la Faveur d'en bas - Extrait du Culte",
    author: "Pasteur Samuel Dalum",
    date: "31 août 2026",
    categories: ["Foi", "Prière"],
    series: "Culte du dimanche",
    ytId: "dB-S5NlI_q8",
  },
  {
    slug: "la-foi-qui-agit-partie-2",
    title: "La Foi qui agit - Partie 2",
    author: "Pasteur Samuel Dalum",
    date: "24 août 2026",
    categories: ["Foi"],
    series: "Culte du dimanche",
    ytId: "oY59i1ySllU",
  },
  {
    slug: "la-foi-qui-agit",
    title: "La Foi qui agit",
    author: "Pasteur Samuel Dalum",
    date: "18 août 2026",
    categories: ["Foi", "Identité"],
    series: "Culte du dimanche",
    excerpt: "Découvrez comment une foi vivante se traduit concrètement dans la vie quotidienne.",
    ytId: "5zdO3PMLARw",
  },
  {
    slug: "la-foi-qui-avance-plaider-pour-son-miracle",
    title: "La Foi qui avance - Plaider pour son miracle",
    author: "Pasteur Samuel Dalum",
    date: "10 août 2026",
    categories: ["Foi", "Guérison"],
    series: "Culte du dimanche",
    excerpt: "Découvrez comment votre mouvement sur terre déclenche l'intervention de Dieu dans le ciel.",
    ytId: "FJ_KNEtl1g4",
  },
  {
    slug: "reprends-ton-epee-assez-c-est-assez",
    title: "Reprends ton ÉPÉE : Assez c'est Assez",
    author: "Pasteur Samuel Dalum",
    date: "29 juillet 2026",
    categories: ["Gloire", "Combat spirituel"],
    series: "Jeûne et prière",
    ytId: "VMXTj3j5gX4",
  },
  {
    slug: "confiance-abandonne-a-dieu",
    title: "Confiance : abandonné à Dieu",
    author: "Pasteur Samuel Dalum",
    date: "12 juillet 2026",
    categories: ["Foi"],
    series: "Mandat Royal",
    ytId: "VMXTj3j5gX4",
  },
  {
    slug: "l-identite-du-roi-pretre",
    title: "L'identité du Roi-Prêtre",
    author: "Pasteur Samuel Dalum",
    date: "5 juillet 2026",
    categories: ["Identité", "Vision"],
    series: "Mandat Royal",
    excerpt: "Votre identité royale et sacerdotale : le fondement de votre destinée.",
    ytId: "dA9du_eWKeU",
  },
  {
    slug: "le-pouvoir-de-l-action-de-grace",
    title: "Le pouvoir de l'action de grâce",
    author: "Pasteur Samuel Dalum",
    date: "28 juin 2026",
    categories: ["Prière", "Guerison"],
    series: "Culte d'action de grâce",
    ytId: "FJ_KNEtl1g4",
  },
  {
    slug: "la-parole-une-semence",
    title: "La Parole, une semence",
    author: "Pasteur Samuel Dalum",
    date: "21 juin 2026",
    categories: ["Parole"],
    series: "Culte du dimanche",
    ytId: "0LCsuDB4axQ",
  },
  {
    slug: "prier-sans-cesse",
    title: "Prier sans cesse",
    author: "Pasteur Samuel Dalum",
    date: "14 juin 2026",
    categories: ["Prière"],
    series: "Jeûne et prière",
    ytId: "YYoKRePnduk",
  },
  {
    slug: "la-gloire-au-centre",
    title: "La gloire au centre",
    author: "Pasteur Samuel Dalum",
    date: "7 juin 2026",
    categories: ["Gloire"],
    series: "Culte de célébration",
    excerpt: "Quand la gloire de Dieu est au centre, tout le reste trouve sa place.",
    ytId: "VMXTj3j5gX4",
  },
];

export const MESSAGE_CATEGORIES = [
  { key: "all", label: "Tous", count: 11 },
  { key: "Foi", label: "Foi", count: 7 },
  { key: "Combat spirituel", label: "Combat spirituel", count: 2 },
  { key: "Guérison", label: "Guérison", count: 2 },
  { key: "Prière", label: "Prière", count: 2 },
  { key: "Gloire", label: "Gloire", count: 1 },
  { key: "Identité", label: "Identité", count: 1 },
  { key: "Parole", label: "Parole", count: 1 },
  { key: "Vision", label: "Vision", count: 1 },
];

export const MESSAGE_SERIES = [
  { key: "all", label: "Toutes" },
  { key: "Culte du dimanche", label: "Culte du dimanche" },
  { key: "Culte d'action de grâce", label: "Culte d'action de grâce" },
  { key: "Culte de célébration", label: "Culte de célébration" },
  { key: "Jeûne et prière", label: "Jeûne et prière" },
  { key: "Mandat Royal", label: "Mandat Royal" },
];