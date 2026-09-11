export const site = {
  name: "La Grâce Parle",
  tagline:
    "Éclairant les âmes perdues, répandant l'amour de Christ",
  address: "Jéricho, face Santé pour tous, Cotonou, Bénin",
  phone1: "+229 97 96 38 96",
  phone2: "+229 50 50 50 11",
  whatsapp: "22953037832",
  email: "contact@lagraceparle.org",
  hours: [
    { day: "Dimanche", time: "08h00" },
    { day: "Mardi", time: "18h30 · Brigade de prière" },
    { day: "Vendredi", time: "18h30" },
  ],
  socials: {
    facebook: "https://www.facebook.com/Samuel.DALUM",
    youtube: "https://www.youtube.com/@lagraceparle8000/videos",
    tiktok: "https://www.tiktok.com/@lagraceparle.officiel",
    instagram: "https://www.instagram.com/la_grace_parle/",
    radio: "https://zeno.fm/radio/la-grace-parle/",
  },
  verseFooter: "L'évangile au service du développement durable",
} as const;

export const foundations = [
  {
    n: "01",
    title: "Éducation",
    verse: "Proverbes 22:6",
    text: "Éduquer et former les jeunes et les adultes pour bâtir une génération responsable et instruite.",
  },
  {
    n: "02",
    title: "Solidarité",
    verse: "Galates 6:2",
    text: "Accompagner les familles et les communautés dans les moments de besoin par des actions concrètes.",
  },
  {
    n: "03",
    title: "Environnement",
    verse: "Genèse 2:15",
    text: "Protéger et préserver la création de Dieu pour les générations futures.",
  },
  {
    n: "04",
    title: "Culture locale",
    verse: "Ecclésiaste 3:1",
    text: "Promouvoir et valoriser la richesse culturelle des communautés béninoises.",
  },
  {
    n: "05",
    title: "Droits de l'homme",
    verse: "Luc 4:18",
    text: "Défendre la dignité humaine et accompagner les plus vulnérables vers la liberté.",
  },
  {
    n: "06",
    title: "Aide humanitaire",
    verse: "Matthieu 25:35",
    text: "Apporter aide et espoir aux populations sinistrées et aux communautés marginalisées.",
  },
  {
    n: "07",
    title: "Santé & bien-être",
    verse: "3 Jean 1:2",
    text: "Promouvoir l'accès aux soins de santé et le bien-être physique et spirituel de tous.",
  },
] as const;

export const quickFacts = [
  { key: "Éducation", desc: "Former les leaders de demain" },
  { key: "Solidarité", desc: "Accompagner les familles" },
  { key: "Environnement", desc: "Préserver la création" },
  { key: "Culture", desc: "Valoriser nos racines" },
  { key: "Droits humains", desc: "Défendre la dignité" },
  { key: "Humanitaire", desc: "Aider les plus vulnérables" },
  { key: "Santé", desc: "Le bien-être de tous" },
] as const;
