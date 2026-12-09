export const SITE_URL = 'https://cafepraha.de';
export const SITE_NAME = 'Café Praha Zittau';
export const OG_IMAGE_URL = `${SITE_URL}/og-cafe-praha-zittau.jpg`;
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Café+Praha+Innere+Weberstraße+3+8+02763+Zittau';

export const GEO_COORDS = {
  latitude: 50.8958,
  longitude: 14.8075,
  region: 'DE-SN',
  placename: 'Zittau',
  position: '50.8958;14.8075',
  icbm: '50.8958, 14.8075',
} as const;

export type AppRoute = '/' | '/jobs' | '/impressum' | '/datenschutz';

export interface RouteMeta {
  path: AppRoute;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: 'website' | 'article';
  keywords: string;
}

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  '/': {
    path: '/',
    title: 'Café Praha Zittau – Tschechische Spezialitäten, Chlebíčky, Backkunst & Eis',
    description:
      'Café Praha in der Zittauer Altstadt (Innere Weberstraße 3 & 8): Prager Kaffeespezialitäten, originale tschechische Chlebíčky, böhmische Torten, Frühstück (9–11 Uhr), Mittagstisch, handgemachtes Eis & Catering.',
    canonical: `${SITE_URL}/`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    keywords:
      'Café Praha, Café Zittau, Kaffeespezialitäten Zittau, Tschechische Köstlichkeiten, Böhmische Spezialitäten, Chlebíčky Zittau, Eis Zittau, Frühstück Zittau, Mittagstisch Zittau, Catering Zittau, Too Good To Go Zittau',
  },
  '/jobs': {
    path: '/jobs',
    title: 'Jobs & Karriere im Café Praha Zittau – Service, Barista & Theke',
    description:
      'Werde Teil unseres Café Praha Teams in Zittau: Service, Barista & Theke täglich 9:00–18:00 Uhr ohne Nacht- oder Spätschichten. Quereinsteiger willkommen – Schnellbewerbung in 60 Sekunden.',
    canonical: `${SITE_URL}/jobs`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    keywords:
      'Jobs Café Praha Zittau, Gastronomie Jobs Zittau, Barista Zittau, Servicekraft Café Zittau, Stellenangebot Zittau ohne Nachtschicht',
  },
  '/impressum': {
    path: '/impressum',
    title: 'Impressum – Café Praha Zittau',
    description:
      'Impressum und gesetzliche Anbieterkennzeichnung des Café Praha in Zittau (Innere Weberstraße 3 & 8, 02763 Zittau), betrieben durch die Fashion Queen Zittau HDK UG.',
    canonical: `${SITE_URL}/impressum`,
    robots: 'index, follow',
    ogType: 'article',
    keywords: 'Impressum Café Praha, Café Praha Zittau Betreiber, Fashion Queen Zittau HDK UG',
  },
  '/datenschutz': {
    path: '/datenschutz',
    title: 'Datenschutzerklärung – Café Praha Zittau',
    description:
      'Datenschutzhinweise zur Website, Online-Tischreservierung und Bewerbung beim Café Praha Zittau gemäß DSGVO.',
    canonical: `${SITE_URL}/datenschutz`,
    robots: 'index, follow',
    ogType: 'article',
    keywords: 'Datenschutz Café Praha Zittau, DSGVO Café Praha',
  },
};

export function normalizeRoute(pathname: string): AppRoute {
  const clean = (pathname || '/').split('?')[0].split('#')[0].toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/jobs') return '/jobs';
  if (clean === '/impressum') return '/impressum';
  if (clean === '/datenschutz') return '/datenschutz';
  return '/';
}
