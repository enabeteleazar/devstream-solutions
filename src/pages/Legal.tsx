import { company } from '../content';

const sections = [
  {
    title: 'Éditeur du site',
    lines: [
      company.name,
      'Forme juridique : Entrepreneur individuel',
      'SIRET : 80371507700027',
      'Adresse : 53 Rue de la Paix, 10000 Troyes',
      `Responsable de la publication : ${company.founder}`,
      `Contact : ${company.email}`,
    ],
  },
  {
    title: 'Hébergement',
    lines: ['Vercel Inc.', '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis', 'vercel.com'],
  },
  {
    title: 'Données personnelles',
    lines: [
      'Le formulaire de contact recueille le nom, l’adresse e-mail, l’entreprise (facultative), le type de projet et le message afin de répondre à la demande. Les détails sur les destinataires, la conservation et l’exercice des droits figurent dans la politique de confidentialité.',
    ],
  },
  {
    title: 'Cookies',
    lines: ['Le site n’intègre pas de cookies publicitaires ni d’outil de mesure d’audience.'],
  },
  {
    title: 'Propriété intellectuelle',
    lines: [`Les textes et éléments graphiques de ce site sont la propriété de ${company.name}, sauf mention contraire.`],
  },
];

export function Legal() {
  return (
    <main id="contenu" tabIndex={-1} className="container-site grid gap-12 py-16 lg:py-24">
      <h1 className="font-serif text-5xl tracking-tight sm:text-6xl">Mentions légales</h1>
      <div className="grid max-w-[68ch] gap-10">
        {sections.map((section) => (
          <section key={section.title} className="grid gap-3 border-t border-line pt-6">
            <h2 className="text-xl font-semibold">{section.title}</h2>
            {section.lines.map((line) => (
              <p key={line} className="text-muted">
                {line}
              </p>
            ))}
            {section.title === 'Données personnelles' && (
              <a className="text-plum underline" href="/confidentialite">Lire la politique de confidentialité</a>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
