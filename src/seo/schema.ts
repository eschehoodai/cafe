import { CAFE_INFO, GENUSS_CATEGORIES, JOB_DATA, LEGAL_INFO } from '../data/cafeData';
import { FAQ_ITEMS } from './faqData';
import {
  AppRoute,
  GEO_COORDS,
  MAPS_URL,
  OG_IMAGE_URL,
  ROUTE_META,
  SITE_NAME,
  SITE_URL,
} from './siteConfig';

function buildMenuSchema() {
  const sections = GENUSS_CATEGORIES.map((cat) => ({
    '@type': 'MenuSection',
    name: cat.label,
    description: cat.desc,
    hasMenuItem: cat.features.map((feat) => ({
      '@type': 'MenuItem',
      name: feat,
    })),
  }));

  sections.push(
    {
      '@type': 'MenuSection',
      name: 'Catering & Events',
      description:
        'Individuelles tschechisches Catering für Firmenfeiern, Familienfeste und Events mit frisch belegten Chlebíčky-Platten sowie tschechischen Kuchen und Gebäck.',
      hasMenuItem: [
        {
          '@type': 'MenuItem',
          name: 'Chlebíčky-Platten für Events – Frisch belegte tschechische Schnitten nach Wunsch',
        },
        {
          '@type': 'MenuItem',
          name: 'Böhmisches Kuchen- & Gebäckbuffet – Handgefertigte tschechische Kuchen und Feingebäck',
        },
      ],
    },
    {
      '@type': 'MenuSection',
      name: 'Nachhaltiger Genuss – Too Good To Go',
      description:
        'Vergünstigte Überraschungstüten über die App „Too Good To Go“ mit tagesaktuellen Schnitten, Kuchen und belegten Baguettes.',
      hasMenuItem: [
        {
          '@type': 'MenuItem',
          name: 'Café Praha Überraschungstüte über Too Good To Go (Abholung Innere Weberstraße 3 & 8)',
        },
      ],
    }
  );

  return {
    '@type': 'Menu',
    '@id': `${SITE_URL}/#menu`,
    name: 'Speisekarte & Spezialitäten – Café Praha Zittau',
    url: `${SITE_URL}/#genuss`,
    inLanguage: 'de-DE',
    hasMenuSection: sections,
  };
}

function buildBreadcrumbs(route: AppRoute) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Startseite',
      item: `${SITE_URL}/`,
    },
  ];

  if (route === '/jobs') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Jobs & Karriere',
      item: `${SITE_URL}/jobs`,
    });
  } else if (route === '/impressum') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Impressum',
      item: `${SITE_URL}/impressum`,
    });
  } else if (route === '/datenschutz') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Datenschutz',
      item: `${SITE_URL}/datenschutz`,
    });
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${ROUTE_META[route].canonical}#breadcrumb`,
    itemListElement: items,
  };
}

