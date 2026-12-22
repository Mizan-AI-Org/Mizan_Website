/** The site's one public host: heymizan.ai redirects here, so every canonical URL uses it. */
export const SITE_URL = 'https://www.heymizan.ai';
export const SITE_NAME = 'Mizan AI';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const TWITTER_HANDLE = '@heymizan';

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  keywords?: string[];
};

export const defaultSeo: PageSeo = {
  title: 'Mizan AI | Run Your Entire Business on WhatsApp · Morocco',
  description:
    'Mizan AI is the AI operations manager for restaurants, cafés and hotels in Morocco. Run tasks, shifts, clock-in, stock and HR on WhatsApp. Live in 3 minutes.',
  path: '/',
  keywords: [
    'Mizan AI',
    'heymizan',
    'Miya AI',
    'restaurant operations software',
    'WhatsApp staff management',
    'hospitality operations platform',
    'restaurant checklists app',
    'staff scheduling WhatsApp',
    'geolocation clock-in',
    'restaurant software Morocco',
    'logiciel restaurant Maroc',
    'gestion du personnel WhatsApp',
    'AI operations manager Morocco',
    'hotel operations software Morocco',
  ],
};

export const pageSeo: Record<string, PageSeo> = {
  home: defaultSeo,
  features: {
    title: 'Features | Mizan AI: Tasks, Checklists, Scheduling & Clock-in on WhatsApp',
    description:
      'Every Mizan AI module: tasks and accountability with photo proof, opening and closing checklists, shift scheduling, geolocation clock-in, HR files, incidents, sales, procurement and finance, all run through WhatsApp by Miya.',
    path: '/features',
    keywords: [
      'restaurant task management',
      'WhatsApp checklists',
      'staff scheduling software',
      'geolocation clock-in',
      'restaurant procurement',
    ],
  },
  pricing: {
    title: 'Pricing | Mizan AI from 490 MAD/month, unlimited staff',
    description:
      'Mizan AI pricing: 490 MAD a month for the platform with Miya, unlimited staff and one location. Add only the modules you run. Every account starts with a 14-day free trial.',
    path: '/pricing',
    keywords: [
      'Mizan AI pricing',
      'restaurant software price Morocco',
      'staff management software cost',
      'WhatsApp operations pricing',
    ],
  },
  'case-studies': {
    title: 'Case Studies | Restaurants running on Mizan AI',
    description:
      'How restaurants in Marrakech, Casablanca and Benguerir replaced group chats and spreadsheets with Mizan AI: shifts, checklists and follow-ups run on WhatsApp.',
    path: '/case-studies',
    keywords: ['Mizan AI case studies', 'restaurant operations results', 'WhatsApp scheduling results'],
  },
  contact: {
    title: 'Contact & Book a Demo | Mizan AI',
    description:
      'Talk to the Mizan AI team in Marrakech about a demo or a rollout across your locations. Email sales@heymizan.ai or message us on WhatsApp.',
    path: '/contact',
    keywords: ['contact Mizan AI', 'book demo', 'heymizan sales'],
  },
  blog: {
    title: 'Blog | Mizan AI',
    description: 'Notes on running restaurant and hospitality operations with Mizan AI. Coming soon.',
    path: '/blog',
    noindex: true,
  },
  privacy: {
    title: 'Privacy Policy | Mizan AI',
    description:
      'How Mizan AI collects, uses and protects your business and personal data.',
    path: '/privacy',
  },
  terms: {
    title: 'Terms of Service | Mizan AI',
    description: 'The terms that govern your use of Mizan AI and related services.',
    path: '/terms',
  },
};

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

export function softwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Restaurant and hospitality operations',
    operatingSystem: 'Web, WhatsApp',
    url: `${SITE_URL}/`,
    description: defaultSeo.description,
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

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'heymizan',
    url: `${SITE_URL}/`,
    description: defaultSeo.description,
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
