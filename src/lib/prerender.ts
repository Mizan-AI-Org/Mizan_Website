import type { Dict } from '../i18n/en';
import { withLocale, type Locale } from '../i18n/locales';
import { CASE_STUDY_NAMES, type CaseStudyId } from './seo';

/**
 * Plain HTML for each public route, written into <div id="root"> at build time.
 * Crawlers, AI assistants and link previews that do not run JavaScript read this;
 * React replaces it as soon as the app mounts. It is built from the same texts as the pages.
 */
type Block = { h2: string; p?: string; items?: string[] };
type PageContent = { h1: string; lede: string; blocks: Block[] };

const pair = (x: { title: string; text: string }) => `${x.title}: ${x.text}`;
const qa = (list: { question: string; answer: string }[]): Block[] => list.map((f) => ({ h2: f.question, p: f.answer }));
const story = (t: Dict, id: CaseStudyId): Block => {
  const s = t.customers.stories[id];
  return { h2: s.title, items: [...s.paragraphs, `${s.quote} (${s.homeRole})`] };
};

function content(t: Dict, path: string): PageContent | null {
  const { home, features, pricing, customers, contact } = t;
  switch (path) {
    case '/':
      return {
        h1: `${home.title} ${home.titleAccent}`,
        lede: `${t.seo.home.description} ${home.lede}`,
        blocks: [
          { h2: home.action.title, p: home.action.text },
          { h2: t.scenes.tabs, items: Object.values(t.scenes.list).map((s) => `${s.role}, ${s.place}: ${s.outcome}`) },
          { h2: home.routing.title, p: home.routing.text },
          { h2: home.values.title, items: home.values.list.map(pair) },
          { h2: home.loop.title, items: home.loop.list.map(pair) },
          { h2: home.setup.title, items: home.setup.steps.map((s) => `${s.t}: ${s.d}`) },
          { h2: `${home.price.from} ${home.price.amount} ${home.price.after} ${home.price.line2}`, p: home.price.text },
          ...qa(home.faq.list),
        ],
      };
    case '/features':
      return {
        h1: features.title,
        lede: features.lede,
        blocks: [
          ...(['tasks', 'shifts', 'incidents', 'stock', 'finance', 'team'] as const).map((k) => ({
            h2: features[k].title,
            p: features[k].text,
          })),
          ...features.all.groups.map((g) => ({ h2: g.group, items: g.items })),
        ],
      };
    case '/pricing':
      return {
        h1: `${pricing.title} ${pricing.titleAccent}`,
        lede: pricing.lede,
        blocks: [
          { h2: `${pricing.platform}: 490 ${t.common.currency} ${t.common.perMonth}`, items: pricing.includes },
          ...Object.values(pricing.bundles).map((b) => ({ h2: b.name, items: b.modules.map((m) => `${m.name}: ${m.text}`) })),
          ...qa(pricing.faq.list),
        ],
      };
    case '/case-studies':
      return {
        h1: `${customers.title} ${customers.titleAccent}`,
        lede: customers.lede,
        blocks: (Object.keys(CASE_STUDY_NAMES) as CaseStudyId[]).map((id) => ({
          h2: customers.stories[id].title,
          p: customers.stories[id].summary,
        })),
      };
    case '/contact':
      return {
        h1: `${contact.title} ${contact.titleAccent}`,
        lede: contact.lede,
        blocks: [
          {
            h2: contact.info.title,
            items: [
              `${contact.email}: sales@heymizan.ai`,
              `${contact.info.phone}: +212 784476751 (${contact.info.hours})`,
              `${contact.info.office}: ${contact.info.address}`,
            ],
          },
          { h2: contact.why.title, items: contact.why.list },
          ...qa(contact.faq.list),
        ],
      };
  }
  const id = path.replace('/case-studies/', '') as CaseStudyId;
  if (!(id in CASE_STUDY_NAMES)) return null;
  const s = customers.stories[id];
  return { h1: s.title, lede: s.summary, blocks: [story(t, id)] };
}

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function prerenderHtml(t: Dict, locale: Locale, path: string): string | null {
  const page = content(t, path);
  if (!page) return null;
  const link = (to: string, label: string) => `<a href="${withLocale(to, locale)}">${esc(label)}</a>`;
  const nav = [
    link('/', t.common.home),
    link('/features', t.nav.features),
    link('/pricing', t.nav.pricing),
    link('/case-studies', t.nav.customers),
    ...(Object.entries(CASE_STUDY_NAMES).map(([id, name]) => link(`/case-studies/${id}`, name))),
    link('/contact', t.nav.contact),
  ].join(' · ');
  const blocks = page.blocks
    .map((b) => {
      const body = b.items ? `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : `<p>${esc(b.p ?? '')}</p>`;
      return `<section><h2>${esc(b.h2)}</h2>${body}</section>`;
    })
    .join('');
  return `<div class="mz-prerender"><nav aria-label="${esc(t.nav.label)}">${nav}</nav><main><h1>${esc(page.h1)}</h1><p>${esc(page.lede)}</p>${blocks}<p><a href="https://app.heymizan.ai/auth">${esc(t.common.startFree14)}</a></p></main></div>`;
}
