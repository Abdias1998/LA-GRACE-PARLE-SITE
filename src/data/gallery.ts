export type GalleryItem = {
  src: string;
  alt: string;
  category: string;
  caption: string;
};

export const GALLERY_CATEGORIES = [
  { key: "all", label: "Tous", count: 20 },
  { key: "Louange", label: "Louange", count: 5 },
  { key: "Prière", label: "Prière", count: 3 },
  { key: "Cultes", label: "Cultes", count: 4 },
  { key: "Communauté", label: "Communauté", count: 4 },
  { key: "Action sociale", label: "Action sociale", count: 2 },
  { key: "Baptêmes", label: "Baptêmes", count: 2 },
];

export const GALLERY: GalleryItem[] = [
  { src: "/images/gallery/louange-chant.jpg", alt: "Conduire l'assemblée dans la louange", category: "Louange", caption: "Conduire l'assemblée dans la louange" },
  { src: "/images/gallery/priere-groupe.jpg", alt: "Un même cœur dans la prière", category: "Prière", caption: "Un même cœur dans la prière" },
  { src: "/images/gallery/culte-assemblee.jpg", alt: "L'assemblée réunie pour le culte", category: "Cultes", caption: "L'assemblée réunie pour le culte" },
  { src: "/images/gallery/communaute-ancien.jpg", alt: "La joie d'une même famille", category: "Communauté", caption: "La joie d'une même famille" },
  { src: "/images/gallery/louange-clavier.jpg", alt: "Au clavier, au service de la louange", category: "Louange", caption: "Au clavier, au service de la louange" },
  { src: "/images/gallery/social-distribution.jpg", alt: "Aller vers la communauté", category: "Action sociale", caption: "Aller vers la communauté" },
  { src: "/images/gallery/culte-pasteur.jpg", alt: "Un temps de prière conduit par le pasteur", category: "Cultes", caption: "Un temps de prière conduit par le pasteur" },
  { src: "/images/gallery/priere-hommes.jpg", alt: "Se soutenir dans la prière", category: "Prière", caption: "Se soutenir dans la prière" },
  { src: "/images/gallery/louange-main-levee.jpg", alt: "Mains levées vers Dieu", category: "Louange", caption: "Mains levées vers Dieu" },
  { src: "/images/gallery/priere-femme.jpg", alt: "Un cœur devant Dieu", category: "Prière", caption: "Un cœur devant Dieu" },
  { src: "/images/gallery/culte-micro.jpg", alt: "Partager la Parole", category: "Cultes", caption: "Partager la Parole" },
  { src: "/images/gallery/louange-jeunes.jpg", alt: "La jeunesse dans la louange", category: "Louange", caption: "La jeunesse dans la louange" },
  { src: "/images/gallery/communaute-fleurs.jpg", alt: "Un geste d'attention", category: "Communauté", caption: "Un geste d'attention" },
  { src: "/images/gallery/social-equipe.jpg", alt: "Sur le terrain, auprès des familles", category: "Action sociale", caption: "Sur le terrain, auprès des familles" },
  { src: "/images/gallery/communaute-joie.jpg", alt: "La joie du Seigneur est notre force", category: "Communauté", caption: "La joie du Seigneur est notre force" },
  { src: "/images/gallery/louange-basse.jpg", alt: "L'équipe de musique", category: "Louange", caption: "L'équipe de musique" },
  { src: "/images/gallery/bapteme-immersion.jpg", alt: "Descendre dans les eaux du baptême", category: "Baptêmes", caption: "Descendre dans les eaux du baptême" },
  { src: "/images/gallery/bapteme-sortie.jpg", alt: "Relevée pour une vie nouvelle", category: "Baptêmes", caption: "Relevée pour une vie nouvelle" },
  { src: "/images/gallery/sainte-cene.jpg", alt: "La sainte cène partagée", category: "Cultes", caption: "La sainte cène partagée" },
  { src: "/images/gallery/accueil-etreinte.jpg", alt: "L'accueil des anciennes", category: "Communauté", caption: "L'accueil des anciennes" },
];