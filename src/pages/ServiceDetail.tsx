import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { services } from '../content';
import { Button } from '../components/Button';

const slugs: Record<string, string> = {
  sites: 'site-web',
  apps: 'application-web',
  saas: 'plateforme-saas',
  ia: 'integration-ia',
};

const details: Record<string, { intro: string; approach: string[]; outcome: string }> = {
  sites: {
    intro: 'Un site web professionnel doit expliquer votre activité, rassurer vos visiteurs et leur donner envie de vous contacter. Nous construisons une présence en ligne adaptée à votre image et à vos objectifs.',
    approach: ['Structure des pages et parcours de navigation', 'Design responsive adapté au mobile', 'Intégration des contenus et formulaires', 'Optimisation technique et référencement naturel', 'Mise en ligne et accompagnement à la prise en main'],
    outcome: 'Un site rapide, lisible et facile à faire évoluer, avec une base technique propre et les accès remis au client.',
  },
  apps: {
    intro: 'Quand les outils standards ne correspondent plus à votre organisation, une application métier sur mesure peut simplifier le quotidien et centraliser les informations.',
    approach: ['Analyse des utilisateurs et des processus', 'Définition des rôles et des droits d’accès', 'Conception des écrans et des parcours', 'Développement des fonctionnalités et connexions API', 'Tests, documentation et mise en service'],
    outcome: 'Un outil construit autour de vos usages, avec des fonctionnalités priorisées et une architecture qui peut évoluer.',
  },
  saas: {
    intro: 'Vous souhaitez transformer une idée en service numérique accessible en ligne ? Nous pouvons concevoir le socle de votre plateforme SaaS et préparer son évolution.',
    approach: ['Cadrage du produit et de sa première version', 'Comptes utilisateurs et espaces dédiés', 'Gestion des données et des permissions', 'Administration, paiement ou abonnements selon le besoin', 'Déploiement, supervision et évolutions'],
    outcome: 'Une première version exploitable, conçue pour apprendre des usages réels et grandir progressivement.',
  },
  ia: {
    intro: 'L’intelligence artificielle est utile lorsqu’elle répond à un besoin précis. Nous intégrons des assistants et automatisations dans des processus existants, sans perdre de vue la sécurité et le contrôle humain.',
    approach: ['Identification des tâches pertinentes à automatiser', 'Choix du modèle et du mode d’hébergement', 'Connexion aux données et outils autorisés', 'Définition des validations humaines et garde-fous', 'Mesure de la qualité et amélioration continue'],
    outcome: 'Une intégration IA cadrée, documentée et adaptée à vos contraintes, plutôt qu’un assistant ajouté sans objectif clair.',
  },
};

export function ServiceDetail() {
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const slug = pathParts[pathParts.length - 1] ?? '';
  const service = services.find((item) => slugs[item.id] === slug);
  if (!service) return <main id="contenu" className="container-site py-20"><h1 className="font-serif text-4xl">Service introuvable</h1><a className="mt-6 inline-flex items-center gap-2 text-plum" href="/services"><ArrowLeft size={16} /> Tous les services</a></main>;
  const detail = details[service.id];
  return (
    <main id="contenu" tabIndex={-1}>
      <section className="container-site grid gap-8 pb-14 pt-16 sm:pt-24 lg:pb-20">
        <a href="/services" className="inline-flex items-center gap-2 text-sm text-muted hover:text-plum"><ArrowLeft size={16} /> Tous les services</a>
        <p className="eyebrow">{service.kicker}</p>
        <h1 className="max-w-[13ch] font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.96] tracking-tight">{service.title} <em className="text-plum">sur mesure</em>.</h1>
        <p className="max-w-[62ch] border-t border-line pt-7 text-lg text-muted">{detail.intro}</p>
        <Button href="/contact">Échanger sur mon projet <ArrowRight size={17} /></Button>
      </section>
      <section className="bg-plum-soft py-16 lg:py-20"><div className="container-site grid gap-8 md:grid-cols-[0.7fr_1.3fr]"><div className="grid content-start gap-3"><p className="eyebrow">Notre intervention</p><h2 className="font-serif text-4xl">Une démarche structurée.</h2></div><ul className="grid gap-4">{detail.approach.map((item) => <li key={item} className="flex gap-3 border-b border-plum/15 pb-4"><Check className="mt-1 size-4 shrink-0 text-plum" />{item}</li>)}</ul></div></section>
      <section className="container-site grid gap-5 py-16 lg:grid-cols-[0.7fr_1.3fr] lg:py-20"><h2 className="font-serif text-3xl">Ce que vous obtenez</h2><p className="max-w-[60ch] text-lg text-muted">{detail.outcome}</p></section>
    </main>
  );
}
