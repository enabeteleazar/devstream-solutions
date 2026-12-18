import { ArrowUpRight } from 'lucide-react';
import { projects } from '../content';

export function Projects() {
  return (
    <main id="contenu" tabIndex={-1}>
      <section className="container-site grid gap-8 pb-14 pt-16 sm:pt-24">
        <p className="eyebrow">Réalisations</p>
        <h1 className="max-w-[14ch] font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.96] tracking-tight">Des idées transformées en <em className="text-plum">outils concrets</em>.</h1>
        <p className="max-w-[58ch] border-t border-line pt-7 text-lg text-muted">Une sélection de projets web, d’applications et d’outils numériques. Les descriptions présentent le périmètre réalisé, sans inventer de résultats chiffrés.</p>
      </section>
      <section className="container-site pb-20 lg:pb-28">
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.name} className="flex min-h-[330px] flex-col justify-between gap-8 rounded-3xl border border-line p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4"><p className="eyebrow">{project.kind} · {project.client}</p><span className="font-serif text-3xl italic text-plum">0{index + 1}</span></div>
              <div className="grid gap-4"><h2 className="font-serif text-3xl sm:text-4xl">{project.name}</h2><p className="max-w-[58ch] text-muted">{project.summary}</p><ul className="flex flex-wrap gap-2">{project.highlights.map((item) => <li key={item} className="rounded-full bg-plum-soft px-3 py-1 text-sm text-plum">{item}</li>)}</ul></div>
              {project.url && <a className="inline-flex items-center gap-2 self-start font-medium text-plum hover:underline" href={project.url} target="_blank" rel="noreferrer">Visiter le projet <ArrowUpRight size={16} /></a>}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
