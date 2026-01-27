// SEO helper functions for JSON-LD structured data
import type { PageData } from './content';

const SITE_NAME = 'Oraciones para momentos difíciles';
const SITE_DESCRIPTION = 'Oraciones y reflexiones para cuando atraviesas pruebas, cansancio o crisis; para sostener la fe, recuperar fuerzas y encontrar paz en medio de la tormenta.';

export function getBaseUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://REPLACE_AFTER_VERCEL.vercel.app';
}

// WebSite schema for homepage
export function generateWebSiteSchema() {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: baseUrl,
    inLanguage: 'es',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// Organization schema
export function generateOrganizationSchema() {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: baseUrl,
    description: SITE_DESCRIPTION,
    sameAs: ['https://www.jesuscontigo.org/'],
  };
}

// BreadcrumbList schema for article pages
export function generateBreadcrumbSchema(page: PageData) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: page.category.charAt(0).toUpperCase() + page.category.slice(1),
        item: `${baseUrl}/?category=${page.category}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: page.title,
        item: `${baseUrl}/${page.slug}`,
      },
    ],
  };
}

// Article schema for prayer pages
export function generateArticleSchema(page: PageData) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.title,
    description: page.metaDescription,
    keywords: page.keywords.join(', '),
    datePublished: page.publishedAt,
    dateModified: page.updatedAt,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: baseUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/${page.slug}`,
    },
    inLanguage: 'es',
    isAccessibleForFree: true,
    articleSection: page.category,
  };
}

// Combined schema for homepage
export function generateHomePageSchemas() {
  return [generateWebSiteSchema(), generateOrganizationSchema()];
}

// Combined schema for article pages
export function generateArticlePageSchemas(page: PageData) {
  // Don't add structured data for legal pages
  if (page.category === 'legal') {
    return [];
  }
  return [generateArticleSchema(page), generateBreadcrumbSchema(page)];
}
