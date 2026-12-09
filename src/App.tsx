import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { GenussLounge } from './components/GenussLounge';
import { ExtraServicesSection } from './components/ExtraServicesSection';
import { ReservationSection } from './components/ReservationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { BackgroundMusic } from './components/BackgroundMusic';
import { JobsPage } from './components/JobsPage';
import { LegalPage } from './components/LegalPage';
import { LegalModal, LegalTab } from './components/LegalModal';
import { AppRoute, normalizeRoute, ROUTE_META } from './seo/siteConfig';
import { buildRouteJsonLd } from './seo/schema';

export interface AppProps {
  initialPath?: string;
}

function getInitialRoute(initialPath?: string): AppRoute {
  if (initialPath) {
    return normalizeRoute(initialPath);
  }
  if (typeof window !== 'undefined') {
    if (window.location.hash === '#jobs') {
      return '/jobs';
    }
    return normalizeRoute(window.location.pathname);
  }
  return '/';
}

export const App: React.FC<AppProps> = ({ initialPath }) => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => getInitialRoute(initialPath));
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab>('datenschutz');

  // Legacy #jobs Hash auf echte URL /jobs heben + Browser-Back/Forward (popstate) synchronisieren
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.location.hash === '#jobs' && normalizeRoute(window.location.pathname) !== '/jobs') {
      window.history.replaceState({}, '', '/jobs');
      setCurrentRoute('/jobs');
    }

    const handlePopState = () => {
      const nextRoute = normalizeRoute(window.location.pathname);
      setCurrentRoute(nextRoute);
      if (nextRoute === '/' && window.location.hash && window.location.hash !== '#cafe') {
        setTimeout(() => {
          const el = document.querySelector(window.location.hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    const handleHashChange = () => {
      if (window.location.hash === '#jobs') {
        window.history.replaceState({}, '', '/jobs');
        setCurrentRoute('/jobs');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Client-seitiges Head-Sync bei SPA-Navigation
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = ROUTE_META[currentRoute];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);

    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', meta.title);

    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', meta.description);

    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) ogUrlEl.setAttribute('content', meta.canonical);

    const jsonLdEl = document.getElementById('structured-data-jsonld');
    if (jsonLdEl) {
      jsonLdEl.textContent = JSON.stringify(buildRouteJsonLd(currentRoute));
    }
  }, [currentRoute]);

  const handleNavigate = (route: AppRoute, anchor?: string) => {
    setCurrentRoute(route);
    if (typeof window === 'undefined') return;

    const targetUrl = route === '/' && anchor && anchor !== '#cafe' ? `/${anchor}` : route;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }

    if (route === '/' && anchor && anchor !== '#cafe') {
      setTimeout(() => {
        const el = document.querySelector(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenLegal = (tab: LegalTab) => {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  };

  return (
    <div className="app-root">
      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main>
        {currentRoute === '/jobs' ? (
          <JobsPage
            onBack={() => handleNavigate('/', '#cafe')}
            onOpenLegal={handleOpenLegal}
          />
        ) : currentRoute === '/impressum' ? (
          <LegalPage tab="impressum" onNavigate={handleNavigate} />
        ) : currentRoute === '/datenschutz' ? (
          <LegalPage tab="datenschutz" onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero />
            <GenussLounge />
            <ExtraServicesSection />
            <ReservationSection />
            <FaqSection />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <LegalModal
        isOpen={legalModalOpen}
        activeTab={legalModalTab}
        onClose={() => setLegalModalOpen(false)}
        onSelectTab={(tab) => setLegalModalTab(tab)}
      />

      <BackgroundMusic />
    </div>
  );
};

export default App;
