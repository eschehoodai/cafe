import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { normalizeRoute, type AppRoute } from './seo/siteConfig';
import { renderHeadTags } from './seo/schema';

export function render(url: string): { html: string; head: string; route: AppRoute } {
  const route = normalizeRoute(url);
  const html = renderToString(
    <React.StrictMode>
      <App initialPath={route} />
    </React.StrictMode>
  );
  const head = renderHeadTags(route);
  return { html, head, route };
}
