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
const Privacy = lazy(() => import("./routes/privacy"));
const Terms = lazy(() => import("./routes/terms"));

// Read the route before the first render so no page flashes another one.
function initialRoute() {
  if (typeof window === "undefined") return { page: "home" as AppPage, subpath: "" };
  migrateLegacyHashRoutes();
  return getRouteFromLocation();
}
import { Analytics } from "@vercel/analytics/react";
import { Seo, SiteJsonLd } from "./components/Seo";
import {
  breadcrumbJsonLd,
  pageSeo,
  defaultSeo,
} from "./lib/seo";
import {
  getRouteFromLocation,
  migrateLegacyHashRoutes,
  navigate,
  type AppPage,
} from "./lib/routing";

export default function App() {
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

  const seo = useMemo(() => {
    const base = pageSeo[page] ?? defaultSeo;
    if (page === "case-studies" && subpath) {
      const pretty = subpath
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
      return {
        ...base,
        title: `${pretty} Case Study | Mizan AI`,
        description: `How ${pretty} runs shifts, checklists and team follow-up on WhatsApp with Mizan AI.`,
        path: `/case-studies/${subpath}`,
        type: "article" as const,
      };
    }
    return base;
  }, [page, subpath]);

  const jsonLd = useMemo(() => {
    const crumbs = [{ name: "Home", path: "/" }];
    if (page === "case-studies") {
      crumbs.push({ name: "Case Studies", path: "/case-studies" });
      if (subpath) {
        crumbs.push({
          name: seo.title.split("|")[0].trim(),
          path: seo.path,
        });
      }
    } else if (page !== "home") {
      crumbs.push({ name: seo.title.split("|")[0].trim(), path: seo.path });
    }
    return breadcrumbJsonLd(crumbs);
  }, [page, seo, subpath]);

  const renderPage = () => {
    if (page === "features") return <Features />;
    if (page === "pricing") return <Pricing />;
    if (page === "contact") return <Contact />;
    if (page === "privacy") return <Privacy />;
    if (page === "terms") return <Terms />;
    if (page === "case-studies") return <CaseStudies />;
    if (page === "blog") {
      return (
        <ComingSoon
          title="Blog coming soon"
          description="Notes from the floor on running restaurant and hospitality operations with Mizan AI. Coming soon."
        />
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
      <Analytics />
    </>
  );
}
