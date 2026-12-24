import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { dir, loadTexts, locale } from "./i18n";
import { ARABIC_FONT_URL } from "./i18n/locales";
import "./index.css";
import "./styles/home.css";
import "./styles/hx.css";
import "./styles/pages.css";
import './styles/features.css';
import "./styles/polish.css";
import "./styles/loading.css";
import "./styles/i18n.css";

// Built pages already carry these; this covers the dev server.
document.documentElement.lang = locale;
document.documentElement.dir = dir;
if (locale === "ar" && !document.querySelector(`link[href="${ARABIC_FONT_URL}"]`)) {
  document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: ARABIC_FONT_URL }));
}

// The splash stays up until the visitor's language is ready, so no other language flashes.
loadTexts().then(() => createRoot(document.getElementById("root")!).render(<App />));
