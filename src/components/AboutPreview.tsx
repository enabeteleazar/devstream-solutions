import { ArrowRight } from 'lucide-react';

export function AboutPreview() {
  return (
    <section className="container-site grid gap-8 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
      <div className="grid content-start gap-3"><p className="eyebrow">Le studio</p><h2 className="font-serif text-4xl sm:text-5xl">Un partenaire technique, <em className="text-plum">pas une boîte noire</em>.</h2></div>
      <div className="grid content-start gap-5"><p className="max-w-[60ch] text-lg text-muted">Une relation directe, des choix techniques expliqués et un développement organisé par étapes. L’objectif : livrer un outil utile, compréhensible et capable d’évoluer avec votre activité.</p><a className="inline-flex items-center gap-2 self-start font-medium text-plum hover:underline" href="/a-propos">Découvrir le studio <ArrowRight size={17} /></a></div>
    </section>
  );
}
