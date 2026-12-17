import { company } from '../content';

export function Privacy() {
  return (
    <main id="contenu" tabIndex={-1} className="container-site grid gap-10 py-16 lg:py-24">
      <div className="grid gap-4">
        <p className="eyebrow">Informations légales</p>
        <h1 className="font-serif text-5xl tracking-tight sm:text-6xl">Politique de confidentialité</h1>
        <p className="max-w-[65ch] text-muted">
          Cette politique explique comment DevStream Solutions utilise les données envoyées depuis le formulaire de contact.
        </p>
      </div>
      <div className="grid max-w-[70ch] gap-8">
        <section className="grid gap-3 border-t border-line pt-6">
          <h2 className="text-xl font-semibold">Responsable et finalité</h2>
          <p className="text-muted">
            Le responsable du traitement est {company.name}, entrepreneur individuel, joignable à l’adresse{' '}
            <a className="text-plum underline" href={`mailto:${company.email}`}>{company.email}</a>. Les données sont utilisées pour répondre à votre demande et, si vous le souhaitez, préparer une proposition de service. Le traitement repose sur les démarches précontractuelles que vous demandez en nous contactant.
          </p>
        </section>
        <section className="grid gap-3 border-t border-line pt-6">
          <h2 className="text-xl font-semibold">Données et destinataires</h2>
          <p className="text-muted">
            Le formulaire recueille votre nom, votre adresse e-mail, éventuellement votre entreprise, le type de projet et votre message. Ces informations sont accessibles à DevStream Solutions et transmises par le prestataire d’envoi d’e-mails Resend pour acheminer votre message vers {company.email}. Elles ne sont ni revendues ni utilisées pour vous adresser de la publicité.
          </p>
        </section>
        <section className="grid gap-3 border-t border-line pt-6">
          <h2 className="text-xl font-semibold">Transfert hors de l’Union européenne</h2>
          <p className="text-muted">
            Resend indique que ses opérations principales de traitement ont lieu aux États-Unis. Le transfert est encadré par les garanties prévues dans son accord de traitement des données, notamment les clauses contractuelles types de l’Union européenne et, lorsque cela s’applique, le cadre UE–États-Unis de protection des données.{' '}
            <a className="text-plum underline" href="https://resend.com/legal/dpa/" target="_blank" rel="noreferrer">Consulter l’accord de traitement de Resend</a>.
          </p>
        </section>
        <section className="grid gap-3 border-t border-line pt-6">
          <h2 className="text-xl font-semibold">Durée de conservation</h2>
          <p className="text-muted">
            Si votre demande n’aboutit pas à une relation commerciale, les informations sont conservées au maximum trois ans à compter de votre dernier contact, puis supprimées. Les documents liés à une relation contractuelle peuvent être conservés séparément pendant les durées imposées par la loi.
          </p>
        </section>
        <section className="grid gap-3 border-t border-line pt-6">
          <h2 className="text-xl font-semibold">Vos droits</h2>
          <p className="text-muted">
            Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, la limitation du traitement, ou vous y opposer dans les conditions prévues par la réglementation. Écrivez à{' '}
            <a className="text-plum underline" href={`mailto:${company.email}`}>{company.email}</a>. Vous pouvez également adresser une réclamation à la CNIL.
          </p>
        </section>
        <section className="grid gap-3 border-t border-line pt-6">
          <h2 className="text-xl font-semibold">Cookies</h2>
          <p className="text-muted">
            Le site n’intègre pas de cookies publicitaires ni d’outil de mesure d’audience. Cette page sera actualisée si les outils utilisés évoluent.
          </p>
        </section>
      </div>
    </main>
  );
}
