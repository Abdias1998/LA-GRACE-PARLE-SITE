export type Ministry = {
  slug: string;
  name: string;
  short: string;
  long: string;
  verse: string;
  verseRef: string;
  image: string;
};

export const MINISTRIES: Ministry[] = [
  {
    slug: "louange",
    name: "Groupe de Louange & d'Adoration",
    short: "Honorer la présence de Dieu par la musique et le chant.",
    long: "Chantres, musiciens et techniciens conduisent l'assemblée dans l'adoration, pour que chaque culte soit une rencontre avec la présence de Dieu. Le département cultive l'excellence et la consécration : répétitions régulières, formation musicale et vie de prière commune.",
    verse: "Que tout ce qui respire loue l'Éternel !",
    verseRef: "Psaume 150:6",
    image: "/images/gallery/louange-chant.jpg",
  },
  {
    slug: "accueil",
    name: "Accueil & Intégration",
    short: "Accueillir chaque visiteur et l'aider à trouver sa place.",
    long: "Le premier sourire de la famille : accueillir, orienter et mettre à l'aise chaque personne qui franchit nos portes. L'équipe accompagne aussi les nouveaux dans leur parcours d'intégration, jusqu'à ce qu'ils trouvent leur place.",
    verse: "Accueillez-vous donc les uns les autres, comme Christ vous a accueillis.",
    verseRef: "Romains 15:7",
    image: "/images/gallery/accueil-etreinte.jpg",
  },
  {
    slug: "intercession",
    name: "Intercession & Prière",
    short: "Veiller, prier et porter les besoins de la famille et des nations.",
    long: "Les intercesseurs se tiennent à la brèche : veillées, chaînes de prière et requêtes portées devant Dieu pour l'Église, les familles et les nations. Un département pour ceux qui ont la passion du lieu secret et le fardeau de voir la gloire de Dieu se manifester.",
    verse: "Priez sans cesse.",
    verseRef: "1 Thessaloniciens 5:17",
    image: "/images/gallery/priere-groupe.jpg",
  },
  {
    slug: "media",
    name: "Médias",
    short: "Capturer et diffuser la gloire de Dieu : photo, vidéo, live, son et réseaux.",
    long: "Photo, vidéo, sonorisation, diffusion en direct et réseaux sociaux : le département média porte les cultes et la vision au-delà des murs. Un lieu de service idéal pour les créatifs et les techniciens au service de la gloire de Dieu.",
    verse: "Racontez parmi les nations sa gloire.",
    verseRef: "Psaume 96:3",
    image: "/images/gallery/culte-micro.jpg",
  },
  {
    slug: "entretien",
    name: "Entretien",
    short: "Veiller à la propreté et au bon état du temple, du mobilier et du matériel.",
    long: "Propreté des locaux, entretien du mobilier et du matériel : ce département veille à ce que la maison de Dieu reste digne et accueillante avant, pendant et après chaque rassemblement. Un service souvent invisible, mais essentiel.",
    verse: "Que tout se fasse avec bienséance et avec ordre.",
    verseRef: "1 Corinthiens 14:40",
    image: "/images/gallery/social-equipe.jpg",
  },
  {
    slug: "enfants",
    name: "Département des Enfants (Grâce Junior)",
    short: "Enseigner et encadrer les enfants dans la foi.",
    long: "Pendant les cultes, les enfants de « Grâce Junior » vivent un programme adapté à leur âge : enseignement biblique, louange et activités créatives. Une équipe formée veille à leur sécurité et à leur épanouissement.",
    verse: "Instruis l'enfant selon la voie qu'il doit suivre.",
    verseRef: "Proverbes 22:6",
    image: "/images/gallery/communaute-joie.jpg",
  },
  {
    slug: "jeunesse",
    name: "Jeunesse",
    short: "Former une génération de jeunes engagés pour l'avenir.",
    long: "Rencontres, formations et activités pour que chaque jeune découvre son identité en Christ et son appel. Une jeunesse qui influence son école, son campus et sa génération, sans complexe et sans compromis.",
    verse: "Que personne ne méprise ta jeunesse ; mais sois un modèle pour les fidèles.",
    verseRef: "1 Timothée 4:12",
    image: "/images/gallery/louange-jeunes.jpg",
  },
  {
    slug: "securite",
    name: "Sécurité & Protocole",
    short: "Veiller à l'ordre, à l'accueil protocolaire et à la sécurité.",
    long: "Ordre des cultes, protocole des invités et sécurité des rassemblements : servir discrètement pour que tout se déroule dans la paix. Un département de vigilance et de discipline.",
    verse: "Que tout se fasse avec bienséance et avec ordre.",
    verseRef: "1 Corinthiens 14:40",
    image: "/images/gallery/culte-assemblee.jpg",
  },
  {
    slug: "evangelisation",
    name: "Évangélisation & Mission",
    short: "Annoncer la bonne nouvelle et gagner les âmes pour Christ.",
    long: "Campagnes, sorties d'évangélisation et missions : porter l'Évangile au-delà des murs du centre, à Cotonou et jusqu'aux nations. Le département assure aussi le suivi des âmes gagnées.",
    verse: "Allez par tout le monde, et prêchez la bonne nouvelle à toute la création.",
    verseRef: "Marc 16:15",
    image: "/images/gallery/social-distribution.jpg",
  },
];

export const MINISTRIES_HOME = MINISTRIES.map((m) => ({
  slug: m.slug,
  name: m.name,
  short: m.short,
}));