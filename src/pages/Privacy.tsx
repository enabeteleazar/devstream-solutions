import { useEffect } from 'react';
import { company } from '../content';

export function Privacy() {
  useEffect(() => { document.title = `Confidentialité | ${company.name}`; }, []);
  return (
    <main id="contenu" tabIndex={-1} className="container-site grid gap-10 py-16 lg:py-24">
      <div className="grid gap-4"><p className="eyebrow">Informations légales</p><h1 className="font-serif text-5xl tracking-tight sm:text-6xl">Politique de confidentialité</h1><p className="max-w-[65ch] text-muted">Cette page décrit les principes appliqués aux informations transmises depuis le site. Elle doit être mise à jour si les outils ou les usages de données évoluent.</p></div>
      <div className="grid max-w-[70ch] gap-8">
        <section className="grid gap-3 border-t border-line pt-6"><h2 className="text-xl font-semibold">Données collectées</h2><p className="text-muted">Lorsque vous utilisez le formulaire de contact, les informations saisies (nom, adresse e-mail, entreprise le cas échéant, type de projet et message) sont collectées afin de répondre à votre demande.</p></section>
        <section className="grid gap-3 border-t border-line pt-6"><h2 className="text-xl font-semibold">Utilisation et destinataires</h2><p className="text-muted">Ces informations sont utilisées pour traiter votre demande et échanger avec vous au sujet de votre projet. Le formulaire s’appuie sur un service d’envoi d’e-mails. Les données ne sont pas destinées à être revendues.</p></section>
        <section className="grid gap-3 border-t border-line pt-6"><h2 className="text-xl font-semibold">Durée de conservation</h2><p className="text-muted">Les informations sont conservées pendant la durée nécessaire au traitement de la demande et au suivi de la relation, puis supprimées lorsqu’elles ne sont plus utiles, sous réserve des obligations légales applicables.</p></section>
        <section className="grid gap-3 border-t border-line pt-6"><h2 className="text-xl font-semibold">Vos droits</h2><p className="text-muted">Vous pouvez demander l’accès, la rectification ou l’effacement de vos données, ainsi que l’exercice des autres droits prévus par la réglementation, en écrivant à <a className="text-plum underline" href={`mailto:${company.email}`}>{company.email}</a>.</p></section>
        <section className="grid gap-3 border-t border-line pt-6"><h2 className="text-xl font-semibold">Cookies et mesure d’audience</h2><p className="text-muted">Aucun outil publicitaire ou de mesure d’audience n’est volontairement intégré au site à la date de rédaction de cette page. Cette information devra être révisée si de nouveaux outils sont ajoutés.</p></section>
      </div>
    </main>
  );
}
