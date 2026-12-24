import type { Dict } from '../i18n/en';
import type { AppPage } from './routing';

/** The site's one public host: heymizan.ai redirects here, so every canonical URL uses it. */
export const SITE_URL = 'https://www.heymizan.ai';
export const SITE_NAME = 'Mizan AI';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const TWITTER_HANDLE = '@heymizan';

export type PageSeo = {
  title: string;
  description: string;
  /** English path, without a language prefix. */
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
};

export const CASE_STUDY_NAMES = {
  barometre: 'Barometre',
  'coastal-kitchen': 'Coastal Kitchen',
  'ima-restaurant': 'Ima Restaurant',
} as const;
export type CaseStudyId = keyof typeof CASE_STUDY_NAMES;

/** Title and description of a page, in the language of the texts passed in. */
export function seoFor(t: Dict, page: AppPage, subpath = ''): PageSeo {
  if (page === 'case-studies' && subpath in CASE_STUDY_NAMES) {
    return { ...t.seo.story(CASE_STUDY_NAMES[subpath as CaseStudyId]), path: `/case-studies/${subpath}`, type: 'article' };
  }
  return { ...t.seo[page], path: page === 'home' ? '/' : `/${page}`, noindex: page === 'blog' };
}

export function absoluteUrl(path: string) {
  if (path.startsWith('http')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    alternateName: ['heymizan', 'Mizan AI (heymizan.ai)'],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    description:
      'Mizan AI builds an AI operations platform for restaurants and hospitality teams, run through WhatsApp.',
    email: 'sales@heymizan.ai',
    telephone: '+212784476751',
    foundingDate: '2024',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Marrakech',
      addressCountry: 'MA',
    },
    sameAs: [
      'https://www.linkedin.com/company/heymizan-ai/',
      'https://x.com/heymizan',
      'https://www.facebook.com/people/Mizan-AI/61584792668416/',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'sales@heymizan.ai',
        telephone: '+212784476751',
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'French', 'Arabic'],
      },
    ],
  };
}

export function softwareApplicationJsonLd(t: Dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Restaurant and hospitality operations',
    operatingSystem: 'Web, WhatsApp',
    url: `${SITE_URL}/`,
    description: t.seo.home.description,
    inLanguage: ['en', 'fr', 'ar'],
    offers: {
      '@type': 'Offer',
      price: '490',
      priceCurrency: 'MAD',
      description: 'Platform from 490 MAD a month excluding VAT, unlimited staff, 14-day free trial',
    },
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export function websiteJsonLd(t: Dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'heymizan',
    url: `${SITE_URL}/`,
    description: t.seo.home.description,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
