import { ArrowRight, Check } from 'lucide-react';
import { services } from '../content';
import { Button } from '../components/Button';
import { SectionIntro } from '../components/SectionIntro';

const servicePaths: Record<string, string> = { sites: 'site-web', apps: 'application-web', saas: 'plateforme-saas', ia: 'integration-ia' };

export function Services() {
  return (
    <main id="contenu" tabIndex={-1}>
      <section className="container-site grid gap-8 pb-14 pt-16 sm:pt-24 lg:pb-20">
        <p className="eyebrow">Nos expertises</p>
        <h1 className="max-w-[15ch] font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.96] tracking-tight">
          Du besoin métier au <em className="text-plum">produit numérique</em>.
        </h1>
        <div className="flex flex-col justify-between gap-6 border-t border-line pt-7 sm:flex-row sm:items-end">
          <p className="max-w-[58ch] text-lg text-muted">Nous concevons des outils numériques utiles, accessibles et évolutifs. Chaque mission commence par comprendre votre activité, pas par imposer une technologie.</p>
          <Button href="/contact">Parler de mon projet <ArrowRight size={17} /></Button>
        </div>
      </section>
      <section className="container-site grid gap-8 pb-20 lg:pb-28">
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.id} className="grid content-start gap-5 rounded-3xl border border-line p-7 sm:p-9">
              <div className="flex items-center justify-between"><span className="eyebrow">{service.kicker}</span><span className="font-serif text-3xl italic text-plum">0{index + 1}</span></div>
              <h2 className="font-serif text-3xl sm:text-4xl">{service.title}</h2>
              <p className="max-w-[55ch] text-muted">{service.text}</p>
              <ul className="grid gap-3 border-t border-line pt-5 text-[15px]">
                {service.deliverables.map((item) => <li key={item} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-plum" />{item}</li>)}
              </ul>
              <a className="inline-flex items-center gap-2 self-start pt-2 text-sm font-medium text-plum hover:underline" href={'/services/' + servicePaths[service.id]}>
                Découvrir cette expertise <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-plum-soft py-16 lg:py-20">
        <div className="container-site grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="grid gap-3"><p className="eyebrow">Un projet à construire ?</p><h2 className="max-w-[18ch] font-serif text-4xl sm:text-5xl">Commençons par clarifier votre besoin.</h2><p className="max-w-[55ch] text-muted">Un premier échange permet de cadrer les objectifs, les contraintes et la meilleure approche.</p></div>
          <Button href="/contact">Demander un échange <ArrowRight size={17} /></Button>
        </div>
      </section>
    </main>
  );
}
