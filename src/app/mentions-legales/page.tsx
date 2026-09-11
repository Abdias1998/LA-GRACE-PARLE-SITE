import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";

const SECTIONS = [
  {
    title: "Éditeur du site",
    body: `Le site ${site.name} est édité et maintenu par la fondation ${site.name} — ${site.address}.`,
  },
  {
    title: "Hébergement",
    body: "Le site est hébergé sur l'infrastructure performante d'un fournisseur cloud (Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis).",
  },
  {
    title: "Propriété intellectuelle",
    body: "L'ensemble des contenus de ce site (textes, images, logos, structure) est protégé par le droit d'auteur. Toute reproduction, même partielle, est soumise à l'autorisation préalable de l'éditeur.",
  },
  {
    title: "Données personnelles",
    body: "Les informations transmises via les formulaires (contact, inscription, témoignages) sont utilisées uniquement pour répondre à votre demande. Elles ne sont jamais cédées à des tiers. Voir notre politique de confidentialité pour plus de détails.",
  },
  {
    title: "Dons",
    body: "Les dons sont traités via Mobile Money ou virement bancaire. Aucune donnée de paiement n'est stockée sur ce site. Chaque don levant la somme reçue est reconnu par l'organisation.",
  },
  {
    title: "Responsabilité",
    body: "Des liens externes (réseaux sociaux, vidéos, cartes) peuvent vous conduire vers d'autres sites. Nous ne sommes pas responsables de leur contenu ni de leurs pratiques.",
  },
  {
    title: "Contact",
    body: `Pour toute question relative au site ou à ses contenus, contactez-nous : Téléphone ${site.phone1} · ${site.phone2} · Email ${site.email}.`,
  },
];

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero title="Mentions légales" eyebrow="Informations légales" crumb={{ href: "#top", label: "Mentions légales" }} />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-xl font-bold text-cream">{s.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">{s.body}</p>
            </div>
          ))}
          <p className="rounded-2xl border border-ink-line bg-ink-card/60 p-5 text-sm text-mist">
            Dernière mise à jour : {new Date().getFullYear()}.
          </p>
        </div>
      </section>
    </>
  );
}