// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { SELF_CANONICAL_CITIES } from './src/data/canonicalCities.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://marilynmapabusiness.com',
  // Artículos duplicados que ahora apuntan al artículo principal de cada tema
  redirects: {
    '/blog/guia-itin-new-jersey': '/blog/itin-new-jersey-guia-solicitud-renovacion/',
    '/en/blog/guia-itin-new-jersey': '/en/blog/itin-new-jersey-guia-solicitud-renovacion/',
    '/blog/permiso-de-trabajo-i765-guia-completa': '/blog/permiso-de-trabajo-ead-usa/',
    '/en/blog/permiso-de-trabajo-i765-guia-completa': '/en/blog/permiso-de-trabajo-ead-usa/'
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const indexableLandingPages = new Set([
          'https://marilynmapabusiness.com/lp/marketing-construccion/'
        ]);
        // Exclude redirect pages and non-canonical duplicate aliases
        const excluded = [
          'https://marilynmapabusiness.com/politica-de-privacidad/',
          'https://marilynmapabusiness.com/terminos-y-condiciones/',
          'https://marilynmapabusiness.com/en/privacy-policy/',
          'https://marilynmapabusiness.com/en/terms-and-conditions/',
          'https://marilynmapabusiness.com/en/sms-opt-in/',
          'https://marilynmapabusiness.com/citas/',
          'https://marilynmapabusiness.com/en/citas/',
          'https://marilynmapabusiness.com/estatus-juvenil-new-jersey/',
          'https://marilynmapabusiness.com/en/estatus-juvenil-new-jersey/',
          'https://marilynmapabusiness.com/sobre-mapa-business-and-financial-services/',
          'https://marilynmapabusiness.com/es/sobre-mapa-business-and-financial-services/',
          'https://marilynmapabusiness.com/en/about/',
          'https://marilynmapabusiness.com/en/about-mapa-business-and-financial-services/'
        ];
        // Páginas ciudad×servicio sin contenido propio: su canonical es la página del servicio
        const cityService = page.match(/^https:\/\/marilynmapabusiness\.com\/(?:en\/)?service-areas\/([^/]+)\/[^/]+\/$/);
        const isConsolidatedCityPage = !!cityService && !SELF_CANONICAL_CITIES.includes(cityService[1]);
        const isExcludedLandingPage = page.includes('/lp/') && !indexableLandingPages.has(page);
        return !isConsolidatedCityPage && !page.endsWith('/404/') && !page.endsWith('/404.html') && !isExcludedLandingPage && !excluded.includes(page);
      }
    })
  ],
  devToolbar: {
    enabled: false
  }
});
