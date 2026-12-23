/**
 * Plain HTML for each public route, written into <div id="root"> at build time.
 * Crawlers, AI assistants and link previews that do not run JavaScript read this;
 * React replaces it as soon as the app mounts. Keep it in step with the pages.
 */
type Block = { h2: string; p?: string; items?: string[] };
export type PageContent = { h1: string; lede: string; blocks: Block[] };

const NAV = `<nav aria-label="Site"><a href="/">Home</a> · <a href="/features">Features</a> · <a href="/pricing">Pricing</a> · <a href="/case-studies">Customers</a> · <a href="/contact">Contact</a> · <a href="https://app.heymizan.ai/auth">Start free</a></nav>`;

export const PRERENDER: Record<string, PageContent> = {
  '/': {
    h1: 'Run your entire business on WhatsApp.',
    lede: 'Mizan AI is the AI operations platform for restaurants, cafés and hotels in Morocco. Miya, your AI operations manager, assigns the work, chases it on WhatsApp and proves it got done. Your team just uses WhatsApp; you get one dashboard. Live in under 3 minutes, in English, French and Arabic.',
    blocks: [
      { h2: 'The problem', p: 'Over 50% staff turnover, 4 to 6 hours a week lost chasing tasks, and one WhatsApp group for every kind of problem. Decisions get made too late.' },
      { h2: 'Your team talks. Miya routes it.', p: 'Voice notes, French, Arabic, English: every message lands with the right person and the right system, from inventory and maintenance to HR and time off.' },
      {
        h2: 'Mizan in action: every role, every shift',
        items: [
          'Waiter: clocks in on site from WhatsApp and gets the first task',
          'Chef: sends a fridge photo, Miya logs the temperature check with proof',
          'Receptionist: reports a broken AC, Miya routes it to maintenance',
          'Housekeeper: closes the room checklist with a photo, the front desk is told',
          'Bartender: a voice note about low stock becomes a drafted reorder',
          'Manager: approves everything waiting in one tap',
        ],
      },
      {
        h2: 'What Miya does',
        items: [
          'AI operations assistant on WhatsApp and the web',
          'Tasks and checklists closed with photo proof',
          'Geolocation clock-in with a live selfie',
          'Escalation of anything late or blocked to the right manager',
          'Daily scorecards and reports for managers',
        ],
      },
      { h2: 'Results from pilot restaurants', items: ['1.5 hours a day of manager follow-up automated', '2× faster incident response', '€800+ saved per month', 'Set up in under 3 minutes'] },
      { h2: 'Pricing', p: 'From 490 MAD a month with unlimited staff. Add only the modules you run. 14-day free trial, no card required.' },
    ],
  },
  '/features': {
    h1: 'Everything your business runs, run by Miya.',
    lede: 'Tasks, shifts, clock-in, incidents, stock, finance and HR in one place. Your staff use WhatsApp; you use WhatsApp or the web.',
    blocks: [
      { h2: 'Tasks & checklists: every task done, with proof', p: 'Opening, closing, cleaning and safety routines run on WhatsApp. Staff tick them off with a live photo, location or signature.' },
      { h2: 'Clock-in & shifts from WhatsApp', p: 'Geo clock-in with live location and selfie, AI scheduling around staff rules and labour budget, reminders and overtime alerts.' },
      { h2: 'Incidents & maintenance: a voice note becomes a ticket', p: 'Anyone reports a problem by voice in Darija, French, Arabic or English. Miya logs it, assigns it and follows up until it is fixed.' },
      { h2: 'Stock & purchasing: never run out mid-service', p: 'Stock counts in chat, low stock drafted into purchase orders by supplier, spending approvals before anything is ordered.' },
      { h2: 'Sales & finance: know your numbers every day', p: 'A real P&L with food, labour and prime cost, invoices sorted by category, POS connectors for Square, Clover, Lightspeed and Toast.' },
      { h2: 'Team & HR', p: 'Scorecards, shift swaps, time off, absences and payslips handled in chat, with one-tap approvals.' },
    ],
  },
  '/pricing': {
    h1: 'One platform. Unlimited staff. Only what you run.',
    lede: 'The Mizan platform with Miya is 490 MAD a month, with unlimited staff and one location. Add the modules you need. Every account starts with a 14-day free trial, no card required.',
    blocks: [
      { h2: 'Always included', items: ['Miya, your AI operations manager, on WhatsApp and the web', 'Tasks, projects, live operations and approvals', 'Unlimited staff and one location'] },
      { h2: 'Modules', items: ['Workforce: geolocation clock-in, scheduling, attendance and HR files', 'Execution: processes, checklists and incidents', 'Procurement & stock', 'Sales & finance'] },
      { h2: 'Yearly billing', p: 'Pay yearly and get two months free.' },
    ],
  },
  '/case-studies': {
    h1: 'Operators who stopped chasing their team.',
    lede: 'Restaurants and hospitality teams across Morocco run their shifts, checklists and follow-up on WhatsApp with Mizan AI.',
    blocks: [
      { h2: 'Barometre, Marrakech', p: 'Replaced spreadsheet chaos and scattered chats with one WhatsApp-connected execution hub. Scheduling went from hours to minutes.' },
      { h2: 'Coastal Kitchen, Casablanca', p: 'Shifts, checklists and team follow-up moved to WhatsApp, with ownership visible in one place.' },
      { h2: 'Ima Restaurant, Benguerir', p: 'Found a return on investment in the first month with less admin and fewer no-shows.' },
    ],
  },
  '/contact': {
    h1: "Let's talk about your business.",
    lede: 'A demo, a rollout across your locations, or a question about Miya. We reply within one business day, usually much sooner.',
    blocks: [
      { h2: 'Contact', items: ['Email: sales@heymizan.ai', 'Phone and WhatsApp: +212 784476751 (Mon–Fri, 9:00–18:00 Morocco time)', 'Office: Marrakech, Morocco'] },
      { h2: 'Why choose Mizan?', items: ['14-day free trial, no card required', 'Set up in under 3 minutes', 'Unlimited staff on every plan', 'Monthly billing, cancel any time'] },
    ],
  },
};

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function prerenderHtml(path: string): string | null {
  const page = PRERENDER[path] ?? (path.startsWith('/case-studies/') ? PRERENDER['/case-studies'] : null);
  if (!page) return null;
  const blocks = page.blocks
    .map((b) => {
      const body = b.items ? `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : `<p>${esc(b.p ?? '')}</p>`;
      return `<section><h2>${esc(b.h2)}</h2>${body}</section>`;
    })
    .join('');
  return `<div class="mz-prerender">${NAV}<main><h1>${esc(page.h1)}</h1><p>${esc(page.lede)}</p>${blocks}<p><a href="https://app.heymizan.ai/auth">Start free for 14 days</a> · <a href="/contact">Book a demo</a></p></main></div>`;
}
