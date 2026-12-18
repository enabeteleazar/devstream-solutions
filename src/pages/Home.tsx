import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, Check, ChevronRight,
  Cloud, Code2, Database, Globe2, Layers3, LockKeyhole,
  MonitorSmartphone, Network, Sparkles, Workflow,
} from 'lucide-react';
import { useState } from 'react';
import { faq, projects, services } from '../content';
import { Contact } from '../components/Contact';
import './Home.css';

const serviceIcons = [Globe2, Layers3, Workflow, Bot];
const serviceNumbers = ['01', '02', '03', '04'];
const capabilities = [
  { icon: Code2, title: 'Développement', detail: 'React · TypeScript · API' },
  { icon: Cloud, title: 'Infrastructure', detail: 'Docker · CI/CD · Cloud' },
  { icon: Database, title: 'Données', detail: 'PostgreSQL · Sécurité' },
  { icon: Bot, title: 'Intelligence artificielle', detail: 'Agents · Automatisation' },
];
const workflow = [
  { number: '01', title: 'Comprendre', text: 'On clarifie votre besoin, vos utilisateurs et les contraintes du terrain.' },
  { number: '02', title: 'Concevoir', text: 'On dessine une solution utile, évolutive et adaptée à votre activité.' },
  { number: '03', title: 'Construire', text: 'On développe par étapes, avec des démonstrations et vos retours.' },
  { number: '04', title: 'Faire évoluer', text: 'On déploie, on sécurise et on reste présent après la mise en ligne.' },
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="ds-section-label"><span>{number}</span><span>{children}</span><i /></div>;
}

function HeroVisual() {
  const orbitServices = [
    { icon: Code2, label: 'Développement', detail: 'Web · Applications', className: 'ds-core-card ds-core-card-dev' },
    { icon: Bot, label: 'IA & automatisation', detail: 'Agents · Workflows', className: 'ds-core-card ds-core-card-ai' },
    { icon: Cloud, label: 'Infrastructure', detail: 'Cloud · DevOps', className: 'ds-core-card ds-core-card-infra' },
    { icon: LockKeyhole, label: 'Sécurité', detail: 'Protection · Fiabilité', className: 'ds-core-card ds-core-card-security' },
    { icon: Layers3, label: 'Produits & SaaS', detail: 'Conception · Évolution', className: 'ds-core-card ds-core-card-saas' },
  ];

  return (
    <div className="ds-hero-visual ds-core-visual" aria-label="Noyau technologique DevStream relié à ses cinq expertises">
      <div className="ds-core-aura" />
      <div className="ds-core-orbit ds-core-orbit-a" />
      <div className="ds-core-orbit ds-core-orbit-b" />
      <div className="ds-core-platform"><i /><i /><i /></div>
      <div className="ds-core-cube-wrap">
        <div className="ds-core-cube">
          <span className="ds-cube-face ds-cube-front">DS</span>
          <span className="ds-cube-face ds-cube-back" />
          <span className="ds-cube-face ds-cube-right" />
          <span className="ds-cube-face ds-cube-left" />
          <span className="ds-cube-face ds-cube-top" />
          <span className="ds-cube-face ds-cube-bottom" />
        </div>
      </div>
      {orbitServices.map(({ icon: Icon, label, detail, className }) => (
        <div className={className} key={label}>
          <Icon size={19} strokeWidth={1.6} />
          <div><b>{label}</b><small>{detail}</small></div>
        </div>
      ))}
      <div className="ds-core-caption"><span className="ds-pulse" /> DEVSTREAM DIGITAL CORE <b>BUILT FOR WHAT’S NEXT</b></div>
      <div className="ds-visual-cross ds-cross-a">+</div><div className="ds-visual-cross ds-cross-b">+</div>
    </div>
  );
}
function ArchitectureCard() {
  return (
    <div className="ds-architecture">
      <div className="ds-architecture-head"><span>LIVE SYSTEM OVERVIEW</span><span className="ds-live"><i /> DEMO ENVIRONMENT</span></div>
      <div className="ds-architecture-body">
        <div className="ds-arch-node ds-arch-client"><MonitorSmartphone /><b>Interface</b><small>Web · Mobile</small></div>
        <div className="ds-arch-line"><i /></div>
        <div className="ds-arch-node ds-arch-core"><Network /><b>Application core</b><small>API · Services</small></div>
        <div className="ds-arch-branches"><i /><i /><i /></div>
        <div className="ds-arch-bottom">
          <div className="ds-arch-node"><Database /><b>Data</b><small>PostgreSQL</small></div>
          <div className="ds-arch-node"><Bot /><b>AI agents</b><small>Tools · Workflows</small></div>
          <div className="ds-arch-node"><LockKeyhole /><b>Security</b><small>Access · Backup</small></div>
        </div>
      </div>
      <div className="ds-architecture-foot"><span>Modular by design</span><span>↗ Scalable foundations</span></div>
    </div>
  );
}

