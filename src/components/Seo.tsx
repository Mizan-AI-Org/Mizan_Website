import { useEffect } from 'react';
import { locale, useT } from '../i18n';
import { LOCALES, LOCALE_INFO, withLocale } from '../i18n/locales';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  TWITTER_HANDLE,
  absoluteUrl,
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
  type PageSeo,
} from '../lib/seo';

type SeoProps = PageSeo & {
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Points Google to the same page in the other languages. */
function upsertAlternates(path: string) {
  document.head.querySelectorAll('link[hreflang]').forEach((el) => el.remove());
  for (const l of [...LOCALES, 'x-default'] as const) {
    const el = document.createElement('link');
    el.rel = 'alternate';
    el.hreflang = l;
    el.href = absoluteUrl(withLocale(path, l === 'x-default' ? 'en' : l));
    document.head.appendChild(el);
  }
}

function upsertJsonLd(id: string, data: Record<string, unknown> | Record<string, unknown>[]) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function Seo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  noindex = false,
  jsonLd,
}: SeoProps) {
  useEffect(() => {
    const canonical = absoluteUrl(withLocale(path, locale));
    const ogImage = image.startsWith('http') ? image : absoluteUrl(image);

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
    );
    upsertMeta(
      'name',
      'googlebot',
      noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
    );
    upsertMeta('name', 'author', SITE_NAME);
    upsertMeta('name', 'application-name', SITE_NAME);
    upsertMeta('name', 'theme-color', '#00d98f');

    upsertLink('canonical', canonical);
    upsertAlternates(path);

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', LOCALE_INFO[locale].og);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:alt', title);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:site', TWITTER_HANDLE);
    upsertMeta('name', 'twitter:creator', TWITTER_HANDLE);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    if (jsonLd) {
      upsertJsonLd('page-jsonld', Array.isArray(jsonLd) ? jsonLd : [jsonLd]);
    }
  }, [title, description, path, image, type, noindex, jsonLd]);

  return null;
}

export function SiteJsonLd() {
  const t = useT();
  useEffect(() => {
    upsertJsonLd('org-jsonld', [
      organizationJsonLd(),
      softwareApplicationJsonLd(t),
      websiteJsonLd(t),
    ]);
  }, [t]);

  return null;
}
