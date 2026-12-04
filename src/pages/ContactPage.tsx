import { Contact } from '../components/Contact';

export function ContactPage() {
  return (
    <main id="contenu" tabIndex={-1}>
      <section className="container-site grid gap-5 pb-4 pt-16 sm:pt-24">
        <p className="eyebrow">Contact</p>
        <h1 className="max-w-[13ch] font-serif text-[clamp(3rem,7vw,5.5rem)] leading-[0.96] tracking-tight">
          Parlons de <em className="text-plum">votre projet</em>.
        </h1>
        <p className="max-w-[55ch] text-lg text-muted">Expliquez-nous ce que vous souhaitez construire. Nous reviendrons vers vous pour organiser un premier échange.</p>
      </section>
      <Contact />
    </main>
  );
}
