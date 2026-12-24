import ReactMarkdown from 'react-markdown';
import { Scale, Shield } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { lp, useT } from '../i18n';
import { withLocale } from '../i18n/locales';

/** Privacy policy and terms, from the Markdown files at the root of the repo. */
export default function Legal({ doc, text }: { doc: 'privacy' | 'terms'; text: string }) {
  const t = useT();
  // The second paragraph of every document is its date, in bold.
  const updated = text.split('\n\n')[1]?.match(/\*\*(.+?)\*\*/)?.[1];
  const Icon = doc === 'privacy' ? Shield : Scale;

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      {/* Spacer to offset fixed navbar height */}
      <div className="h-16 md:h-20" />

      <section className="mt-16 md:mt-20 mb-16 md:mb-20 pt-12 md:pt-16 pb-10 bg-gradient-to-br from-neutral-50 to-primary-50/30">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 bg-secondary-50 text-secondary-700 px-4 py-2 rounded-full mb-5">
            <Icon size={16} />
            <span className="text-sm">{t.legal.tag}</span>
          </div>
          <h1 className="text-neutral-900 mb-3">{t.footer[doc]}</h1>
          {updated && (
            <p className="text-neutral-600">
              {t.legal.updated} {updated}
            </p>
          )}
          {t.legal.prevails && (
            <p className="text-neutral-600 legal-note">
              {t.legal.prevails}{' '}
              <a href={withLocale(lp(`/${doc}`), 'en')} hrefLang="en" lang="en">
                English
              </a>
            </p>
          )}
        </div>
      </section>

      <section className="pb-20">
        <div className="container-custom max-w-4xl">
          <div className="bg-white border border-neutral-200 rounded-2xl shadow-md p-6 md:p-10">
            <article className="prose prose-neutral max-w-none break-words">
              <ReactMarkdown>{text}</ReactMarkdown>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
