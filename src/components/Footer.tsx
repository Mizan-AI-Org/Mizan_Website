import { Facebook, Linkedin } from 'lucide-react';
import { lp, useT } from '../i18n';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';

function XIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const t = useT();
  const footerLinks = {
    product: [
      { name: t.nav.features, href: lp('/features') },
      { name: t.nav.pricing, href: lp('/pricing') },
      { name: t.nav.customers, href: lp('/case-studies') },
      { name: t.common.bookDemo, href: CALENDLY_DEMO_URL, external: true },
    ],
    company: [
      { name: t.common.home, href: lp('/') },
      { name: t.nav.contact, href: lp('/contact') },
      { name: t.footer.startTrial, href: APP_SIGNUP_URL },
    ],
    legal: [
      { name: t.footer.privacy, href: lp('/privacy') },
      { name: t.footer.terms, href: lp('/terms') },
    ],
  };

  return (
    <footer className="mz-footer text-neutral-300">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <a href={lp('/')} className="inline-flex items-center gap-2 mb-4" aria-label={t.nav.homeLabel}>
              <img src="/logo-96.png" alt="Mizan AI" width={32} height={32} />
              <span className="text-white font-semibold">Mizan AI</span>
            </a>
            <p className="text-neutral-400 mb-6 max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/people/Mizan-AI/61584792668416/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.on.facebook}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://x.com/heymizan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.on.x}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <XIcon size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/heymizan-ai/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.on.linkedin}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white mb-4">{t.footer.product}</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={`${link.href}-${link.name}`}>
                  <a
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">{t.footer.company}</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={`${link.href}-${link.name}`}>
                  <a href={link.href} className="text-neutral-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="text-white mb-4 mt-8">{t.footer.legal}</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={`${link.href}-${link.name}`}>
                  <a href={link.href} className="text-neutral-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-neutral-400">© {new Date().getFullYear()} Mizan AI · heymizan.ai · {t.footer.rights}</p>
            <p className="text-neutral-400">{t.footer.made}</p>
          </div>
        </div>
      </div>
      <div className="mz-footer__mark" aria-hidden>
        Mizan AI
      </div>
    </footer>
  );
}