export function buildRouteJsonLd(route: AppRoute): Record<string, unknown> {
  const meta = ROUTE_META[route];

  const organizationNode = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: CAFE_INFO.name,
    legalName: LEGAL_INFO.company,
    url: `${SITE_URL}/`,
    email: CAFE_INFO.contact.email,
    telephone: CAFE_INFO.contact.phone,
    taxID: LEGAL_INFO.taxId,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Salomonstraße 1',
      postalCode: '02826',
      addressLocality: 'Görlitz',
      addressRegion: 'Sachsen',
      addressCountry: 'DE',
    },
  };

  const cafeNode = {
    '@type': 'CafeOrCoffeeShop',
    '@id': `${SITE_URL}/#cafe`,
    name: SITE_NAME,
    alternateName: 'Café Praha',
    description:
      'Traditionelles böhmisches Kaffeehaus im historischen Stadtkern von Zittau mit Prager Kaffeespezialitäten, original tschechischen Chlebíčky, böhmischer Backkunst & Torten, handgemachtem Eis, Frühstück, Mittagstisch, Catering und Too Good To Go.',
    url: `${SITE_URL}/`,
    image: [
      OG_IMAGE_URL,
      `${SITE_URL}/images/hero-cafe-praha.webp`,
      `${SITE_URL}/images/genuss/chlebicky-baguettes-snackvitrine-theke-cafe-praha.webp`,
      `${SITE_URL}/images/genuss/tschechische-kuchenvitrine-vetrnik-torten-cafe-praha.webp`,
      `${SITE_URL}/images/genuss/rosenblueten-latte-macchiato-kaffeespezialitaet-cafe-praha.webp`,
    ],
    telephone: CAFE_INFO.contact.phone,
    email: CAFE_INFO.contact.email,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Barzahlung, Kartenzahlung',
    servesCuisine: [
      'Tschechisch',
      'Böhmisch',
      'Kaffeehaus',
      'Konditorei',
      'Eisdiele',
      'Frühstück',
      'Catering',
    ],
    acceptsReservations: `${SITE_URL}/#reservierung`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CAFE_INFO.address.street,
      postalCode: CAFE_INFO.address.zip,
      addressLocality: CAFE_INFO.address.city,
      addressRegion: 'Sachsen',
      addressCountry: 'DE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: GEO_COORDS.latitude,
      longitude: GEO_COORDS.longitude,
    },
    hasMap: MAPS_URL,
    areaServed: [
      { '@type': 'City', name: 'Zittau' },
      { '@type': 'Place', name: 'Dreiländereck Deutschland-Tschechien-Polen' },
      { '@type': 'AdministrativeArea', name: 'Landkreis Görlitz' },
      { '@type': 'Place', name: 'Oberlausitz' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    hasMenu: buildMenuSchema(),
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: ROUTE_META['/'].description,
    inLanguage: 'de-DE',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  const webpageNode = {
    '@type': 'WebPage',
    '@id': `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    inLanguage: 'de-DE',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#cafe` },
    breadcrumb: { '@id': `${meta.canonical}#breadcrumb` },
  };

  const graph: Record<string, unknown>[] = [
    organizationNode,
    cafeNode,
    websiteNode,
    webpageNode,
    buildBreadcrumbs(route),
  ];

  if (route === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (route === '/jobs') {
    graph.push({
      '@type': 'JobPosting',
      '@id': `${SITE_URL}/jobs#jobposting`,
      title: JOB_DATA.roleTitle,
      description: `${JOB_DATA.roleScope} Arbeitszeiten: täglich 09:00 – 18:00 Uhr ohne Nacht- oder Spätschichten. Freier Kaffeegenuss während der Schicht & Mitarbeiterrabatt. Quereinsteiger willkommen.`,
      datePosted: '2026-10-01',
      validThrough: '2027-12-31T23:59:59+01:00',
      employmentType: ['FULL_TIME', 'PART_TIME', 'TEMPORARY'],
      workHours: 'Täglich 09:00 – 18:00 Uhr (keine Nacht- oder Spätschichten)',
      directApply: true,
      hiringOrganization: {
        '@id': `${SITE_URL}/#organization`,
      },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          streetAddress: CAFE_INFO.address.street,
          postalCode: CAFE_INFO.address.zip,
          addressLocality: CAFE_INFO.address.city,
          addressRegion: 'Sachsen',
          addressCountry: 'DE',
        },
      },
      applicantLocationRequirements: {
        '@type': 'Country',
        name: 'Deutschland',
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function renderHeadTags(route: AppRoute): string {
  const meta = ROUTE_META[route];
  const jsonLd = JSON.stringify(buildRouteJsonLd(route)).replace(/</g, '\\u003c');

  return [
    `<title>${escapeHtmlText(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(meta.keywords)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(meta.canonical)}" />`,
    `<meta name="geo.region" content="${GEO_COORDS.region}" />`,
    `<meta name="geo.placename" content="${GEO_COORDS.placename}" />`,
    `<meta name="geo.position" content="${GEO_COORDS.position}" />`,
    `<meta name="ICBM" content="${GEO_COORDS.icbm}" />`,
    `<meta property="og:locale" content="de_DE" />`,
    `<meta property="og:type" content="${meta.ogType}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SITE_NAME)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(meta.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(OG_IMAGE_URL)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Café Praha Zittau – Tschechische Spezialitäten, Backkunst &amp; Kaffeehauskultur" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(OG_IMAGE_URL)}" />`,
    `<script id="structured-data-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}
