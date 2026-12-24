import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { APP_LOGIN_URL, APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';
import { getRouteFromLocation } from '../lib/routing';
import { lp, useT } from '../i18n';
import { LanguageMenu } from './LanguageMenu';

const DARK_HERO_PAGES = new Set(['home', 'features', 'case-studies', 'contact', 'pricing']);

function isHomeRoute() {
  return DARK_HERO_PAGES.has(getRouteFromLocation().page);
}

export function Navigation() {
  const t = useT();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHome, setIsHome] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => setIsHome(isHomeRoute());
    const onScroll = () => setIsScrolled(window.scrollY > 24);

    syncRoute();
    onScroll();

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const useHeroNav = isHome && !isScrolled;

  const navLinks = [
    { name: t.nav.features, href: lp('/features') },
    { name: t.nav.pricing, href: lp('/pricing') },
    { name: t.nav.customers, href: lp('/case-studies') },
    { name: t.nav.contact, href: lp('/contact') },
  ];

  return (
    <nav
      className={`site-nav ${useHeroNav ? 'site-nav--top' : 'site-nav--scrolled'}`}
      aria-label={t.nav.label}
    >
      <div className="container-custom">
        <div className="site-nav__inner">
          <a href={lp('/')} className="site-nav__brand" aria-label={t.nav.homeLabel}>
            <img
              src="/logo-96.png"
              alt={t.nav.logoAlt}
              width={36}
              height={36}
              className="site-nav__logo"
            />
            <span className="site-nav__brand-text">Mizan AI</span>
          </a>

          <div className="site-nav__links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="site-nav__link">
                {link.name}
              </a>
            ))}
          </div>

          <div className="site-nav__end">
            <LanguageMenu />
            <div className="site-nav__actions">
              <a href={APP_LOGIN_URL} className="site-nav__demo site-nav__login">
                {t.nav.login}
              </a>
              <a
                href={CALENDLY_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-nav__demo"
              >
                {t.common.bookDemo}
              </a>
              <a href={APP_SIGNUP_URL} className="site-nav__trial">
                {t.common.startFree}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="site-nav__menu-btn"
              aria-label={t.nav.toggle}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="site-nav__mobile"
          >
            <div className="container-custom site-nav__mobile-inner">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="site-nav__mobile-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="site-nav__mobile-actions">
                <a
                  href={CALENDLY_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-nav__demo"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t.common.bookDemo}
                </a>
                <a href={APP_LOGIN_URL} className="site-nav__demo">
                  {t.nav.login}
                </a>
                <a
                  href={APP_SIGNUP_URL}
                  className="site-nav__trial"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t.common.startFree}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
