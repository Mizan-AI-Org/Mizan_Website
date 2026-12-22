
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import fs from 'fs';
import { SITE_URL, pageSeo, absoluteUrl, type PageSeo } from './src/lib/seo';
import { prerenderHtml } from './src/lib/prerender';

const SPLASH =
  '<div class="mz-splash" aria-hidden="true"><div class="mz-splash__mark"></div><div class="mz-splash__word">Mizan AI</div><div class="mz-splash__bar"><i></i></div></div>';

/** Branded loader plus the page's crawlable text (visually hidden); React replaces both on mount. */
function withBody(html: string, route: string) {
  const body = prerenderHtml(route) ?? '';
  return html.replace('<div id="root"></div>', `<div id="root">${SPLASH}${body}</div>`);
}

const CASE_STUDIES = ['barometre', 'coastal-kitchen', 'ima-restaurant'];

function escapeAttr(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/**
 * After the build, write one HTML file per public route (dist/pricing.html, ...) with that
 * page's title, description, canonical and social tags. Vercel serves them via cleanUrls,
 * so crawlers and link previews see the right head before any JavaScript runs.
 */
function routeHeads(): Plugin {
  return {
    name: 'mizan-route-heads',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist');
      const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
      fs.writeFileSync(path.join(dist, 'index.html'), withBody(template, '/'));
      const pages: PageSeo[] = Object.entries(pageSeo)
        .filter(([key]) => key !== 'home')
        .map(([, seo]) => seo);
      for (const slug of CASE_STUDIES) {
        const pretty = slug
          .split('-')
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(' ');
        pages.push({
          title: `${pretty} Case Study | Mizan AI`,
          description: `How ${pretty} runs shifts, checklists and team follow-up on WhatsApp with Mizan AI.`,
          path: `/case-studies/${slug}`,
          type: 'article',
        });
      }
      for (const seo of pages) {
        const url = absoluteUrl(seo.path);
        const title = escapeAttr(seo.title);
        const description = escapeAttr(seo.description);
        let html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${description}$2`);
        if (seo.type === 'article') {
          html = html.replace(/(<meta property="og:type" content=")[^"]*(")/, '$1article$2');
        }
        if (seo.noindex) {
          html = html.replace(/(<meta name="robots" content=")[^"]*(")/, '$1noindex, follow$2');
        }
        const file = path.join(dist, `${seo.path.replace(/^\//, '')}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, withBody(html, seo.path));
      }
      if (!template.includes(SITE_URL)) {
        throw new Error('index.html does not use the canonical host ' + SITE_URL);
      }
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