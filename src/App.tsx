import "./styles/globals.css";
import { useState, useEffect, useMemo, useRef, lazy, Suspense } from "react";
import Index from "./routes/_index";
import { PageSkeleton } from "./components/PageSkeleton";

// Home ships in the main bundle; the other pages load on demand behind a skeleton.
const Features = lazy(() => import("./routes/features"));
const Pricing = lazy(() => import("./routes/pricing"));
const Contact = lazy(() => import("./routes/contact"));
const ComingSoon = lazy(() => import("./routes/coming-soon"));
const CaseStudies = lazy(() => import("./routes/case-studies._index"));

const legalTexts = {
  privacy: {
    en: () => import("../Mizan AI Privacy Policy.md?raw"),
    fr: () => import("../Mizan AI Privacy Policy.fr.md?raw"),
    ar: () => import("../Mizan AI Privacy Policy.ar.md?raw"),
  },
  terms: {
    en: () => import("../Mizan AI Terms of Service.md?raw"),
    fr: () => import("../Mizan AI Terms of Service.fr.md?raw"),
    ar: () => import("../Mizan AI Terms of Service.ar.md?raw"),
  },
};
const legalPage = (doc: "privacy" | "terms") =>
  lazy(async () => {
    const [{ default: Legal }, { default: text }] = await Promise.all([
      import("./routes/legal"),
      legalTexts[doc][locale](),
    ]);
    return { default: () => <Legal doc={doc} text={text} /> };
  });
const Privacy = legalPage("privacy");
const Terms = legalPage("terms");

// Read the route before the first render so no page flashes another one.
function initialRoute() {
  if (typeof window === "undefined") return { page: "home" as AppPage, subpath: "" };
  migrateLegacyHashRoutes();
  return getRouteFromLocation();
}
import { Analytics } from "@vercel/analytics/react";
import { Seo, SiteJsonLd } from "./components/Seo";
import { breadcrumbJsonLd, seoFor } from "./lib/seo";
import { lp, locale, useT } from "./i18n";
import { splitLocale } from "./i18n/locales";
import { LanguageBar } from "./components/LanguageBar";
import {
  getRouteFromLocation,
  migrateLegacyHashRoutes,
  navigate,
  type AppPage,
} from "./lib/routing";

export default function App() {
  const t = useT();
  const [page, setPage] = useState<AppPage>(() => initialRoute().page);
  const [subpath, setSubpath] = useState(() => initialRoute().subpath);
  // The first page appears straight from the splash; later page changes fade in.
  const navigated = useRef(false);

  useEffect(() => {
    const sync = () => {
      migrateLegacyHashRoutes();
      const route = getRouteFromLocation();
      navigated.current = true;
      setPage(route.page);
      setSubpath(route.subpath);

      const isCaseStudyDetail =
        route.page === "case-studies" && Boolean(route.subpath);
      if (!isCaseStudyDetail) {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };

    // Internal links switch pages in place instead of reloading the whole site.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      if (splitLocale(url.pathname)[0] !== locale) return; // another language: load that page
      const samePage = url.pathname === window.location.pathname;
      if (samePage && url.hash) return; // in-page anchor: let the browser scroll
      e.preventDefault();
      navigate(url.pathname + url.search);
      if (url.hash) {
        setTimeout(() => document.querySelector(url.hash)?.scrollIntoView({ behavior: "smooth" }), 350);
      }
    };

    document.documentElement.classList.add("mz-ready");
    window.addEventListener("popstate", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const seo = useMemo(() => seoFor(t, page, subpath), [t, page, subpath]);

  const jsonLd = useMemo(() => {
    const crumbs = [{ name: t.common.home, path: lp("/") }];
    if (page === "case-studies") {
      crumbs.push({ name: t.nav.customers, path: lp("/case-studies") });
      if (subpath) {
        crumbs.push({
          name: seo.title.split("|")[0].trim(),
          path: lp(seo.path),
        });
      }
    } else if (page !== "home") {
      crumbs.push({ name: seo.title.split("|")[0].trim(), path: lp(seo.path) });
    }
    return breadcrumbJsonLd(crumbs);
  }, [t, page, seo, subpath]);

  const renderPage = () => {
    if (page === "features") return <Features />;
    if (page === "pricing") return <Pricing />;
    if (page === "contact") return <Contact />;
    if (page === "privacy") return <Privacy />;
    if (page === "terms") return <Terms />;
    if (page === "case-studies") return <CaseStudies />;
    if (page === "blog") {
      return (
        <ComingSoon title={t.blog.title} description={t.blog.text} />
      );
    }
    return <Index />;
  };

  return (
    <>
      <SiteJsonLd />
      <Seo {...seo} jsonLd={jsonLd} />
      <Suspense fallback={<PageSkeleton dark={page !== "privacy" && page !== "terms"} />}>
        <div key={page} className={navigated.current ? "mz-route" : undefined}>
          {renderPage()}
        </div>
      </Suspense>
      <LanguageBar />
      <Analytics />
    </>
  );
}
