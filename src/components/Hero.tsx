import { ArrowRight } from 'lucide-react';
import { Button } from './Button';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-midnight text-midnight-white">
      <div className="pointer-events-none absolute -right-32 -top-40 size-[34rem] rounded-full border border-midnight-cyan/20" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-12 -top-20 size-[24rem] rounded-full border border-midnight-cyan/15" aria-hidden="true" />
      <div className="container-site relative grid gap-12 pb-20 pt-20 sm:pt-28 lg:pb-28">
        <p className="eyebrow text-midnight-cyan">Studio de développement numérique</p>
        <h1 className="max-w-[13ch] font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.025em]">
          Vos idées méritent des solutions <em className="text-midnight-cyan">à leur hauteur</em>.
        </h1>

        <div className="flex flex-col justify-between gap-8 border-t border-midnight-white/20 pt-8 lg:flex-row lg:items-end">
          <p className="max-w-[48ch] text-lg text-midnight-mist sm:text-xl">
            DevStream Solutions conçoit des sites web, des applications métier, des plateformes SaaS et des intégrations IA.
            Des outils utiles, pensés pour votre activité et développés avec le même soin pour le design que pour le code.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="#contact">
              Démarrer un projet
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
            <Button href="#projets" variant="ghost" className="!border-midnight-white/30 !text-midnight-white hover:!border-midnight-cyan">
              Voir nos projets
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
