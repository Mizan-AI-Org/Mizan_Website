
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import fs from 'fs';
import { SITE_URL, CASE_STUDY_NAMES, absoluteUrl, seoFor, type PageSeo } from './src/lib/seo';
import { prerenderHtml } from './src/lib/prerender';
import { missingTexts } from './src/i18n/check';
import { ARABIC_FONT_URL, LOCALES, LOCALE_INFO, withLocale, type Locale } from './src/i18n/locales';
import en, { type Dict } from './src/i18n/en';
import fr from './src/i18n/fr';
import ar from './src/i18n/ar';

const TEXTS: Record<Locale, Dict> = { en, fr, ar };

const SPLASH =
  '<div class="mz-splash" aria-hidden="true"><div class="mz-splash__mark"></div><div class="mz-splash__word">Mizan AI</div><div class="mz-splash__bar"><i></i></div></div>';

function escapeAttr(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/** Every public page, in one language. */
function pagesIn(t: Dict): PageSeo[] {
  return [
    ...(['home', 'features', 'pricing', 'case-studies', 'contact', 'blog', 'privacy', 'terms'] as const).map((p) => seoFor(t, p)),
    ...Object.keys(CASE_STUDY_NAMES).map((id) => seoFor(t, 'case-studies', id)),
  ];
}

/** The same page in all three languages, for hreflang tags and the sitemap. */
const alternates = (p: string) =>
  [...LOCALES, 'x-default' as const].map((l) => ({ l, url: absoluteUrl(withLocale(p, l === 'x-default' ? 'en' : l)) }));

/**
 * After the build, write one HTML file per public route and language (dist/pricing.html,
 * dist/fr/pricing.html, ...) with its own language, direction, title, description, canonical,
 * social tags and readable text, plus the sitemap. Vercel serves them via cleanUrls, so
 * crawlers and link previews see the right page before any JavaScript runs.
 */
function routeHeads(): Plugin {
  const textChunk: Partial<Record<Locale, string>> = {};
  return {
    name: 'mizan-route-heads',
    apply: 'build',
    buildStart() {
      const problems = (['fr', 'ar'] as const).flatMap((l) => missingTexts(en, TEXTS[l]).map((m) => `${l}${m}`));
      if (problems.length) this.error(`Translations are out of step with src/i18n/en.ts:\n${problems.join('\n')}`);
    },
    generateBundle(_, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== 'chunk') continue;
        const l = file.facadeModuleId?.match(/i18n\/(en|fr|ar)\.ts$/)?.[1] as Locale | undefined;
        if (l) textChunk[l] = file.fileName;
      }
    },
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist');
      const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
      if (!template.includes(SITE_URL)) {
        throw new Error('index.html does not use the canonical host ' + SITE_URL);
      }
      for (const locale of LOCALES) {
        const t = TEXTS[locale];
        const { dir, og } = LOCALE_INFO[locale];
        const head = [
          ...(textChunk[locale] ? [`<link rel="modulepreload" crossorigin href="/${textChunk[locale]}" />`] : []),
          ...(locale === 'ar' ? [`<link rel="stylesheet" href="${ARABIC_FONT_URL}" media="print" onload="this.media='all'" />`] : []),
        ];
        for (const seo of pagesIn(t)) {
          const own = withLocale(seo.path, locale);
          const url = absoluteUrl(own);
          const title = escapeAttr(seo.title);
          const description = escapeAttr(seo.description);
          const links = alternates(seo.path).map((a) => `<link rel="alternate" hreflang="${a.l}" href="${a.url}" />`);
          const others = LOCALES.filter((l) => l !== locale).map(
            (l) => `<meta property="og:locale:alternate" content="${LOCALE_INFO[l].og}" />`,
          );
          const html = template
            .replace('<html lang="en">', `<html lang="${locale}" dir="${dir}">`)
            .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
            .replace(/(<meta name="description" content=")[^"]*(")/, (_m, a, b) => a + description + b)
            .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
            .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
            .replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1${og}$2`)
            .replace(/(<meta property="og:title" content=")[^"]*(")/, (_m, a, b) => a + title + b)
            .replace(/(<meta property="og:description" content=")[^"]*(")/, (_m, a, b) => a + description + b)
            .replace(/(<meta name="twitter:title" content=")[^"]*(")/, (_m, a, b) => a + title + b)
            .replace(/(<meta name="twitter:description" content=")[^"]*(")/, (_m, a, b) => a + description + b)
            .replace(/(<meta property="og:type" content=")[^"]*(")/, `$1${seo.type ?? 'website'}$2`)
            .replace(/(<meta name="robots" content=")[^"]*(")/, (m) => (seo.noindex ? '<meta name="robots" content="noindex, follow"' : m))
            .replace('</head>', () => `  ${[...links, ...others, ...head].join('\n    ')}\n  </head>`)
            .replace('<div id="root"></div>', () => `<div id="root">${SPLASH}${prerenderHtml(t, locale, seo.path) ?? ''}</div>`);
          // "/" → index.html, "/fr" → fr.html, "/fr/pricing" → fr/pricing.html
          const file = path.join(dist, own === '/' ? 'index.html' : `${own.slice(1)}.html`);
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, html);
        }
      }
      const urls = pagesIn(en)
        .filter((p) => !p.noindex)
        .flatMap((p) => {
          const alts = alternates(p.path);
          const links = alts.map((a) => `<xhtml:link rel="alternate" hreflang="${a.l}" href="${a.url}"/>`).join('');
          return LOCALES.map((l) => `  <url><loc>${absoluteUrl(withLocale(p.path, l))}</loc>${links}</url>`);
        });
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), routeHeads()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      'vaul@1.1.2': 'vaul',
      'sonner@2.0.3': 'sonner',
      'recharts@2.15.2': 'recharts',
      'react-resizable-panels@2.1.7': 'react-resizable-panels',
      'react-hook-form@7.55.0': 'react-hook-form',
      'react-day-picker@8.10.1': 'react-day-picker',
      'next-themes@0.4.6': 'next-themes',
      'lucide-react@0.487.0': 'lucide-react',
      'input-otp@1.4.2': 'input-otp',
      'embla-carousel-react@8.6.0': 'embla-carousel-react',
      'cmdk@1.1.1': 'cmdk',
      'class-variance-authority@0.7.1': 'class-variance-authority',
      '@radix-ui/react-tooltip@1.1.8': '@radix-ui/react-tooltip',
      '@radix-ui/react-toggle@1.1.2': '@radix-ui/react-toggle',
      '@radix-ui/react-toggle-group@1.1.2': '@radix-ui/react-toggle-group',
      '@radix-ui/react-tabs@1.1.3': '@radix-ui/react-tabs',
      '@radix-ui/react-switch@1.1.3': '@radix-ui/react-switch',
      '@radix-ui/react-slot@1.1.2': '@radix-ui/react-slot',
      '@radix-ui/react-slider@1.2.3': '@radix-ui/react-slider',
      '@radix-ui/react-separator@1.1.2': '@radix-ui/react-separator',
      '@radix-ui/react-select@2.1.6': '@radix-ui/react-select',
      '@radix-ui/react-scroll-area@1.2.3': '@radix-ui/react-scroll-area',
      '@radix-ui/react-radio-group@1.2.3': '@radix-ui/react-radio-group',
      '@radix-ui/react-progress@1.1.2': '@radix-ui/react-progress',
      '@radix-ui/react-popover@1.1.6': '@radix-ui/react-popover',
      '@radix-ui/react-navigation-menu@1.2.5': '@radix-ui/react-navigation-menu',
      '@radix-ui/react-menubar@1.1.6': '@radix-ui/react-menubar',
      '@radix-ui/react-label@2.1.2': '@radix-ui/react-label',
      '@radix-ui/react-hover-card@1.1.6': '@radix-ui/react-hover-card',
      '@radix-ui/react-dropdown-menu@2.1.6': '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-dialog@1.1.6': '@radix-ui/react-dialog',
      '@radix-ui/react-context-menu@2.2.6': '@radix-ui/react-context-menu',
      '@radix-ui/react-collapsible@1.1.3': '@radix-ui/react-collapsible',
      '@radix-ui/react-checkbox@1.1.4': '@radix-ui/react-checkbox',
      '@radix-ui/react-avatar@1.1.3': '@radix-ui/react-avatar',
      '@radix-ui/react-aspect-ratio@1.1.2': '@radix-ui/react-aspect-ratio',
      '@radix-ui/react-alert-dialog@1.1.6': '@radix-ui/react-alert-dialog',
      '@radix-ui/react-accordion@1.2.3': '@radix-ui/react-accordion',
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
  },
  server: {
    port: 3000,
    open: true,
  },
});