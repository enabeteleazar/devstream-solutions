import { ArrowRight, Check } from 'lucide-react';
import { commitments, company } from '../content';
import { Button } from '../components/Button';

export function About() {
  return (
    <main id="contenu" tabIndex={-1}>
      <section className="container-site grid gap-8 pb-14 pt-16 sm:pt-24">
        <p className="eyebrow">À propos</p>
        <h1 className="max-w-[14ch] font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.96] tracking-tight">Le numérique doit <em className="text-plum">servir vos idées</em>.</h1>
        <p className="max-w-[62ch] border-t border-line pt-7 text-lg text-muted">DevStream Solutions est un studio de développement web qui accompagne la conception et la réalisation de solutions numériques adaptées aux besoins réels des organisations.</p>
      </section>
      <section className="container-site grid gap-12 pb-16 lg:grid-cols-[0.8fr_1.2fr] lg:pb-24">
        <div className="grid content-start gap-3"><p className="eyebrow">Notre approche</p><h2 className="font-serif text-4xl">Du dialogue, de la méthode et du code utile.</h2></div>
        <div className="grid gap-5 text-muted"><p>Un projet réussi ne se résume pas à une interface soignée. Il doit répondre à un objectif, rester compréhensible pour ceux qui l’utilisent et pouvoir évoluer sans repartir de zéro.</p><p>Nous privilégions une relation directe, un périmètre clair et des choix techniques expliqués. Le client garde la visibilité sur les étapes, les accès et les livrables.</p><p>Le studio développe également ses propres produits afin d’expérimenter, de confronter les idées à des usages réels et de faire progresser son savoir-faire.</p></div>
      </section>
      <section className="bg-plum-soft py-16 lg:py-20">
        <div className="container-site grid gap-8"><p className="eyebrow">Nos engagements</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{commitments.map((item) => <article key={item.title} className="grid content-start gap-3"><Check className="size-5 text-plum" /><h3 className="font-serif text-2xl">{item.title}</h3><p className="text-sm text-muted">{item.text}</p></article>)}</div></div>
      </section>
      <section className="container-site flex flex-col justify-between gap-6 py-16 sm:flex-row sm:items-center lg:py-20"><div className="grid gap-2"><p className="eyebrow">Faire connaissance</p><h2 className="font-serif text-4xl">Parlons de ce que vous voulez construire.</h2><p className="text-sm text-muted">{company.area}</p></div><Button href="/contact">Nous contacter <ArrowRight size={17} /></Button></section>
    </main>
  );
}
