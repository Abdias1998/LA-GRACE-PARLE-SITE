import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { site } from "@/data/site";

const GROUPS = [
  {
    title: "La Fondation",
    items: [
      { q: "Qu'est-ce que la Fondation La Grâce Parle ?", a: "La Fondation La Grâce Parle est une organisation à but non lucratif fondée par le prophète Samuel Dalum, dont le siège est au Bénin. Elle apporte de l'aide, de l'espoir et de l'amour aux différentes communautés, en suivant l'enseignement de Jésus-Christ sur l'amour et la solidarité." },
      { q: "Quelles sont vos domaines d'action ?", a: "L'éducation, la solidarité, la protection de l'environnement, la promotion de la culture locale, le respect des droits de l'homme, l'aide humanitaire et la santé." },
      { q: "Où se situe le centre ?", a: "Le Centre La Grâce Parle se trouve à Jéricho, face Santé pour tous, à Cotonou, au Bénin." },
    ],
  },
  {
    title: "Programmes & événements",
    items: [
      { q: "Quels sont les horaires des réunions ?", a: "Dimanche à 08h00, Mardi à 18h30 (Brigade de prière) et Vendredi à 18h30." },
      { q: "Qu'est-ce que la Brigade de prière ?", a: "C'est un programme de prière en direct qui permet de se connecter à Dieu, de se recentrer et de trouver la paix intérieure. Plusieurs témoignages de guérison et de restauration en sont issus." },
      { q: "Organisez-vous des concerts avec l'Orchestre Philharmonie ?", a: "Oui, l'Orchestre Philharmonie La Grâce Parle se produit régulièrement lors d'événements de la fondation. Suivez nos réseaux sociaux pour les dates." },
    ],
  },
  {
    title: "Soutien & participation",
    items: [
      { q: "Comment faire un don ?", a: `Vous pouvez faire un don via Mobile Money (MTN MoMo ou Moov Money), par virement bancaire ou en espèces au centre. Consultez notre page « Donner » pour les détails.` },
      { q: "Comment devenir bénévole ?", a: "Écrivez-nous sur WhatsApp ou via la page Contact. Nous avons toujours besoin de bonnes volontés pour nos actions humanitaires et nos événements." },
      { q: "Puis-je recevoir la newsletter ?", a: "Oui, inscrivez-vous à The Monthly Meditation pour recevoir une méditation chaque premier du mois." },
      { q: "Comment envoyer une requête de prière ?", a: "Utilisez notre page « Requêtes de prière » ou écrivez-nous directement sur WhatsApp." },
    ],
  },
  {
    title: "Contact & suivi",
    items: [
      { q: "Comment vous contacter ?", a: `Par téléphone au ${site.phone1} ou ${site.phone2}, par email à ${site.email}, ou via WhatsApp.` },
      { q: "Puis-je vous suivre en ligne ?", a: "Retrouvez-nous sur Facebook, YouTube, TikTok, Instagram et écoutez notre radio en direct sur Zeno FM." },
      { q: "Où acheter l'e-book ?", a: "Rendez-vous sur la page Boutique ou contactez-nous sur WhatsApp pour commander l'e-book publié par la fondation." },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <PageHero title="Questions fréquentes" eyebrow="FAQ" crumb={{ href: "/", label: "FAQ" }}>
        <p className="text-mist">Retrouvez les réponses aux questions les plus posées sur la Fondation La Grâce Parle.</p>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {GROUPS.map((g, i) => (
            <div key={g.title} className={i > 0 ? "mt-16" : ""}>
              <SectionHeading eyebrow="FAQ" title={g.title} />
              <Reveal>
                <div className="mt-8">
                  <Accordion faqs={g.items} />
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-cream sm:text-3xl">Une autre question ?</h2>
            <p className="mt-3 max-w-lg mx-auto text-sm text-mist">Notre équipe se tient à votre disposition.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/contact#nous-contacter" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">Nous contacter →</Link>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}