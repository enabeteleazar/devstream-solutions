import { useEffect, type ReactElement } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import seoMetadata from '../seo-pages.json';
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

function setMetaContent(selector: string, value: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) element.content = value;
}

// Maintient les métadonnées lors du chargement d’une route ou d’une navigation.
function usePageMeta(path: string, found: boolean) {
  useEffect(() => {
    const route = path || '/';
    const seo = seoMetadata.pages[route as keyof typeof seoMetadata.pages] ?? seoMetadata.pages['/'];
    const title = found ? `${seo.title} | ${seoMetadata.site.name}` : `Page introuvable | ${seoMetadata.site.name}`;
    const description = found
      ? seo.description
      : 'La page demandée est introuvable sur le site DevStream Solutions.';

    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const pageUrl = `${seoMetadata.site.url}${route === '/' ? '/' : route}`;
    if (found && canonical) {
      canonical.href = pageUrl;
      setMetaContent('meta[property="og:url"]', pageUrl);
    } else {
      canonical?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
    }

    if (!found) {
      const existingRobots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      const robots = existingRobots ?? document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex, nofollow';
      if (!existingRobots) document.head.appendChild(robots);
      return () => {
        if (!existingRobots) robots.remove();
      };
    }
  }, [path, found]);
}

export function App() {
  const path = window.location.pathname.replace(/\/+$/, '');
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
