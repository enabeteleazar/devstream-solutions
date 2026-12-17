import { useEffect } from 'react';
import type { ReactElement } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { company } from './content';
import { Home } from './pages/Home';
import { Legal } from './pages/Legal';
import { Services } from './pages/Services';
import { Projects } from './pages/Projects';
import { Products } from './pages/Products';
import { About } from './pages/About';
import { ContactPage } from './pages/ContactPage';
import { Privacy } from './pages/Privacy';
import { ServiceDetail } from './pages/ServiceDetail';
import { NotFound } from './pages/NotFound';

const routes: Record<string, () => ReactElement> = {
  '': Home,
  '/services': Services,
  '/services/site-web': ServiceDetail,
  '/services/application-web': ServiceDetail,
  '/services/plateforme-saas': ServiceDetail,
  '/services/integration-ia': ServiceDetail,
  '/realisations': Projects,
  '/produits': Products,
  '/a-propos': About,
  '/contact': ContactPage,
  '/mentions-legales': Legal,
  '/confidentialite': Privacy,
};

// Met à jour la balise canonique et indique aux moteurs de ne pas indexer les pages introuvables.
function usePageMeta(path: string, found: boolean) {
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = `${company.url}${path || '/'}`;

    const titles: Record<string, string> = {
      '/': 'Sites web, SaaS et applications sur mesure',
      '/services': 'Création de sites web, applications et intégration IA',
      '/services/site-web': 'Création de site web professionnel',
      '/services/application-web': 'Développement d’application web',
      '/services/plateforme-saas': 'Création de plateforme SaaS',
      '/services/integration-ia': 'Intégration IA et automatisation',
      '/realisations': 'Réalisations web et applications',
      '/produits': 'StackMonsters et NÉRONOS',
      '/a-propos': 'À propos du studio',
      '/contact': 'Parlons de votre projet',
      '/mentions-legales': 'Mentions légales',
      '/confidentialite': 'Politique de confidentialité',
    };
    document.title = (titles[path || '/'] ?? 'Page') + ' | ' + company.name;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = path === '/produits'
      ? 'Découvrez StackMonsters et NÉRONOS, les produits et projets technologiques développés par DevStream Solutions.'
      : 'DevStream Solutions conçoit des sites web, applications métier, plateformes SaaS et intégrations IA sur mesure.';
    if (!found) {
      document.title = `Page introuvable | ${company.name}`;
      const robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      document.head.appendChild(robots);
      return () => robots.remove();
    }
  }, [path, found]);
}

export function App() {
  const path = window.location.pathname.replace(/\\/+$/, '');
  const Page = routes[path] ?? NotFound;
  usePageMeta(path, Page !== NotFound);

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-plum focus:px-4 focus:py-2 focus:font-semibold focus:text-paper"
        href="#contenu"
      >
        Aller au contenu
      </a>
      <Header />
      <Page />
      <Footer />
    </>
  );
}
