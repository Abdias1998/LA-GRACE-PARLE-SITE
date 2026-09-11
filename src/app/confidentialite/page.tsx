import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";

const SECTIONS = [
  {
    title: "1. Données collectées",
    body: "Nous collectons uniquement les informations que vous nous transmettez volontairement via nos formulaires : prénom, nom, téléphone, email, et tout message libre. Aucune donnée de paiement bancaire n'est traitée ou stockée sur ce site.",
  },
  {
    title: "2. Utilisation des données",
    body: `Vos informations sont utilisées pour : répondre à vos demandes (intégration, prière, contact, inscriptions), vous adresser les nouvelles et invitations de ${site.name} si vous y avez consenti, et améliorer notre accompagnement.`,
  },
  {
    title: "3. Partage des données",
    body: "Vos données ne sont jamais vendues ni cédées à des tiers à des fins commerciales. Elles ne sont partagées, le cas échéant, qu'avec les responsables internes concernés par votre demande.",
  },
  {
    title: "4. Consentement",
    body: "Lorsque vous remplissez un formulaire, vous pouvez choisir de recevoir ou non nos communications. Vous pouvez vous désinscrire à tout moment en écrivant à l'adresse indiquée dans nos coordonnées.",
  },
  {
    title: "5. Durée de conservation",
    body: "Vos données sont conservées le temps nécessaire au traitement de votre demande, puis archivées ou supprimées selon la réglementation en vigueur.",
  },
  {
    title: "6. Témoignages publiés",
    body: "Un témoignage n'est publié qu'après votre consentement explicite et relecture par l'équipe. Vous pouvez demander son retrait à tout moment.",
  },
  {
    title: "7. Vos droits",
    body: "Conformément à la réglementation applicable, vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition sur vos données. Pour l'exercer, contactez-nous par téléphone, WhatsApp ou email.",
  },
  {
    title: "8. Cookies",
    body: "Ce site n'utilise pas de cookies publicitaires. Des cookies techniques de fonctionnement (ou équivalents) peuvent être utilisés pour la navigation et la sécurité. Aucun suivi publicitaire n'est opéré.",
  },
];

export default function ConfidentialitePage() {
  return (
    <>
      <PageHero title="Politique de confidentialité" eyebrow="Vos données, notre engagement" crumb={{ href: "#top", label: "Confidentialité" }} />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-xl font-bold text-cream">{s.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-mist">{s.body}</p>
            </div>
          ))}
          <p className="rounded-2xl border border-ink-line bg-ink-card/60 p-5 text-sm text-mist">
            Pour toute question : {site.phone1} · {site.phone2} · {site.email}
          </p>
        </div>
      </section>
    </>
  );
}