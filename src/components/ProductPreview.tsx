import { ArrowRight, FlaskConical, Layers3 } from 'lucide-react';

export function ProductPreview() {
  return (
    <section className="bg-midnight py-16 text-midnight-white lg:py-24" aria-labelledby="produits-accueil">
      <div className="container-site grid gap-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="grid gap-3">
            <p className="eyebrow text-midnight-cyan">Au-delà des projets clients</p>
            <h2 id="produits-accueil" className="max-w-[15ch] font-serif text-4xl sm:text-5xl">Nous faisons grandir <em className="text-midnight-cyan">nos propres idées</em>.</h2>
          </div>
          <a className="inline-flex items-center gap-2 font-semibold text-midnight-cyan hover:underline" href="/produits">Voir nos produits <ArrowRight size={17} /></a>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="grid gap-5 rounded-3xl bg-midnight-steel p-7 sm:p-9">
            <Layers3 className="size-7 text-midnight-cyan" />
            <div className="grid gap-2"><h3 className="font-serif text-3xl">StackMonsters</h3><p className="text-midnight-mist">Une application de gestion et de découverte dédiée aux collectionneurs de canettes.</p></div>
            <a href="https://stackmonsters.fr" target="_blank" rel="noreferrer" className="text-sm font-semibold text-midnight-cyan underline underline-offset-4">Découvrir le produit</a>
          </article>
          <article className="grid gap-5 rounded-3xl border border-midnight-white/20 bg-midnight-steel/60 p-7 sm:p-9">
            <FlaskConical className="size-7 text-midnight-cyan" />
            <div className="grid gap-2">
              <div className="flex flex-wrap items-center gap-2"><h3 className="font-serif text-3xl">NÉRONOS</h3><span className="rounded-full border border-midnight-cyan/40 px-2.5 py-1 text-xs text-midnight-cyan">En développement</span></div>
              <p className="text-midnight-mist">Un socle modulaire de coordination et de supervision d’agents IA, développé en interne.</p>
            </div>
            <a href="/produits" className="text-sm font-semibold text-midnight-cyan underline underline-offset-4">Comprendre le projet</a>
          </article>
        </div>
      </div>
    </section>
  );
}