export function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main id="contenu" className="home-design" tabIndex={-1}>
      <section className="ds-hero" id="accueil">
        <div className="ds-grid-bg" />
        <div className="ds-glow ds-glow-one" /><div className="ds-glow ds-glow-two" />
        <div className="ds-container ds-hero-layout">
          <div className="ds-hero-copy">
            <div className="ds-kicker"><span className="ds-kicker-dot" /> STUDIO D’INGÉNIERIE NUMÉRIQUE <span className="ds-kicker-line" /></div>
            <h1>Le numérique<br />pensé <em>pour aller</em><br /><span>plus loin.</span></h1>
            <p className="ds-hero-lead">Nous concevons des produits digitaux, des applications et des infrastructures qui transforment les idées ambitieuses en outils concrets.</p>
            <div className="ds-hero-actions">
              <a className="ds-button ds-button-primary" href="#contact">Parlons de votre projet <ArrowUpRight size={17} /></a>
              <a className="ds-text-link" href="#realisations">Explorer nos projets <ArrowDown size={16} /></a>
            </div>
            <div className="ds-hero-proof"><span className="ds-proof-mark"><Check size={14} /></span> Un interlocuteur unique <i /> De la conception au déploiement</div>
          </div>
          <HeroVisual />
          <div className="ds-hero-index"><span>01 / 07</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>

      <section className="ds-trust-strip" aria-label="Domaines d'expertise">
        <div className="ds-container ds-trust-inner"><span>ENGINEERING THE DIGITAL FUTURE</span>{['WEB & SAAS', 'AUTOMATION', 'AI SYSTEMS', 'CLOUD & DEVOPS'].map((item) => <b key={item}>{item}</b>)}</div>
      </section>

      <section className="ds-section ds-services" id="expertises">
        <div className="ds-container">
          <SectionLabel number="01">NOS EXPERTISES</SectionLabel>
          <div className="ds-section-heading"><h2>De l’idée au produit.<br /><em>Sans compromis.</em></h2><p>Une approche transversale pour créer des solutions cohérentes : une expérience soignée en façade, une ingénierie solide en profondeur.</p></div>
          <div className="ds-service-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Code2;
              return <article className="ds-service-card" key={service.id}>
                <div className="ds-card-top"><span>{serviceNumbers[index] ?? '0' + (index + 1)}</span><Icon size={22} strokeWidth={1.5} /></div>
                <p className="ds-card-kicker">{service.kicker}</p><h3>{service.title}</h3><p className="ds-card-text">{service.text}</p>
                <ul>{service.deliverables.slice(0, 3).map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
                <a href="/services" className="ds-card-link">Découvrir <ArrowUpRight size={16} /></a>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="ds-section ds-work" id="realisations">
        <div className="ds-container">
          <SectionLabel number="02">SÉLECTION DE PROJETS</SectionLabel>
          <div className="ds-section-heading"><h2>Du concret.<br /><em>Du fonctionnel.</em></h2><p>Des projets conçus pour répondre à de vrais usages, avec une attention portée à chaque détail technique et à chaque interaction.</p></div>
          <article className="ds-feature-project">
            <div className="ds-project-art">
              <div className="ds-project-window"><div className="ds-window-bar"><i /><i /><i /><span>stackmonsters.fr</span></div><div className="ds-monster-mark">SM<span>®</span></div><div className="ds-project-ui"><b>YOUR COLLECTION.</b><b className="ds-project-ui-accent">YOUR UNIVERSE.</b><div className="ds-can-row"><span>V</span><span>R</span><span>M</span><span>X</span></div><small>COLLECT · TRACK · SHARE</small></div></div>
              <span className="ds-project-orbit" />
            </div>
            <div className="ds-project-info"><div className="ds-project-meta"><span>PRODUIT NUMÉRIQUE</span><span>01 — 04</span></div><h3>StackMonsters</h3><p>Une plateforme communautaire dédiée aux collectionneurs : collection personnelle, scan, wiki et partage entre passionnés.</p><div className="ds-tags"><span>PWA</span><span>React</span><span>FastAPI</span><span>PostgreSQL</span></div><a href="https://stackmonsters.fr" target="_blank" rel="noreferrer" className="ds-button ds-button-outline">Voir le projet <ArrowUpRight size={16} /></a></div>
          </article>
          <div className="ds-project-list">
            {projects.filter((project) => project.name !== 'StackMonsters').slice(0, 3).map((project, index) => <article key={project.name} className="ds-project-row"><span className="ds-project-number">0{index + 2}</span><div><small>{project.kind} · {project.client}</small><h3>{project.name}</h3></div><p>{project.summary}</p><ArrowUpRight className="ds-project-arrow" size={20} /></article>)}
          </div>
          <a className="ds-all-projects" href="/realisations">Toutes les réalisations <ArrowRight size={17} /></a>
        </div>
      </section>

      <section className="ds-section ds-engineering" id="ingenierie">
        <div className="ds-container">
          <SectionLabel number="03">SOUS LE CAPOT</SectionLabel>
          <div className="ds-section-heading"><h2>La beauté du produit.<br /><em>La force du système.</em></h2><p>Une interface n’est que la partie visible. Nous accordons la même exigence à l’architecture, à la sécurité, aux données et à l’exploitation.</p></div>
          <ArchitectureCard />
          <div className="ds-capabilities">{capabilities.map(({ icon: Icon, title, detail }) => <div className="ds-capability" key={title}><Icon size={20} /><div><b>{title}</b><small>{detail}</small></div><ChevronRight size={16} /></div>)}</div>
        </div>
      </section>

      <section className="ds-section ds-method" id="methode">
        <div className="ds-container">
          <SectionLabel number="04">NOTRE MÉTHODE</SectionLabel>
          <div className="ds-section-heading"><h2>Un cap clair.<br /><em>À chaque étape.</em></h2><p>Vous savez où nous allons, pourquoi nous le faisons et ce qui sera livré. Pas de boîte noire, pas de mauvaise surprise.</p></div>
          <div className="ds-method-grid">{workflow.map((step) => <article className="ds-method-step" key={step.number}><span>{step.number}</span><div className="ds-method-line" /><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
          <div className="ds-commitment"><Sparkles size={20} /><p><b>Le code et les accès vous appartiennent.</b> Nous construisons des solutions documentées, maintenables et pensées pour vous laisser libre.</p></div>
        </div>
      </section>

      <section className="ds-section ds-ai" id="ia">
        <div className="ds-container ds-ai-layout">
          <div><SectionLabel number="05">INTELLIGENCE ARTIFICIELLE</SectionLabel><h2>Des agents utiles.<br /><em>Pas de magie noire.</em></h2><p>Nous intégrons l’IA là où elle apporte une vraie valeur : automatiser une tâche, assister une équipe, connecter des outils ou accélérer un processus — avec des limites et un contrôle humain clairement définis.</p><a className="ds-button ds-button-primary" href="/services/integration-ia">Explorer l’intégration IA <ArrowUpRight size={16} /></a></div>
          <div className="ds-agent-demo"><div className="ds-agent-head"><span className="ds-agent-avatar"><Bot size={19} /></span><div><b>Assistant DevStream</b><small><i /> Démonstration d’interface · Simulation</small></div><span className="ds-agent-menu">•••</span></div><div className="ds-agent-chat"><div className="ds-chat-date">WORKFLOW EXAMPLE / 001</div><div className="ds-chat-user">Prépare un résumé des demandes clients de la semaine.</div><div className="ds-agent-state"><span className="ds-agent-pulse" /> Analyse de la demande</div><div className="ds-agent-tool"><Workflow size={16} /><div><b>Outil : analyse des demandes</b><small>Regroupement par sujet et priorité</small></div><Check size={15} /></div><div className="ds-agent-state ds-agent-done"><Check size={14} /> Résultat préparé</div><div className="ds-chat-result"><b>Synthèse prête</b><p>3 thèmes identifiés · 2 priorités · 1 proposition d’action</p><span>Exemple fictif — aucune donnée client réelle</span></div></div><div className="ds-agent-foot"><span>AGENT WORKFLOW</span><span>HUMAN-IN-THE-LOOP <LockKeyhole size={12} /></span></div></div>
        </div>
      </section>

      <section className="ds-section ds-faq">
        <div className="ds-container"><SectionLabel number="06">QUESTIONS FRÉQUENTES</SectionLabel><div className="ds-section-heading"><h2>Avant de<br /><em>se lancer.</em></h2><p>Quelques réponses pour vous aider à vous projeter. Et si votre question n’est pas ici, parlons-en.</p></div>
          <div className="ds-faq-list">{faq.slice(0, 4).map((item, index) => <article className={activeFaq === index ? 'ds-faq-item is-open' : 'ds-faq-item'} key={item.q}><button type="button" aria-expanded={activeFaq === index} onClick={() => setActiveFaq(activeFaq === index ? null : index)}><span>{item.q}</span><i>{activeFaq === index ? '−' : '+'}</i></button>{activeFaq === index && <p>{item.a}</p>}</article>)}</div>
        </div>
      </section>

      <section className="ds-contact-intro"><div className="ds-container ds-contact-banner"><div><SectionLabel number="07">ET MAINTENANT ?</SectionLabel><h2>Une idée à concrétiser ?<br /><em>Construisons-la ensemble.</em></h2><p>Un premier échange, sans engagement, pour comprendre votre projet et identifier la meilleure suite.</p></div><a className="ds-button ds-button-primary" href="#contact">Démarrer la conversation <ArrowUpRight size={17} /></a><div className="ds-contact-glow" /></div></section>
      <div className="ds-contact-form"><Contact /></div>
      <div className="ds-bottom-note"><span>DEVSTREAM SOLUTIONS</span><span>DESIGNED TO BUILD WHAT’S NEXT.</span><span>FRANCE · REMOTE</span></div>
    </main>
  );
}
