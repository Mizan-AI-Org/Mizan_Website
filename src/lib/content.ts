export type Faq = { question: string; answer: string };

/** Shown on the home page and published as FAQPage structured data. */
export const HOME_FAQS: Faq[] = [
  {
    question: 'What is Mizan AI?',
    answer:
      'Mizan AI (heymizan.ai) is an operations platform for restaurants, cafés, hotels and other hospitality teams. Its AI operations manager, Miya, assigns tasks, runs checklists, handles shifts and clock-ins, and follows up with staff on WhatsApp. Managers see everything on a web dashboard. Mizan AI is built by a team based in Marrakech, Morocco.',
  },
  {
    question: 'Who is Miya?',
    answer:
      'Miya is the AI built into Mizan. Managers talk to her on WhatsApp or the web in plain language ("remind the closing team to clean the grill", "who is late today?"). She turns that into tasks, reminders and reports, checks the work comes back with proof, and escalates what is late or blocked.',
  },
  {
    question: 'Does my team need to install an app?',
    answer:
      'No. Staff use WhatsApp, which they already have. They get their shifts, tasks and checklists there, reply with buttons or a photo, and clock in by sharing their location and a selfie.',
  },
  {
    question: 'How long does setup take?',
    answer:
      'Under 3 minutes to create your account, choose your modules and invite your team. Miya loads starter automations for your type of business, so it is useful from the first shift.',
  },
  {
    question: 'Which languages does Mizan AI support?',
    answer:
      'English, French and Arabic. Each person can use their own language, on WhatsApp and on the web, and the dashboard supports right-to-left layout in Arabic.',
  },
  {
    question: 'How much does Mizan AI cost?',
    answer:
      'The platform is 490 MAD a month excluding VAT, with Miya, unlimited staff and one location included. You add only the modules you need, and bundles cost less than the modules on their own. Every account starts with a 14-day free trial.',
  },
  {
    question: 'Is my data safe?',
    answer:
      'Data is encrypted in transit and sensitive fields are encrypted at rest. Each business only ever sees its own data, and staff photos and documents are served through signed, expiring links.',
  },
];
