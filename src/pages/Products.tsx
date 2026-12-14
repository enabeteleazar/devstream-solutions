import { ArrowUpRight, FlaskConical, Layers3 } from 'lucide-react';

export function Products() {
  return (
    <main id="contenu" tabIndex={-1}>
      <section className="container-site grid gap-8 pb-14 pt-16 sm:pt-24">
        <p className="eyebrow">Produits & innovation</p>
        <h1 className="max-w-[14ch] font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.96] tracking-tight">Nous construisons aussi <em className="text-plum">nos propres outils</em>.</h1>
        <p className="max-w-[58ch] border-t border-line pt-7 text-lg text-muted">En parallèle des projets clients, DevStream Solutions développe des produits et explore de nouvelles architectures logicielles.</p>
      </section>
      <section className="container-site grid gap-6 pb-20 lg:grid-cols-2 lg:pb-28">
        <article className="flex flex-col gap-8 rounded-3xl bg-plum-soft p-7 sm:p-10">
          <div className="flex items-center justify-between"><span className="eyebrow">Produit propriétaire</span><Layers3 className="size-7 text-plum" /></div>
          <div className="grid gap-4"><h2 className="font-serif text-4xl sm:text-5xl">StackMonsters</h2><p className="max-w-[52ch] text-muted">Une application dédiée aux collectionneurs de canettes, conçue pour organiser, enrichir et suivre une collection personnelle.</p></div>
          <ul className="grid gap-2 border-t border-plum/15 pt-5 text-[15px]"><li>• Gestion d’une collection personnelle</li><li>• Identification et ajout de canettes</li><li>• Expérience pensée pour les passionnés</li></ul>
          <a className="inline-flex items-center gap-2 self-start font-medium text-plum hover:underline" href="https://stackmonsters.fr" target="_blank" rel="noreferrer">Découvrir StackMonsters <ArrowUpRight size={16} /></a>
        </article>
        <article className="flex flex-col gap-8 rounded-3xl border border-line p-7 sm:p-10">
          <div className="flex items-center justify-between"><span className="eyebrow">Recherche & développement</span><FlaskConical className="size-7 text-plum" /></div>
          <div className="grid gap-4"><div className="flex flex-wrap items-center gap-3"><h2 className="font-serif text-4xl sm:text-5xl">NÉRONOS</h2><span className="rounded-full border border-plum/20 px-3 py-1 text-xs font-medium text-plum">En développement</span></div><p className="max-w-[52ch] text-muted">Un socle logiciel modulaire consacré à l’orchestration d’agents IA, à la supervision et à la coordination de services.</p></div>
          <ul className="grid gap-3 border-t border-line pt-5 text-[15px]"><li><strong>NÉRON Core</strong> — moteur central et point de coordination.</li><li><strong>NeronWeb</strong> — interface d’interaction.</li><li><strong>NeronDashboard</strong> — supervision et pilotage.</li></ul>
          <p className="mt-auto text-sm text-muted">NÉRONOS est un projet technologique interne en cours de développement. Il n’est pas présenté comme une solution commerciale disponible à ce jour.</p>
        </article>
      </section>
    </main>
  );
}
